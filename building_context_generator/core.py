"""
Core OpenStreetMap 3D urban context extraction & multi-format export library.
Designed to be imported directly in Python/ML/simulation workflows or run via `bcg`.
"""

from __future__ import annotations

import json
import math
import os
import time
from concurrent.futures import ThreadPoolExecutor, as_completed
from dataclasses import dataclass, field
from pathlib import Path
from typing import Any, Optional

import numpy as np
import requests
import trimesh
from shapely.geometry import LineString, Polygon, box
from shapely.geometry.polygon import orient
from shapely.ops import unary_union

R_EARTH_LOCAL = 6378137.0
R_EARTH_INV = 6371000.0

OVERPASS_MIRRORS = [
    "https://overpass-api.de/api/interpreter",
    "https://overpass.private.coffee/api/interpreter",
    "https://maps.mail.ru/osm/tools/overpass/api/interpreter",
    "https://overpass.kumi.systems/api/interpreter",
]

NON_VEHICULAR_HIGHWAYS = {
    "footway",
    "pedestrian",
    "steps",
    "path",
    "sidewalk",
    "cycleway",
    "bridleway",
    "corridor",
    "proposed",
    "construction",
    "platform",
    "track",
    "footpath",
}

DEFAULT_HEADERS = {
    "User-Agent": "BuildingContextGenerator/0.2 (+https://github.com/guzel-hairdressers/Building-Context-Generator)",
}


def latlon_to_local_meters(lat: float, lon: float, ref_lat: float, ref_lon: float) -> tuple[float, float]:
    d_lat = math.radians(lat - ref_lat)
    d_lon = math.radians(lon - ref_lon)
    x = d_lon * math.cos(math.radians(ref_lat)) * R_EARTH_LOCAL
    y = d_lat * R_EARTH_LOCAL
    return x, y


def local_meters_to_latlon(x: float, y: float, ref_lat: float, ref_lon: float) -> tuple[float, float]:
    d_lat = math.degrees(y / R_EARTH_INV)
    d_lon = math.degrees(x / (R_EARTH_INV * max(0.1, math.cos(math.radians(ref_lat)))))
    return ref_lat + d_lat, ref_lon + d_lon


def compute_area_tier(area_m2: float) -> str:
    if area_m2 < 600.0:
        return "XS"
    if area_m2 < 1200.0:
        return "S"
    if area_m2 < 2500.0:
        return "M"
    if area_m2 < 4000.0:
        return "L"
    return "XL"


def geocode_query(query: str, timeout: float = 10.0) -> tuple[float, float, str]:
    """Resolve an address or place name into (lat, lon, display_name) via Nominatim."""
    session = requests.Session()
    session.trust_env = False
    resp = session.get(
        "https://nominatim.openstreetmap.org/search",
        params={"format": "json", "accept-language": "en", "limit": 1, "q": query},
        headers=DEFAULT_HEADERS,
        timeout=timeout,
    )
    resp.raise_for_status()
    items = resp.json()
    if not items:
        raise ValueError(f"Could not geocode query: {query!r}")
    first = items[0]
    name = str(first.get("display_name", query)).split(",")[0].strip() or query
    return float(first["lat"]), float(first["lon"]), name


def _has_mappable_features(data: Any) -> bool:
    if not isinstance(data, dict):
        return False
    elements = data.get("elements")
    if not isinstance(elements, list) or not elements:
        return False
    return any(
        el.get("type") in ("way", "relation")
        and isinstance(el.get("tags"), dict)
        and ("building" in el["tags"] or "highway" in el["tags"])
        for el in elements
    )


def _fetch_osm_raw(lat: float, lon: float, fetch_radius_m: float = 220.0) -> dict[str, Any]:
    d_lat = fetch_radius_m / 111320.0
    d_lon = fetch_radius_m / (111320.0 * max(0.1, math.cos(math.radians(lat))))
    south = f"{lat - d_lat:.6f}"
    north = f"{lat + d_lat:.6f}"
    west = f"{lon - d_lon:.6f}"
    east = f"{lon + d_lon:.6f}"

    osm_api_url = f"https://api.openstreetmap.org/api/0.6/map.json?bbox={west},{south},{east},{north}"
    session = requests.Session()
    session.trust_env = False
    try:
        resp = session.get(osm_api_url, headers=DEFAULT_HEADERS, timeout=12)
        if resp.status_code == 200:
            data = resp.json()
            if _has_mappable_features(data):
                return data
    except Exception:
        pass

    overpass_query = (
        f"[out:json][timeout:15];"
        f"(way[\"building\"]({south},{west},{north},{east});"
        f"way[\"highway\"]({south},{west},{north},{east}););"
        f"out tags geom qt;"
    )

    def _query_mirror(url: str) -> Optional[dict[str, Any]]:
        s = requests.Session()
        s.trust_env = False
        try:
            r = s.post(url, data={"data": overpass_query}, headers=DEFAULT_HEADERS, timeout=(5, 14))
            if r.status_code == 200:
                payload = r.json()
                if _has_mappable_features(payload):
                    return payload
        except Exception:
            pass
        return None

    with ThreadPoolExecutor(max_workers=len(OVERPASS_MIRRORS)) as pool:
        futures = [pool.submit(_query_mirror, m) for m in OVERPASS_MIRRORS]
        for fut in as_completed(futures):
            res = fut.result()
            if res is not None:
                return res

    raise RuntimeError("Could not fetch OpenStreetMap data from map.json or Overpass mirrors.")


def _parse_height(tags: dict[str, Any], default_h: float) -> float:
    raw_h = tags.get("height")
    if raw_h is not None:
        cleaned = str(raw_h).strip().lower().replace(",", ".").replace("meters", "").replace("meter", "").replace("m", "").strip()
        try:
            val = float(cleaned)
            if val > 0:
                return val
        except ValueError:
            pass
    raw_levels = tags.get("building:levels")
    if raw_levels is not None:
        try:
            levels = float(str(raw_levels).replace(",", "."))
            if levels > 0:
                return levels * 3.5
        except ValueError:
            pass
    return default_h


def _parse_building_use(tags: dict[str, Any], height: float) -> str:
    b_tag = str(tags.get("building", "yes")).lower()
    amenity = str(tags.get("amenity", "")).lower()
    shop = str(tags.get("shop", "")).lower()
    office = str(tags.get("office", "")).lower()
    if amenity in ("school", "university", "college", "kindergarten"):
        return "Educational Institution"
    if amenity in ("hospital", "clinic", "doctors"):
        return "Healthcare Facility"
    if amenity in ("place_of_worship", "church", "temple", "mosque"):
        return "Civic & Cultural"
    if shop or amenity in ("restaurant", "cafe", "bank", "fast_food", "bar"):
        return "Commercial / Retail"
    if office or b_tag in ("office", "commercial"):
        return "Office / Commercial"
    if b_tag in ("apartments", "dormitory"):
        return "Residential Apartments"
    if b_tag in ("house", "detached", "semidetached_house", "terrace", "residential"):
        return "Residential Housing"
    if height >= 50.0:
        return "Highrise Commercial / Mixed-Use"
    if height >= 25.0:
        return "Midrise Commercial / Office"
    return "Residential / Mixed-Use"


def _stitch_way_rings(way_node_lists: list[list[int]]) -> list[list[int]]:
    closed: list[list[int]] = []
    open_chains: list[list[int]] = []
    for raw in way_node_lists:
        if len(raw) < 2:
            continue
        if len(raw) >= 4 and raw[0] == raw[-1]:
            closed.append(raw[:-1])
        else:
            open_chains.append(list(raw))

    changed = True
    while changed and open_chains:
        changed = False
        for i in range(len(open_chains)):
            a = open_chains[i]
            for j in range(i + 1, len(open_chains)):
                b = open_chains[j]
                if a[-1] == b[0]:
                    merged = a + b[1:]
                elif a[-1] == b[-1]:
                    merged = a + list(reversed(b[:-1]))
                elif a[0] == b[-1]:
                    merged = b + a[1:]
                elif a[0] == b[0]:
                    merged = list(reversed(b)) + a[1:]
                else:
                    continue
                open_chains.pop(j)
                if len(merged) >= 4 and merged[0] == merged[-1]:
                    open_chains.pop(i)
                    closed.append(merged[:-1])
                else:
                    open_chains[i] = merged
                changed = True
                break
            if changed:
                break
    return closed


def _parse_osm(osm_json: dict[str, Any], lat: float, lon: float, default_h: float = 18.0):
    elements = osm_json.get("elements", [])
    nodes: dict[int, tuple[float, float]] = {}
    ways_by_id: dict[int, dict[str, Any]] = {}
    for el in elements:
        if el.get("type") == "node" and "id" in el:
            nodes[el["id"]] = (el["lat"], el["lon"])
        elif el.get("type") == "way" and "id" in el:
            ways_by_id[el["id"]] = el

    bldgs: list[dict[str, Any]] = []
    roads: list[dict[str, Any]] = []

    for el in elements:
        el_type = el.get("type")
        tags = el.get("tags") or {}
        if el_type == "way":
            coords_local: list[tuple[float, float]] = []
            if el.get("geometry"):
                coords_local = [latlon_to_local_meters(pt["lat"], pt["lon"], lat, lon) for pt in el["geometry"]]
            elif el.get("nodes"):
                for nid in el["nodes"]:
                    if nid in nodes:
                        coords_local.append(latlon_to_local_meters(nodes[nid][0], nodes[nid][1], lat, lon))

            if "building" in tags and tags["building"] != "no" and len(coords_local) >= 3:
                poly = Polygon(coords_local)
                if not poly.is_valid:
                    poly = poly.buffer(0)
                if poly.geom_type == "MultiPolygon":
                    poly = max(poly.geoms, key=lambda g: g.area)
                if poly.geom_type == "Polygon" and poly.area > 15.0:
                    poly = orient(poly, sign=1.0)
                    h = _parse_height(tags, default_h)
                    bldgs.append(
                        {
                            "id": f"bldg_{el['id']}",
                            "poly": poly,
                            "area": poly.area,
                            "centroid": (poly.centroid.x, poly.centroid.y),
                            "height": h,
                            "tags": tags,
                        }
                    )
            elif "highway" in tags and len(coords_local) >= 2:
                hw_type = str(tags.get("highway", "road")).lower()
                w_m = 6.0
                if hw_type in ("primary", "trunk", "motorway"):
                    w_m = 10.0
                elif hw_type in ("secondary", "tertiary"):
                    w_m = 8.0
                elif hw_type in ("residential", "unclassified", "service"):
                    w_m = 5.0
                roads.append({"highway_type": hw_type, "width_m": w_m, "polyline_2d": coords_local})

        elif el_type == "relation" and "building" in tags and tags["building"] != "no":
            outer_nodes: list[list[int]] = []
            inner_nodes: list[list[int]] = []
            for m in el.get("members", []):
                if m.get("type") != "way":
                    continue
                w = ways_by_id.get(m.get("ref"))
                if not w or not w.get("nodes"):
                    continue
                if m.get("role") == "inner":
                    inner_nodes.append(w["nodes"])
                else:
                    outer_nodes.append(w["nodes"])

            outer_rings = []
            for nids in _stitch_way_rings(outer_nodes):
                pts = [latlon_to_local_meters(nodes[nid][0], nodes[nid][1], lat, lon) for nid in nids if nid in nodes]
                if len(pts) >= 3:
                    outer_rings.append(pts)
            if not outer_rings:
                continue

            best_outer = max(outer_rings, key=lambda pts: Polygon(pts).area)
            inner_rings = []
            for nids in _stitch_way_rings(inner_nodes):
                pts = [latlon_to_local_meters(nodes[nid][0], nodes[nid][1], lat, lon) for nid in nids if nid in nodes]
                if len(pts) >= 3:
                    inner_rings.append(pts)

            poly = Polygon(best_outer, inner_rings)
            if not poly.is_valid:
                poly = poly.buffer(0)
            if poly.geom_type == "MultiPolygon":
                poly = max(poly.geoms, key=lambda g: g.area)
            if poly.geom_type == "Polygon" and poly.area > 15.0:
                poly = orient(poly, sign=1.0)
                h = _parse_height(tags, default_h)
                bldgs.append(
                    {
                        "id": f"rel_{el['id']}",
                        "poly": poly,
                        "area": poly.area,
                        "centroid": (poly.centroid.x, poly.centroid.y),
                        "height": h,
                        "tags": tags,
                    }
                )

    return bldgs, roads


def _compute_svf_proxy(origin_2d: tuple[float, float], context_buildings: list[dict[str, Any]], num_rays: int = 36) -> float:
    ox, oy = origin_2d
    max_angles = np.zeros(num_rays)
    for b in context_buildings:
        h = b["height"] - 1.5
        if h <= 0:
            continue
        for vx, vy in b["vertices_2d"]:
            dist = math.hypot(vx - ox, vy - oy)
            if dist < 1.0:
                continue
            elev = math.atan2(h, dist)
            azim = (math.atan2(vy - oy, vx - ox) + 2 * math.pi) % (2 * math.pi)
            idx = int(azim / (2 * math.pi / num_rays)) % num_rays
            if elev > max_angles[idx]:
                max_angles[idx] = elev
    return float(np.mean(np.cos(max_angles) ** 2))


@dataclass
class SiteContext:
    """Extracted 3D urban site context with built-in multi-format exporters."""

    site_id: str
    city_name: str
    lat: float
    lon: float
    radius_m: float
    area_tier: str
    site_boundary: dict[str, Any]
    context_buildings: list[dict[str, Any]]
    roads: list[dict[str, Any]]
    road_outlines: list[list[list[float]]]
    road_polygons: list[Polygon] = field(default_factory=list, repr=False)
    metrics: dict[str, Any] = field(default_factory=dict)

    def to_dict(self) -> dict[str, Any]:
        return {
            "schema": "building-context-generator/v1",
            "site_id": self.site_id,
            "city_name": self.city_name,
            "coordinates": {"lat": self.lat, "lon": self.lon},
            "radius_m": self.radius_m,
            "metrics": self.metrics,
            "site_boundary": self.site_boundary,
            "context_buildings": self.context_buildings,
            "roads": self.roads,
            "road_outlines": self.road_outlines,
        }

    def to_json(self, output_path: str | os.PathLike[str]) -> Path:
        out = Path(output_path)
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(json.dumps(self.to_dict(), indent=2), encoding="utf-8")
        return out

    def _build_site_polygon(self) -> Polygon:
        poly = Polygon(self.site_boundary["vertices_2d"])
        if not poly.is_valid:
            poly = poly.buffer(0)
        return orient(poly, sign=1.0)

    def to_obj(self, output_path: str | os.PathLike[str]) -> Path:
        """Export grouped Z-up metric Wavefront OBJ (SiteParcel, ContextBuildings, Roads)."""
        out = Path(output_path)
        out.parent.mkdir(parents=True, exist_ok=True)

        lines = [
            "# Wavefront OBJ generated by Building Context Generator",
            "# Units: meters | Up axis: +Z | Origin: Site Parcel Centroid (0, 0, 0)",
            f"# Site: {self.site_id} ({self.city_name})",
            f"# Coordinates: {self.lat}, {self.lon}",
            "",
        ]
        vert_offset = 1

        def _append_mesh(group_name: str, obj_name: str, mesh: trimesh.Trimesh):
            nonlocal vert_offset
            mesh.fix_normals()
            lines.append(f"g {group_name}")
            lines.append(f"o {obj_name}")
            for vx, vy, vz in mesh.vertices:
                lines.append(f"v {vx:.4f} {vy:.4f} {vz:.4f}")
            for a, b, c in mesh.faces:
                lines.append(f"f {vert_offset + int(a)} {vert_offset + int(b)} {vert_offset + int(c)}")
            lines.append("")
            vert_offset += len(mesh.vertices)

        site_mesh = trimesh.creation.extrude_polygon(self._build_site_polygon(), 0.2)
        _append_mesh("SiteParcel", "SiteParcel", site_mesh)

        for idx, b in enumerate(self.context_buildings, start=1):
            poly = Polygon(b["vertices_2d"], b.get("holes", []))
            if not poly.is_valid:
                poly = poly.buffer(0)
            if poly.geom_type == "MultiPolygon":
                poly = max(poly.geoms, key=lambda g: g.area)
            if poly.is_empty:
                continue
            b_mesh = trimesh.creation.extrude_polygon(orient(poly, sign=1.0), float(b["height"]))
            _append_mesh("ContextBuildings", f"Building_{idx:03d}", b_mesh)

        for idx, rp in enumerate(self.road_polygons, start=1):
            if rp.is_empty or rp.area < 1.0:
                continue
            r_mesh = trimesh.creation.extrude_polygon(orient(rp, sign=1.0), 0.01)
            _append_mesh("Roads", f"Road_{idx:03d}", r_mesh)

        out.write_text("\n".join(lines), encoding="utf-8")
        return out

    def to_glb(self, output_path: str | os.PathLike[str]) -> Path:
        """Export Y-up binary glTF (.glb) scene."""
        out = Path(output_path)
        out.parent.mkdir(parents=True, exist_ok=True)
        scene = trimesh.Scene()

        def _zup_to_yup(mesh: trimesh.Trimesh) -> trimesh.Trimesh:
            verts = mesh.vertices.copy()
            verts = np.column_stack([verts[:, 0], verts[:, 2], -verts[:, 1]])
            return trimesh.Trimesh(vertices=verts, faces=mesh.faces, process=False)

        site_mesh = _zup_to_yup(trimesh.creation.extrude_polygon(self._build_site_polygon(), 0.2))
        site_mesh.visual.face_colors = [248, 113, 113, 255]
        scene.add_geometry(site_mesh, node_name="SiteParcel")

        for idx, b in enumerate(self.context_buildings, start=1):
            poly = Polygon(b["vertices_2d"], b.get("holes", []))
            if not poly.is_valid:
                poly = poly.buffer(0)
            if poly.geom_type == "MultiPolygon":
                poly = max(poly.geoms, key=lambda g: g.area)
            if poly.is_empty:
                continue
            bm = _zup_to_yup(trimesh.creation.extrude_polygon(orient(poly, sign=1.0), float(b["height"])))
            bm.visual.face_colors = [255, 255, 255, 255]
            scene.add_geometry(bm, node_name=f"Building_{idx:03d}")

        for idx, rp in enumerate(self.road_polygons, start=1):
            if rp.is_empty or rp.area < 1.0:
                continue
            rm = _zup_to_yup(trimesh.creation.extrude_polygon(orient(rp, sign=1.0), 0.01))
            rm.visual.face_colors = [226, 232, 240, 255]
            scene.add_geometry(rm, node_name=f"Road_{idx:03d}")

        out.write_bytes(scene.export(file_type="glb"))
        return out

    def to_html(self, output_path: str | os.PathLike[str]) -> Path:
        """Render standalone interactive 3D WebGL viewer HTML (uses visualizer.py)."""
        from visualizer import create_3d_context_visualization

        out = Path(output_path)
        payload = self.to_dict()
        payload["radius_m"] = self.radius_m
        create_3d_context_visualization(payload, str(out))
        return out


def extract_site(
    lat: float,
    lon: float,
    name: str = "Custom Site",
    radius_m: float = 100.0,
    road_setback: float = 2.0,
    building_setback: float = 3.0,
    custom_polygon: Optional[list[list[float]]] = None,
    default_height_m: float = 18.0,
) -> SiteContext:
    """
    Extract real OpenStreetMap 3D buildings, road network ribbons, smart setback parcel boundary,
    and urban density/daylight metrics around (lat, lon).
    """
    fetch_radius = max(180.0, float(radius_m) * 2.2)
    osm_raw = _fetch_osm_raw(lat, lon, fetch_radius_m=fetch_radius)
    parsed_bldgs, parsed_roads = _parse_osm(osm_raw, lat, lon, default_h=default_height_m)

    if not parsed_bldgs and not custom_polygon:
        raise ValueError(f"No OpenStreetMap buildings found near ({lat}, {lon}).")

    site_poly: Polygon
    site_b_id: Optional[str] = None

    if custom_polygon and len(custom_polygon) >= 3:
        raw_pts = [latlon_to_local_meters(p[0], p[1], lat, lon) for p in custom_polygon]
        site_poly = Polygon(raw_pts)
        if not site_poly.is_valid:
            site_poly = site_poly.buffer(0)
        scx, scy = site_poly.centroid.x, site_poly.centroid.y
    else:
        target_b = min(parsed_bldgs, key=lambda b: math.hypot(b["centroid"][0], b["centroid"][1]))
        site_b_id = target_b["id"]
        site_poly = target_b["poly"]
        scx, scy = target_b["centroid"]

    def _shift_poly(poly: Polygon) -> Polygon:
        ext = [(px - scx, py - scy) for px, py in list(poly.exterior.coords)[:-1]]
        holes = [[(hx - scx, hy - scy) for hx, hy in list(ring.coords)[:-1]] for ring in poly.interiors]
        p = Polygon(ext, holes)
        if not p.is_valid:
            p = p.buffer(0)
        if p.geom_type == "MultiPolygon":
            p = max(p.geoms, key=lambda g: g.area)
        return orient(p, sign=1.0)

    clip_box = box(-radius_m, -radius_m, radius_m, radius_m)
    shifted_site_raw = _shift_poly(site_poly)

    shifted_bldgs_raw: list[dict[str, Any]] = []
    for b in parsed_bldgs:
        if site_b_id and b["id"] == site_b_id:
            continue
        p = _shift_poly(b["poly"])
        if custom_polygon and p.intersects(shifted_site_raw):
            continue
        clipped = p.intersection(clip_box)
        if clipped.is_empty or clipped.area < 1.0:
            continue
        if clipped.geom_type == "MultiPolygon":
            clipped = max(clipped.geoms, key=lambda g: g.area)
        if clipped.geom_type != "Polygon":
            continue
        clipped = orient(clipped, sign=1.0)
        ext_2d = [[round(pt[0], 2), round(pt[1], 2)] for pt in list(clipped.exterior.coords)[:-1]]
        holes_2d = [[[round(pt[0], 2), round(pt[1], 2)] for pt in list(r.coords)[:-1]] for r in clipped.interiors]
        h = float(b["height"])
        shifted_bldgs_raw.append(
            {
                "id": b["id"],
                "vertices_2d": ext_2d,
                "holes": holes_2d,
                "height": round(h, 1),
                "area": round(float(clipped.area), 1),
                "floors": max(1, round(h / 3.5)),
                "use": _parse_building_use(b["tags"], h),
                "_poly": clipped,
            }
        )

    shifted_roads = [
        {
            "highway_type": r["highway_type"],
            "width_m": r["width_m"],
            "polyline_2d": [[round(px - scx, 2), round(py - scy, 2)] for px, py in r["polyline_2d"]],
        }
        for r in parsed_roads
    ]

    if custom_polygon and len(custom_polygon) >= 3:
        final_site_poly = shifted_site_raw
    else:
        exp_poly = shifted_site_raw.convex_hull.buffer(float(building_setback), join_style="mitre", mitre_limit=10.0)
        curb_polys = []
        for r in shifted_roads:
            if r["highway_type"] in NON_VEHICULAR_HIGHWAYS or len(r["polyline_2d"]) < 2:
                continue
            line = LineString(r["polyline_2d"])
            curb = line.buffer(r["width_m"] / 2.0 + float(road_setback), cap_style="round", join_style="round")
            if curb.is_valid and not curb.is_empty:
                curb_polys.append(curb)
        if curb_polys:
            exp_poly = exp_poly.difference(unary_union(curb_polys))
        for b in shifted_bldgs_raw:
            bp = b["_poly"]
            if exp_poly.intersects(bp):
                exp_poly = exp_poly.difference(bp)
        exp_poly = exp_poly.union(shifted_site_raw)
        if exp_poly.geom_type == "MultiPolygon":
            exp_poly = max(exp_poly.geoms, key=lambda g: g.area)
        final_site_poly = orient(exp_poly, sign=1.0)

    # Subtract final site parcel from buildings so site parcel is never covered
    clean_bldgs: list[dict[str, Any]] = []
    for b in shifted_bldgs_raw:
        bp = b.pop("_poly")
        if bp.intersects(final_site_poly):
            bp = bp.difference(final_site_poly)
            if bp.is_empty or bp.area < 1.0:
                continue
            if bp.geom_type == "MultiPolygon":
                bp = max(bp.geoms, key=lambda g: g.area)
            if bp.geom_type != "Polygon":
                continue
            bp = orient(bp, sign=1.0)
            b["vertices_2d"] = [[round(pt[0], 2), round(pt[1], 2)] for pt in list(bp.exterior.coords)[:-1]]
            b["holes"] = [[[round(pt[0], 2), round(pt[1], 2)] for pt in list(r.coords)[:-1]] for r in bp.interiors]
            b["area"] = round(float(bp.area), 1)
        clean_bldgs.append(b)

    road_polys: list[Polygon] = []
    for r in shifted_roads:
        if r["highway_type"] in NON_VEHICULAR_HIGHWAYS or len(r["polyline_2d"]) < 2:
            continue
        rp = LineString(r["polyline_2d"]).buffer(r["width_m"] / 2.0, cap_style="round", join_style="round").intersection(clip_box)
        if rp.geom_type == "Polygon" and rp.area >= 1.0:
            road_polys.append(rp)
        elif rp.geom_type == "MultiPolygon":
            road_polys.extend([g for g in rp.geoms if g.area >= 1.0])

    merged_road_polys: list[Polygon] = []
    road_outlines: list[list[list[float]]] = []
    if road_polys:
        u = unary_union(road_polys)
        merged_road_polys = [u] if u.geom_type == "Polygon" else (list(u.geoms) if u.geom_type == "MultiPolygon" else [])
        for rp in merged_road_polys:
            road_outlines.append([[round(pt[0], 2), round(pt[1], 2)] for pt in rp.exterior.coords])
            for h_ring in rp.interiors:
                road_outlines.append([[round(pt[0], 2), round(pt[1], 2)] for pt in h_ring.coords])

    site_area = round(float(final_site_poly.area), 2)
    area_tier = compute_area_tier(site_area)
    slat, slon = local_meters_to_latlon(scx, scy, lat, lon)
    site_id = f"custom_{area_tier.lower()}_{int(time.time())}"
    site_verts = [[round(pt[0], 2), round(pt[1], 2)] for pt in list(final_site_poly.exterior.coords)[:-1]]

    total_fp = sum(b["area"] for b in clean_bldgs)
    total_floor = sum(b["area"] * max(1, int(b["height"] / 3.8)) for b in clean_bldgs)
    district_area = math.pi * (radius_m ** 2)
    heights = [b["height"] for b in clean_bldgs]
    svf = _compute_svf_proxy((0.0, 0.0), clean_bldgs)

    metrics = {
        "site_area_m2": site_area,
        "area_tier": area_tier,
        "building_count": len(clean_bldgs),
        "floor_area_ratio": round(total_floor / district_area, 2) if district_area > 0 else 0.0,
        "ground_coverage_ratio": round(total_fp / district_area, 3) if district_area > 0 else 0.0,
        "avg_height_m": round(float(np.mean(heights)), 2) if heights else 0.0,
        "max_height_m": round(float(np.max(heights)), 2) if heights else 0.0,
        "sky_view_factor": round(svf, 3),
    }

    return SiteContext(
        site_id=site_id,
        city_name=name,
        lat=round(slat, 6),
        lon=round(slon, 6),
        radius_m=float(radius_m),
        area_tier=area_tier,
        site_boundary={"vertices_2d": site_verts},
        context_buildings=clean_bldgs,
        roads=shifted_roads,
        road_outlines=road_outlines,
        road_polygons=merged_road_polys,
        metrics=metrics,
    )
