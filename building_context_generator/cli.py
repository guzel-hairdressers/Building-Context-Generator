"""Command-line interface (`bcg`) for Building Context Generator."""

import argparse
import sys
from pathlib import Path

from .core import extract_site, geocode_query


def main(argv=None):
    parser = argparse.ArgumentParser(
        prog="bcg",
        description="Extract 3D OpenStreetMap urban context sites to OBJ, GLB, JSON, or standalone HTML.",
    )
    sub = parser.add_subparsers(dest="command", required=True)

    ext = sub.add_parser("extract", help="Extract 3D urban context for coordinates or place query")
    loc = ext.add_mutually_exclusive_group(required=True)
    loc.add_argument("--query", type=str, help="Place or address to geocode (e.g. 'Shibuya, Tokyo')")
    loc.add_argument("--lat", type=float, help="Latitude (use together with --lon)")
    ext.add_argument("--lon", type=float, help="Longitude (required when --lat is given)")
    ext.add_argument("--name", type=str, default=None, help="Display name for the extracted site")
    ext.add_argument("--radius", type=float, default=100.0, help="Context half-size in meters (default: 100)")
    ext.add_argument("--road-setback", type=float, default=2.0, help="Road curb setback in meters (default: 2.0)")
    ext.add_argument("--building-setback", type=float, default=3.0, help="Building yard setback in meters (default: 3.0)")
    ext.add_argument("--out", type=str, default="./site_context", help="Output path stem (without extension)")
    ext.add_argument(
        "--format",
        type=str,
        default="obj,json",
        help="Comma-separated formats from: obj,glb,json,html (default: obj,json)",
    )

    args = parser.parse_args(argv)

    if args.command == "extract":
        if args.query:
            lat, lon, resolved_name = geocode_query(args.query)
            site_name = args.name or resolved_name
        else:
            if args.lon is None:
                parser.error("--lon is required when --lat is provided")
            lat = args.lat
            lon = args.lon
            site_name = args.name or "Custom Site"

        site = extract_site(
            lat=lat,
            lon=lon,
            name=site_name,
            radius_m=args.radius,
            road_setback=args.road_setback,
            building_setback=args.building_setback,
        )

        out_stem = Path(args.out)
        formats = [f.strip().lower() for f in args.format.split(",") if f.strip()]
        written = []
        for fmt in formats:
            target = out_stem.with_suffix(f".{fmt}")
            if fmt == "obj":
                written.append(site.to_obj(target))
            elif fmt == "glb":
                written.append(site.to_glb(target))
            elif fmt == "json":
                written.append(site.to_json(target))
            elif fmt == "html":
                written.append(site.to_html(target))
            else:
                print(f"[Warning] Skipping unknown format: {fmt}", file=sys.stderr)

        m = site.metrics
        print(
            f"Extracted {site.city_name} ({site.lat}, {site.lon}) · "
            f"{m['site_area_m2']} m² ({site.area_tier}) · "
            f"{m['building_count']} buildings (avg {m['avg_height_m']}m, max {m['max_height_m']}m, FAR {m['floor_area_ratio']})"
        )
        for p in written:
            print(f"Saved: {p}")


if __name__ == "__main__":
    main()
