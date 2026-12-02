import * as THREE from 'three';
import polygonClipping from 'polygon-clipping';

const R_EARTH_LOCAL = 6378137.0;
const R_EARTH_INV = 6371000.0;

const OVERPASS_MIRRORS = [
  'https://overpass-api.de/api/interpreter',
  'https://overpass.private.coffee/api/interpreter',
  'https://maps.mail.ru/osm/tools/overpass/api/interpreter',
  'https://overpass.kumi.systems/api/interpreter',
];

const NON_VEHICULAR_HIGHWAYS = new Set([
  'footway',
  'pedestrian',
  'steps',
  'path',
  'sidewalk',
  'cycleway',
  'bridleway',
  'corridor',
  'proposed',
  'construction',
  'platform',
  'track',
  'footpath',
]);

function round2(n) {
  return Math.round(n * 100) / 100;
}

function round3(n) {
  return Math.round(n * 1000) / 1000;
}

export function latlonToLocalMeters(lat, lon, refLat, refLon) {
  const dLat = ((lat - refLat) * Math.PI) / 180;
  const dLon = ((lon - refLon) * Math.PI) / 180;
  const refLatRad = (refLat * Math.PI) / 180;
  return [
    dLon * Math.cos(refLatRad) * R_EARTH_LOCAL,
    dLat * R_EARTH_LOCAL,
  ];
}

export function localMetersToLatlon(x, y, refLat, refLon) {
  const refLatRad = (refLat * Math.PI) / 180;
  const dLat = (y / R_EARTH_INV) * (180 / Math.PI);
  const dLon = (x / (R_EARTH_INV * Math.cos(refLatRad))) * (180 / Math.PI);
  return [refLat + dLat, refLon + dLon];
}

export function computeAreaTier(areaM2) {
  if (areaM2 < 600.0) return 'XS';
  if (areaM2 < 1200.0) return 'S';
  if (areaM2 < 2500.0) return 'M';
  if (areaM2 < 4000.0) return 'L';
  return 'XL';
}

function cleanOpenRing(pts) {
  if (!Array.isArray(pts)) return [];
  const out = [];
  for (const pt of pts) {
    if (!Array.isArray(pt) || pt.length < 2) continue;
    const x = Number(pt[0]);
    const y = Number(pt[1]);
    if (!Number.isFinite(x) || !Number.isFinite(y)) continue;
    const prev = out[out.length - 1];
    if (!prev || Math.hypot(x - prev[0], y - prev[1]) > 1e-5) {
      out.push([x, y]);
    }
  }
  if (out.length > 1) {
    const first = out[0];
    const last = out[out.length - 1];
    if (Math.hypot(first[0] - last[0], first[1] - last[1]) <= 1e-5) {
      out.pop();
    }
  }
  return out;
}

function toClosedRing(openRing) {
  if (openRing.length < 3) return null;
  return [...openRing, [openRing[0][0], openRing[0][1]]];
}

function ringSignedArea(ring) {
  const n = ring.length;
  if (n < 3) return 0;
  let sum = 0;
  for (let i = 0; i < n; i++) {
    const [x1, y1] = ring[i];
    const [x2, y2] = ring[(i + 1) % n];
    sum += x1 * y2 - x2 * y1;
  }
  return 0.5 * sum;
}

function ensureRingOrientation(openRing, ccw = true) {
  const cleaned = cleanOpenRing(openRing);
  if (cleaned.length < 3) return [];
  const area = ringSignedArea(cleaned);
  if (ccw ? area < 0 : area > 0) {
    return [...cleaned].reverse();
  }
  return cleaned;
}

function polygonArea(polyRings) {
  if (!Array.isArray(polyRings) || polyRings.length === 0) return 0;
  const ext = cleanOpenRing(polyRings[0]);
  if (ext.length < 3) return 0;
  let area = Math.abs(ringSignedArea(ext));
  for (let i = 1; i < polyRings.length; i++) {
    const hole = cleanOpenRing(polyRings[i]);
    if (hole.length >= 3) {
      area -= Math.abs(ringSignedArea(hole));
    }
  }
  return Math.max(0, area);
}

function ringCentroid(openRing) {
  const n = openRing.length;
  if (n === 0) return [0, 0];
  let twiceArea = 0;
  let cx = 0;
  let cy = 0;
  for (let i = 0; i < n; i++) {
    const [x0, y0] = openRing[i];
    const [x1, y1] = openRing[(i + 1) % n];
    const cross = x0 * y1 - x1 * y0;
    twiceArea += cross;
    cx += (x0 + x1) * cross;
    cy += (y0 + y1) * cross;
  }
  if (Math.abs(twiceArea) < 1e-6) {
    let sx = 0;
    let sy = 0;
    for (const [x, y] of openRing) {
      sx += x;
      sy += y;
    }
    return [sx / n, sy / n];
  }
  return [cx / (3 * twiceArea), cy / (3 * twiceArea)];
}

function ringBBox(ring) {
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const [x, y] of ring) {
    if (x < minX) minX = x;
    if (y < minY) minY = y;
    if (x > maxX) maxX = x;
    if (y > maxY) maxY = y;
  }
  return [minX, minY, maxX, maxY];
}

function bboxOverlaps(a, b, pad = 0) {
  return !(
    a[2] + pad < b[0] ||
    b[2] + pad < a[0] ||
    a[3] + pad < b[1] ||
    b[3] + pad < a[1]
  );
}

function toClippingPoly(polyOrRing) {
  if (!Array.isArray(polyOrRing) || polyOrRing.length === 0) return null;
  // Accepts either an open/closed ring [[x,y], ...] OR [extRing, ...holeRings]
  const isPolyRings = Array.isArray(polyOrRing[0]?.[0]);
  const ringsIn = isPolyRings ? polyOrRing : [polyOrRing];
  const extCCW = ensureRingOrientation(ringsIn[0], true);
  if (extCCW.length < 3 || Math.abs(ringSignedArea(extCCW)) < 1e-4) return null;
  const out = [toClosedRing(extCCW)];
  for (let i = 1; i < ringsIn.length; i++) {
    const holeCW = ensureRingOrientation(ringsIn[i], false);
    if (holeCW.length >= 3 && Math.abs(ringSignedArea(holeCW)) >= 0.25) {
      out.push(toClosedRing(holeCW));
    }
  }
  return out;
}

function normalizeMultiPoly(raw) {
  if (!Array.isArray(raw)) return [];
  const valid = [];
  for (const poly of raw) {
    if (!Array.isArray(poly) || poly.length === 0) continue;
    const extOpen = ensureRingOrientation(poly[0], true);
    if (extOpen.length < 3 || Math.abs(ringSignedArea(extOpen)) < 1.0) continue;
    const rings = [toClosedRing(extOpen)];
    for (let i = 1; i < poly.length; i++) {
      const holeOpen = ensureRingOrientation(poly[i], false);
      if (holeOpen.length >= 3 && Math.abs(ringSignedArea(holeOpen)) >= 0.25) {
        rings.push(toClosedRing(holeOpen));
      }
    }
    if (polygonArea(rings) >= 1.0) {
      valid.push(rings);
    }
  }
  return valid;
}

function largestPolygon(multiPoly) {
  if (!Array.isArray(multiPoly) || multiPoly.length === 0) return null;
  let best = multiPoly[0];
  let bestArea = polygonArea(best);
  for (let i = 1; i < multiPoly.length; i++) {
    const a = polygonArea(multiPoly[i]);
    if (a > bestArea) {
      best = multiPoly[i];
      bestArea = a;
    }
  }
  return best;
}

function isMultiPoly(geom) {
  return Array.isArray(geom?.[0]?.[0]?.[0]);
}

function safeUnion(geoms) {
  const valid = geoms.filter((g) => Array.isArray(g) && g.length > 0);
  if (valid.length === 0) return [];
  if (valid.length === 1) return normalizeMultiPoly(isMultiPoly(valid[0]) ? valid[0] : [valid[0]]);
  try {
    const res = polygonClipping.union(valid[0], ...valid.slice(1));
    return normalizeMultiPoly(res);
  } catch {
    // Fallback to iterative union, skipping any degenerate polygon
    let acc = isMultiPoly(valid[0]) ? valid[0] : [valid[0]];
    for (let i = 1; i < valid.length; i++) {
      try {
        acc = polygonClipping.union(acc, valid[i]);
      } catch {
        // skip faulty operand
      }
    }
    return normalizeMultiPoly(acc);
  }
}

function safeDifference(subject, clips) {
  if (!subject || subject.length === 0) return [];
  const subjMulti = isMultiPoly(subject) ? subject : [subject];
  const validClips = clips.filter((c) => Array.isArray(c) && c.length > 0);
  if (validClips.length === 0) return normalizeMultiPoly(subjMulti);
  try {
    const res = polygonClipping.difference(subjMulti, ...validClips);
    return normalizeMultiPoly(res);
  } catch {
    let acc = subjMulti;
    for (const clip of validClips) {
      try {
        acc = polygonClipping.difference(acc, clip);
        if (!acc || acc.length === 0) return [];
      } catch {
        // skip faulty operand
      }
    }
    return normalizeMultiPoly(acc);
  }
}

function safeIntersection(a, b) {
  if (!a || !b || a.length === 0 || b.length === 0) return [];
  try {
    const res = polygonClipping.intersection(a, b);
    return normalizeMultiPoly(res);
  } catch {
    return [];
  }
}

function convexHull(points) {
  const pts = cleanOpenRing(points);
  if (pts.length < 3) return pts;
  const sorted = [...pts].sort((a, b) => (a[0] === b[0] ? a[1] - b[1] : a[0] - b[0]));
  const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);

  const lower = [];
  for (const p of sorted) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) {
      lower.pop();
    }
    lower.push(p);
  }

  const upper = [];
  for (let i = sorted.length - 1; i >= 0; i--) {
    const p = sorted[i];
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) {
      upper.pop();
    }
    upper.push(p);
  }

  lower.pop();
  upper.pop();
  return ensureRingOrientation([...lower, ...upper], true);
}

function offsetConvexPolygonMitre(ccwRing, dist, mitreLimit = 10.0) {
  const ring = ensureRingOrientation(ccwRing, true);
  const n = ring.length;
  if (n < 3 || dist <= 0) return ring;

  // Build outward offset lines for each edge of CCW convex polygon
  const lines = [];
  for (let i = 0; i < n; i++) {
    const a = ring[i];
    const b = ring[(i + 1) % n];
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const len = Math.hypot(dx, dy);
    if (len < 1e-6) continue;
    // Outward normal for CCW polygon (right-hand side of edge a->b)
    const nx = dy / len;
    const ny = -dx / len;
    lines.push({
      ax: a[0] + nx * dist,
      ay: a[1] + ny * dist,
      dx: dx / len,
      dy: dy / len,
      nx,
      ny,
      origB: b,
    });
  }

  const m = lines.length;
  if (m < 3) return ring;

  const out = [];
  const maxDist = Math.max(dist, mitreLimit * dist);
  for (let i = 0; i < m; i++) {
    const l1 = lines[i];
    const l2 = lines[(i + 1) % m];
    const denom = l1.dx * l2.dy - l1.dy * l2.dx;
    if (Math.abs(denom) < 1e-6) {
      out.push([l1.origB[0] + l1.nx * dist, l1.origB[1] + l1.ny * dist]);
      continue;
    }
    const rx = l2.ax - l1.ax;
    const ry = l2.ay - l1.ay;
    const t = (rx * l2.dy - ry * l2.dx) / denom;
    const ix = l1.ax + t * l1.dx;
    const iy = l1.ay + t * l1.dy;
    const vx = ix - l1.origB[0];
    const vy = iy - l1.origB[1];
    const vLen = Math.hypot(vx, vy);
    if (vLen > maxDist) {
      // Bevel-clamp extreme acute mitres cleanly
      out.push([l1.origB[0] + l1.nx * dist, l1.origB[1] + l1.ny * dist]);
      out.push([l1.origB[0] + l2.nx * dist, l1.origB[1] + l2.ny * dist]);
    } else {
      out.push([ix, iy]);
    }
  }
  return ensureRingOrientation(out, true);
}

function capsuleForSegment(p0, p1, radius, arcSteps = 6) {
  const dx = p1[0] - p0[0];
  const dy = p1[1] - p0[1];
  const len = Math.hypot(dx, dy);
  const ring = [];
  if (len < 1e-4) {
    const total = Math.max(8, arcSteps * 2);
    for (let i = 0; i < total; i++) {
      const ang = (i / total) * Math.PI * 2;
      ring.push([p0[0] + radius * Math.cos(ang), p0[1] + radius * Math.sin(ang)]);
    }
  } else {
    const baseAngle = Math.atan2(dy, dx);
    // Semicircle around p1 from baseAngle - pi/2 to baseAngle + pi/2
    for (let i = 0; i <= arcSteps; i++) {
      const ang = baseAngle - Math.PI / 2 + (i / arcSteps) * Math.PI;
      ring.push([p1[0] + radius * Math.cos(ang), p1[1] + radius * Math.sin(ang)]);
    }
    // Semicircle around p0 from baseAngle + pi/2 to baseAngle + 3*pi/2
    for (let i = 0; i <= arcSteps; i++) {
      const ang = baseAngle + Math.PI / 2 + (i / arcSteps) * Math.PI;
      ring.push([p0[0] + radius * Math.cos(ang), p0[1] + radius * Math.sin(ang)]);
    }
  }
  const ccw = ensureRingOrientation(ring, true);
  if (ccw.length < 3) return null;
  return [toClosedRing(ccw)];
}

function bufferPolylineCapsules(pts, radius, clipBounds = null) {
  const capsules = [];
  if (!Array.isArray(pts) || pts.length < 2 || radius <= 0) return capsules;
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i];
    const b = pts[i + 1];
    if (clipBounds) {
      const minX = Math.min(a[0], b[0]) - radius;
      const minY = Math.min(a[1], b[1]) - radius;
      const maxX = Math.max(a[0], b[0]) + radius;
      const maxY = Math.max(a[1], b[1]) + radius;
      if (!bboxOverlaps([minX, minY, maxX, maxY], clipBounds)) {
        continue;
      }
    }
    const cap = capsuleForSegment(a, b, radius, 5);
    if (cap) capsules.push(cap);
  }
  return capsules;
}

function linkAbortSignals(outerSignal, timeoutMs) {
  const ctrl = new AbortController();
  let timedOut = false;
  const onOuterAbort = () => ctrl.abort(outerSignal?.reason || new DOMException('Aborted', 'AbortError'));
  if (outerSignal) {
    if (outerSignal.aborted) {
      ctrl.abort(outerSignal.reason || new DOMException('Aborted', 'AbortError'));
    } else {
      outerSignal.addEventListener('abort', onOuterAbort, { once: true });
    }
  }
  const timer = setTimeout(() => {
    timedOut = true;
    ctrl.abort(new Error('Overpass mirror timeout'));
  }, timeoutMs);

  return {
    signal: ctrl.signal,
    wasTimedOut: () => timedOut,
    cleanup: () => {
      clearTimeout(timer);
      if (outerSignal) outerSignal.removeEventListener('abort', onOuterAbort);
    },
    abort: () => ctrl.abort(),
  };
}

function hasMappableOsmFeatures(data) {
  if (!data || !Array.isArray(data.elements) || data.elements.length === 0) return false;
  return data.elements.some(
    (el) => (el.type === 'way' || el.type === 'relation') && (el.tags?.building || el.tags?.highway)
  );
}

async function fetchOsmData(lat, lon, outerSignal) {
  const dLat = 220.0 / 111320.0;
  const dLon = 220.0 / (111320.0 * Math.max(0.1, Math.cos((lat * Math.PI) / 180)));
  const south = (lat - dLat).toFixed(6);
  const north = (lat + dLat).toFixed(6);
  const west = (lon - dLon).toFixed(6);
  const east = (lon + dLon).toFixed(6);

  const osmApiUrl = `https://api.openstreetmap.org/api/0.6/map.json?bbox=${west},${south},${east},${north}`;
  const overpassQuery = `
    [out:json][timeout:12];
    (
      way["building"](${south},${west},${north},${east});
      way["highway"](${south},${west},${north},${east});
    );
    out tags geom qt;
  `;
  const encodedBody = new URLSearchParams({ data: overpassQuery }).toString();

  // Try official OpenStreetMap map.json API first (~0.8s, CORS-enabled) to avoid unnecessary Overpass 502/504 errors;
  // fall back to parallel Overpass mirrors only if map.json fails or has no mappable features.
  const osmLinked = linkAbortSignals(outerSignal, 10000);
  try {
    const resp = await fetch(osmApiUrl, { method: 'GET', signal: osmLinked.signal });
    if (resp.ok) {
      const data = await resp.json();
      if (hasMappableOsmFeatures(data)) {
        return data;
      }
    }
  } catch (err) {
    if (outerSignal?.aborted || err.name === 'AbortError') {
      throw new DOMException('Aborted', 'AbortError');
    }
  } finally {
    osmLinked.cleanup();
  }

  const requestControllers = [];
  const abortLosers = (winnerIdx) => {
    requestControllers.forEach((mc, idx) => {
      if (idx !== winnerIdx) mc.abort();
    });
  };

  const sources = OVERPASS_MIRRORS.map((serverUrl) => ({
    name: serverUrl,
    run: (sig) =>
      fetch(serverUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: encodedBody,
        signal: sig,
      }),
  }));

  const attempts = sources.map((src, idx) => {
    const linked = linkAbortSignals(outerSignal, 15000);
    requestControllers[idx] = linked;
    return (async () => {
      try {
        const resp = await src.run(linked.signal);
        if (!resp.ok) {
          throw new Error(`HTTP ${resp.status} from ${src.name}`);
        }
        const data = await resp.json();
        if (!hasMappableOsmFeatures(data)) {
          throw new Error(`No OSM buildings or roads returned from ${src.name}`);
        }
        abortLosers(idx);
        return data;
      } finally {
        linked.cleanup();
      }
    })();
  });

  try {
    return await Promise.any(attempts);
  } catch {
    if (outerSignal?.aborted) {
      throw new DOMException('Aborted', 'AbortError');
    }
    throw new Error('Could not reach OpenStreetMap APIs or no mapped features found at this location.');
  }
}

function parseNumericHeight(rawHeight) {
  if (rawHeight == null) return null;
  const cleaned = String(rawHeight).trim().toLowerCase().replace(',', '.');
  const match = cleaned.match(/^([0-9]+(?:\.[0-9]+)?)\s*(?:m|meter|meters)?$/);
  if (match) {
    const val = parseFloat(match[1]);
    return Number.isFinite(val) && val > 0 ? val : null;
  }
  const fallback = parseFloat(cleaned);
  return Number.isFinite(fallback) && fallback > 0 ? fallback : null;
}

function stitchRelationWayRings(wayNodeLists) {
  const closed = [];
  const open = [];
  for (const raw of wayNodeLists) {
    if (!Array.isArray(raw) || raw.length < 2) continue;
    if (raw.length >= 4 && raw[0] === raw[raw.length - 1]) {
      closed.push(raw.slice(0, -1));
    } else {
      open.push([...raw]);
    }
  }

  let changed = true;
  while (changed && open.length > 0) {
    changed = false;
    for (let i = 0; i < open.length; i++) {
      const a = open[i];
      if (!a) continue;
      for (let j = i + 1; j < open.length; j++) {
        const b = open[j];
        if (!b) continue;
        const aStart = a[0];
        const aEnd = a[a.length - 1];
        const bStart = b[0];
        const bEnd = b[b.length - 1];
        let merged = null;
        if (aEnd === bStart) {
          merged = [...a, ...b.slice(1)];
        } else if (aEnd === bEnd) {
          merged = [...a, ...b.slice(0, -1).reverse()];
        } else if (aStart === bEnd) {
          merged = [...b, ...a.slice(1)];
        } else if (aStart === bStart) {
          merged = [...b.slice().reverse(), ...a.slice(1)];
        }
        if (merged) {
          open.splice(j, 1);
          if (merged.length >= 4 && merged[0] === merged[merged.length - 1]) {
            open.splice(i, 1);
            closed.push(merged.slice(0, -1));
          } else {
            open[i] = merged;
          }
          changed = true;
          break;
        }
      }
      if (changed) break;
    }
  }

  return closed;
}

function parseOsmBuildingHeight(tags, defaultH) {
  let h = defaultH;
  const parsedH = parseNumericHeight(tags.height);
  if (parsedH !== null) {
    h = parsedH;
  } else if (tags['building:levels'] != null) {
    const levels = parseFloat(String(tags['building:levels']).replace(',', '.'));
    if (Number.isFinite(levels) && levels > 0) {
      h = levels * 3.5;
    }
  }
  return h;
}

function parseOsmData(osmJson, centerLat, centerLon, defaultH = 18.0) {
  const elements = Array.isArray(osmJson?.elements) ? osmJson.elements : [];
  const nodes = new Map();
  const waysById = new Map();

  for (const el of elements) {
    if (el.type === 'node' && el.id != null && Number.isFinite(el.lat) && Number.isFinite(el.lon)) {
      nodes.set(el.id, [el.lat, el.lon]);
    } else if (el.type === 'way' && el.id != null) {
      waysById.set(el.id, el);
    }
  }

  const bldgs = [];
  const roads = [];

  for (const el of elements) {
    if (el.type === 'way') {
      const tags = el.tags || {};
      const geom = Array.isArray(el.geometry) ? el.geometry : [];
      const wNodes = Array.isArray(el.nodes) ? el.nodes : [];

      const coordsLocal = [];
      if (geom.length >= 2) {
        for (const pt of geom) {
          if (Number.isFinite(pt.lat) && Number.isFinite(pt.lon)) {
            coordsLocal.push(latlonToLocalMeters(pt.lat, pt.lon, centerLat, centerLon));
          }
        }
      } else if (wNodes.length >= 2) {
        for (const nid of wNodes) {
          const ll = nodes.get(nid);
          if (ll) {
            coordsLocal.push(latlonToLocalMeters(ll[0], ll[1], centerLat, centerLon));
          }
        }
      }

      if ('building' in tags && tags.building !== 'no') {
        const openRing = ensureRingOrientation(coordsLocal, true);
        if (openRing.length < 3) continue;
        const area = Math.abs(ringSignedArea(openRing));
        if (area <= 15.0) continue;

        const h = parseOsmBuildingHeight(tags, defaultH);
        const centroid = ringCentroid(openRing);
        bldgs.push({
          id: `bldg_${el.id}`,
          vertices: openRing,
          holes: [],
          area,
          centroid,
          height: h,
          height_m: h,
          tags,
        });
      } else if ('highway' in tags) {
        if (coordsLocal.length < 2) continue;
        const hwType = String(tags.highway || 'road').toLowerCase();
        let widthM = 6.0;
        if (hwType === 'primary' || hwType === 'trunk' || hwType === 'motorway') {
          widthM = 10.0;
        } else if (hwType === 'secondary' || hwType === 'tertiary') {
          widthM = 8.0;
        } else if (hwType === 'residential' || hwType === 'unclassified' || hwType === 'service') {
          widthM = 5.0;
        }
        roads.push({
          highway_type: hwType,
          width_m: widthM,
          polyline_2d: coordsLocal,
        });
      }
    } else if (el.type === 'relation') {
      const tags = el.tags || {};
      if (!('building' in tags) || tags.building === 'no') continue;
      const members = Array.isArray(el.members) ? el.members : [];
      const outerNodeLists = [];
      const innerNodeLists = [];
      for (const m of members) {
        if (m.type !== 'way') continue;
        const w = waysById.get(m.ref);
        if (!w || !Array.isArray(w.nodes)) continue;
        if (m.role === 'inner') {
          innerNodeLists.push(w.nodes);
        } else {
          outerNodeLists.push(w.nodes);
        }
      }

      const outerRingsNids = stitchRelationWayRings(outerNodeLists);
      if (outerRingsNids.length === 0) continue;

      const innerRingsLocal = [];
      for (const nids of stitchRelationWayRings(innerNodeLists)) {
        const pts = [];
        for (const nid of nids) {
          const ll = nodes.get(nid);
          if (ll) pts.push(latlonToLocalMeters(ll[0], ll[1], centerLat, centerLon));
        }
        const cw = ensureRingOrientation(pts, false);
        if (cw.length >= 3 && Math.abs(ringSignedArea(cw)) >= 4.0) {
          innerRingsLocal.push(cw);
        }
      }

      let bestOuter = null;
      let bestArea = 0;
      for (const nids of outerRingsNids) {
        const pts = [];
        for (const nid of nids) {
          const ll = nodes.get(nid);
          if (ll) pts.push(latlonToLocalMeters(ll[0], ll[1], centerLat, centerLon));
        }
        const ccw = ensureRingOrientation(pts, true);
        if (ccw.length < 3) continue;
        const a = Math.abs(ringSignedArea(ccw));
        if (a > bestArea) {
          bestArea = a;
          bestOuter = ccw;
        }
      }
      if (!bestOuter || bestArea <= 15.0) continue;

      const h = parseOsmBuildingHeight(tags, defaultH);
      bldgs.push({
        id: `rel_${el.id}`,
        vertices: bestOuter,
        holes: innerRingsLocal,
        area: bestArea,
        centroid: ringCentroid(bestOuter),
        height: h,
        height_m: h,
        tags,
      });
    }
  }

  return { bldgs, roads };
}

function computeSmartParcel(
  siteVerts,
  shiftedBldgs,
  shiftedRoads,
  customPolygon = null,
  roadSetback = 2.0,
  buildingSetback = 3.0
) {
  if (Array.isArray(customPolygon) && customPolygon.length >= 3) {
    const ccw = ensureRingOrientation(customPolygon, true);
    if (ccw.length >= 3 && Math.abs(ringSignedArea(ccw)) > 1.0) {
      return ccw.map(([x, y]) => [round2(x), round2(y)]);
    }
  }

  try {
    const baseOpen = ensureRingOrientation(siteVerts, true);
    const bClipPoly = toClippingPoly(baseOpen);
    if (!bClipPoly) return siteVerts;

    const chOpen = convexHull(baseOpen);
    const expOpen = offsetConvexPolygonMitre(chOpen, Number(buildingSetback) || 0, 10.0);
    let currentMulti = [toClosedRing(expOpen)];
    currentMulti = normalizeMultiPoly([currentMulti]);
    const expBBox = ringBBox(expOpen);

    // 3. Road clipping with curb setback
    const roadCapsules = [];
    for (const r of shiftedRoads) {
      const hwType = String(r.highway_type || 'road').toLowerCase();
      if (NON_VEHICULAR_HIGHWAYS.has(hwType)) continue;
      const pts = r.polyline_2d || [];
      const w = Number(r.width_m || 6.0);
      const dCurb = w / 2.0 + (Number(roadSetback) || 0);
      if (pts.length >= 2 && dCurb > 0) {
        const segCaps = bufferPolylineCapsules(pts, dCurb, expBBox);
        if (segCaps.length > 0) roadCapsules.push(...segCaps);
      }
    }

    if (roadCapsules.length > 0) {
      const unionRoads = safeUnion(roadCapsules);
      if (unionRoads.length > 0) {
        const diff = safeDifference(currentMulti, unionRoads);
        if (diff.length > 0) currentMulti = diff;
      }
    }

    // 4. Subtract neighbor building footprints intersecting expanded parcel
    const neighborClips = [];
    for (const n of shiftedBldgs) {
      const nVerts = n.vertices_2d || n.vertices || [];
      if (nVerts.length < 3) continue;
      const nBox = ringBBox(nVerts);
      if (!bboxOverlaps(expBBox, nBox, 1.0)) continue;
      const nPoly = toClippingPoly(nVerts);
      if (nPoly) neighborClips.push(nPoly);
    }
    if (neighborClips.length > 0) {
      const diff = safeDifference(currentMulti, neighborClips);
      if (diff.length > 0) currentMulti = diff;
    }

    // 5. Footprint Conservation Union with target building footprint
    const unioned = safeUnion([...currentMulti, bClipPoly]);
    const largest = largestPolygon(unioned);
    if (largest && largest[0]) {
      const finalOpen = ensureRingOrientation(largest[0], true);
      if (finalOpen.length >= 3) {
        return finalOpen.map(([x, y]) => [round2(x), round2(y)]);
      }
    }
  } catch (err) {
    console.warn('[ClientGenerator] Smart parcel fallback to building footprint:', err);
  }

  return siteVerts;
}

function extrudePolygon(polyRings, height) {
  if (!Array.isArray(polyRings) || polyRings.length === 0) return null;
  const extOpen = ensureRingOrientation(polyRings[0], true);
  if (extOpen.length < 3 || Math.abs(ringSignedArea(extOpen)) < 0.2) return null;

  const holesOpen = [];
  for (let i = 1; i < polyRings.length; i++) {
    const hOpen = ensureRingOrientation(polyRings[i], false);
    if (hOpen.length >= 3 && Math.abs(ringSignedArea(hOpen)) >= 0.2) {
      holesOpen.push(hOpen);
    }
  }

  const allRings = [extOpen, ...holesOpen];
  const ringStarts = [];
  const flatPts = [];
  for (const ring of allRings) {
    ringStarts.push(flatPts.length);
    for (const [x, y] of ring) {
      flatPts.push([x, y]);
    }
  }

  const contourVec2 = extOpen.map(([x, y]) => new THREE.Vector2(x, y));
  const holeVec2s = holesOpen.map((hole) => hole.map(([x, y]) => new THREE.Vector2(x, y)));

  let capTris;
  try {
    capTris = THREE.ShapeUtils.triangulateShape(contourVec2, holeVec2s);
  } catch {
    return null;
  }
  if (!Array.isArray(capTris) || capTris.length === 0) return null;

  const nTotal = flatPts.length;
  const vertices = [];
  for (const [x, y] of flatPts) {
    vertices.push([round3(x), round3(y), 0.0]);
  }
  for (const [x, y] of flatPts) {
    vertices.push([round3(x), round3(y), round3(height)]);
  }

  const faces = [];
  // Top and bottom caps (ensure CCW in XY for +Z normal on top)
  for (const tri of capTris) {
    let [a, b, c] = tri;
    if (a < 0 || b < 0 || c < 0 || a >= nTotal || b >= nTotal || c >= nTotal) continue;
    const pa = flatPts[a];
    const pb = flatPts[b];
    const pc = flatPts[c];
    const cross = (pb[0] - pa[0]) * (pc[1] - pa[1]) - (pb[1] - pa[1]) * (pc[0] - pa[0]);
    if (cross < 0) {
      const tmp = b;
      b = c;
      c = tmp;
    }
    // Bottom (-Z normal)
    faces.push([a, c, b]);
    // Top (+Z normal)
    faces.push([nTotal + a, nTotal + b, nTotal + c]);
  }

  // Side walls (outward normals for both CCW exterior and CW holes)
  for (let rIdx = 0; rIdx < allRings.length; rIdx++) {
    const start = ringStarts[rIdx];
    const len = allRings[rIdx].length;
    for (let i = 0; i < len; i++) {
      const j = (i + 1) % len;
      const b0 = start + i;
      const b1 = start + j;
      const t0 = nTotal + b0;
      const t1 = nTotal + b1;
      faces.push([b0, b1, t1]);
      faces.push([b0, t1, t0]);
    }
  }

  if (faces.length === 0) return null;
  return { vertices, faces };
}

function parseBuildingFunction(tags, height) {
  const t = tags || {};
  const bTag = String(t.building || 'yes').toLowerCase();
  const amenity = String(t.amenity || '').toLowerCase();
  const shop = String(t.shop || '').toLowerCase();
  const office = String(t.office || '').toLowerCase();
  const useTag = String(t['building:use'] || '').toLowerCase();

  if (amenity === 'school' || amenity === 'university' || amenity === 'college' || amenity === 'kindergarten') {
    return 'Educational Institution';
  }
  if (amenity === 'hospital' || amenity === 'clinic' || amenity === 'doctors') {
    return 'Healthcare Facility';
  }
  if (amenity === 'place_of_worship' || amenity === 'church' || amenity === 'temple' || amenity === 'mosque') {
    return 'Civic & Cultural';
  }
  if (amenity === 'townhall' || amenity === 'police' || amenity === 'courthouse' || amenity === 'fire_station') {
    return 'Public & Civic Facility';
  }
  if (shop || amenity === 'restaurant' || amenity === 'cafe' || amenity === 'bank' || amenity === 'fast_food' || amenity === 'bar') {
    return 'Commercial / Retail';
  }
  if (office || bTag === 'office' || bTag === 'commercial') {
    return 'Office / Commercial';
  }
  if (bTag === 'apartments' || bTag === 'dormitory') {
    return 'Residential Apartments';
  }
  if (bTag === 'house' || bTag === 'detached' || bTag === 'semidetached_house' || bTag === 'terrace' || bTag === 'residential') {
    return 'Residential Housing';
  }
  if (bTag === 'hotel' || bTag === 'hostel' || bTag === 'motel') {
    return 'Hospitality / Hotel';
  }
  if (bTag === 'industrial' || bTag === 'warehouse' || bTag === 'factory') {
    return 'Industrial & Logistics';
  }
  if (useTag && useTag !== 'yes' && useTag !== 'true') {
    return useTag.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  }

  if (height >= 50.0) return 'Highrise Commercial / Mixed-Use';
  if (height >= 25.0) return 'Midrise Commercial / Office';
  return 'Residential / Mixed-Use';
}

function computeUrbanMetrics(siteOpenRing, contextBuildings, radiusM = 100.0) {
  const siteArea = Math.abs(ringSignedArea(siteOpenRing));
  let totalFootprintArea = 0;
  let totalFloorArea = 0;
  const heights = [];

  for (const b of contextBuildings) {
    const h = Number(b.height ?? b.height_m ?? 18.0);
    heights.push(h);
    const floors = Math.max(1, Math.floor(h / 3.8));
    const verts = b.vertices_2d || b.vertices || [];
    const fpArea = verts.length >= 3 ? Math.abs(ringSignedArea(verts)) : 0;
    totalFootprintArea += fpArea;
    totalFloorArea += fpArea * floors;
  }

  const districtAreaM2 = Math.PI * radiusM * radiusM;
  const districtFar = districtAreaM2 > 0 ? totalFloorArea / districtAreaM2 : 0;
  const avgH = heights.length ? heights.reduce((a, b) => a + b, 0) / heights.length : 0;
  const maxH = heights.length ? Math.max(...heights) : 0;

  return {
    site_area_m2: round2(siteArea),
    building_count: contextBuildings.length,
    floor_area_ratio: round2(districtFar),
    avg_height_m: round2(avgH),
    max_height_m: round2(maxH),
  };
}

function generateArchitecturalThreeJsHtml(sceneData) {
  const threeUrl = new URL('./vendor/three/three.module.js', window.location.href).href;
  const addonsUrl = new URL('./vendor/three/addons/', window.location.href).href;
  const sceneJson = JSON.stringify(sceneData).replace(/</g, '\\u003c');

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Urban Context Architectural Diagram</title>
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body {
    background: #ffffff; overflow: hidden;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    color: #1e293b;
  }
  #ui-container {
    position: absolute; top: 20px; left: 20px; z-index: 10;
    display: flex; flex-direction: column; gap: 12px;
    pointer-events: none;
  }
  .card { display: none !important; }
  #controls-bar {
    position: absolute; top: 20px; right: 20px; z-index: 10;
    display: flex; gap: 6px; background: rgba(255, 255, 255, 0.95);
    padding: 5px; border-radius: 10px;
    border: 1px solid rgba(226, 232, 240, 0.9);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.04);
  }
  .toggle-btn {
    border: none; background: transparent; padding: 8px 14px;
    border-radius: 6px; font-size: 12px; font-weight: 600;
    color: #64748b; cursor: pointer; transition: all 0.2s ease;
  }
  .toggle-btn.active {
    background: #0f172a; color: #ffffff;
    box-shadow: 0 2px 8px rgba(15, 23, 42, 0.2);
  }
  .toggle-btn:hover:not(.active) {
    background: #f1f5f9; color: #334155;
  }
  #gizmo-container {
    position: absolute; top: 72px; right: 20px; z-index: 10;
    width: 120px; height: 120px;
    pointer-events: auto;
  }
  #tooltip {
    position: absolute; z-index: 20; display: none;
    background: #ffffff;
    border: 1px solid rgba(203, 213, 225, 0.95);
    border-radius: 10px;
    padding: 12px 16px;
    color: #0f172a;
    font-size: 12px; font-weight: 500;
    pointer-events: none;
    box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.05);
    line-height: 1.6;
  }
  canvas { display: block; touch-action: none; }
  @media (max-width: 640px) {
    #controls-bar {
      top: 10px; right: 10px; gap: 4px; padding: 3px; border-radius: 8px;
    }
    .toggle-btn {
      padding: 6px 9px; font-size: 11px;
    }
    #gizmo-container {
      top: 48px; right: 8px; width: 84px; height: 84px;
    }
    #gizmo-container canvas {
      width: 84px !important; height: 84px !important;
    }
    #tooltip {
      display: none !important;
    }
  }
</style>
</head>
<body>

<div id="ui-container">
  <div class="card">
    <h1 id="title-text">Urban Context</h1>
    <div class="subtitle" id="coords-text">Architectural Site Study</div>
    <div class="metrics-grid">
      <div class="metric-item"><span class="metric-label">Site Area</span><span class="metric-val" id="val-area">-</span></div>
      <div class="metric-item"><span class="metric-label">Area Tier</span><span class="metric-val" id="val-tier">-</span></div>
      <div class="metric-item"><span class="metric-label">FAR</span><span class="metric-val" id="val-far">-</span></div>
      <div class="metric-item"><span class="metric-label">Buildings</span><span class="metric-val" id="val-bldgs">-</span></div>
    </div>
  </div>
</div>

<div id="controls-bar">
  <button class="toggle-btn active" id="btn-ortho">Axonometric</button>
  <button class="toggle-btn" id="btn-persp">Perspective</button>
</div>

<div id="gizmo-container"></div>
<div id="tooltip"></div>

<script type="importmap">
{
  "imports": {
    "three": "${threeUrl}",
    "three/addons/": "${addonsUrl}"
  }
}
</script>

<script type="module">
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const DATA = ${sceneJson};

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xffffff);

const aspect = window.innerWidth / window.innerHeight;
const R = DATA.radius;

const orthoSize = R * 1.45;
const cameraOrtho = new THREE.OrthographicCamera(
  -orthoSize * aspect, orthoSize * aspect,
  orthoSize, -orthoSize,
  1, 3000
);
const camDist = R * 2.8;
cameraOrtho.position.set(camDist * 0.7, camDist * 0.65, camDist * 0.7);

const cameraPersp = new THREE.PerspectiveCamera(38, aspect, 1, 3000);
cameraPersp.position.set(camDist * 0.7, camDist * 0.65, camDist * 0.7);

let activeCamera = cameraOrtho;

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.toneMapping = THREE.NoToneMapping;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);

const controls = new OrbitControls(activeCamera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.18;
controls.maxPolarAngle = Math.PI / 2.0;
controls.target.set(0, DATA.maxHeight * 0.08, 0);

const btnPersp = document.getElementById('btn-persp');
const btnOrtho = document.getElementById('btn-ortho');

function saveCurrentViewState() {
  try {
    if (
      !isNaN(activeCamera.position.x) &&
      !isNaN(activeCamera.position.y) &&
      !isNaN(activeCamera.position.z) &&
      (Math.abs(activeCamera.position.x) > 0.001 || Math.abs(activeCamera.position.y) > 0.001 || Math.abs(activeCamera.position.z) > 0.001) &&
      !isNaN(controls.target.x) &&
      !isNaN(controls.target.y) &&
      !isNaN(controls.target.z)
    ) {
      const view = {
        pos: [activeCamera.position.x, activeCamera.position.y, activeCamera.position.z],
        target: [controls.target.x, controls.target.y, controls.target.z],
        zoom: cameraOrtho.zoom,
        isPersp: activeCamera === cameraPersp,
      };
      localStorage.setItem('context_generator_camera_view', JSON.stringify(view));
    }
  } catch (e) {}
}

function setCamera(cameraMode) {
  const prevCam = activeCamera;
  if (cameraMode === 'ortho') {
    activeCamera = cameraOrtho;
    if (btnOrtho) btnOrtho.classList.add('active');
    if (btnPersp) btnPersp.classList.remove('active');
  } else {
    activeCamera = cameraPersp;
    if (btnPersp) btnPersp.classList.add('active');
    if (btnOrtho) btnOrtho.classList.remove('active');
  }
  activeCamera.position.copy(prevCam.position);
  controls.object = activeCamera;
  controls.update();
  saveCurrentViewState();
}

if (btnPersp) btnPersp.addEventListener('click', () => setCamera('persp'));
if (btnOrtho) btnOrtho.addEventListener('click', () => setCamera('ortho'));

try {
  const savedState = localStorage.getItem('context_generator_camera_view');
  if (savedState) {
    const view = JSON.parse(savedState);
    if (
      view &&
      view.pos &&
      Array.isArray(view.pos) &&
      !isNaN(view.pos[0]) &&
      !isNaN(view.pos[1]) &&
      !isNaN(view.pos[2]) &&
      (Math.abs(view.pos[0]) > 0.001 || Math.abs(view.pos[1]) > 0.001 || Math.abs(view.pos[2]) > 0.001) &&
      view.target &&
      Array.isArray(view.target) &&
      !isNaN(view.target[0]) &&
      !isNaN(view.target[1]) &&
      !isNaN(view.target[2])
    ) {
      cameraOrtho.position.set(view.pos[0], view.pos[1], view.pos[2]);
      cameraPersp.position.set(view.pos[0], view.pos[1], view.pos[2]);
      if (view.zoom && !isNaN(view.zoom)) cameraOrtho.zoom = view.zoom;
      cameraOrtho.updateProjectionMatrix();
      cameraPersp.updateProjectionMatrix();
      controls.target.set(view.target[0], view.target[1], view.target[2]);
      setCamera(view.isPersp ? 'persp' : 'ortho');
    } else {
      localStorage.removeItem('context_generator_camera_view');
    }
  }
} catch (e) {
  localStorage.removeItem('context_generator_camera_view');
}

controls.update();
controls.addEventListener('change', saveCurrentViewState);

const sunVector = new THREE.Vector3(130, 220, 90).normalize();

const sunLight = new THREE.DirectionalLight(0xffffff, 1.0);
sunLight.position.set(130, 220, 90);
sunLight.castShadow = true;
sunLight.shadow.mapSize.width = 2048;
sunLight.shadow.mapSize.height = 2048;

const shadowDim = R * 1.6;
sunLight.shadow.camera.left = -shadowDim;
sunLight.shadow.camera.right = shadowDim;
sunLight.shadow.camera.top = shadowDim;
sunLight.shadow.camera.bottom = -shadowDim;
sunLight.shadow.camera.near = 10;
sunLight.shadow.camera.far = 600;
sunLight.shadow.bias = -0.0005;
sunLight.shadow.normalBias = 0.05;
scene.add(sunLight);

const groundGeom = new THREE.PlaneGeometry(R * 2, R * 2);
const groundMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
const ground = new THREE.Mesh(groundGeom, groundMat);
ground.rotation.x = -Math.PI / 2;
ground.position.y = -0.05;
scene.add(ground);

const sharedShadowMat = new THREE.ShadowMaterial({
  color: 0x000000,
  opacity: 0.12,
  depthWrite: false,
  polygonOffset: true,
  polygonOffsetFactor: -1.0,
  polygonOffsetUnits: -1.0,
});

const shadowPlane = new THREE.Mesh(groundGeom, sharedShadowMat);
shadowPlane.rotation.x = -Math.PI / 2;
shadowPlane.position.y = 0.05;
shadowPlane.receiveShadow = true;
scene.add(shadowPlane);

const borderPts = [
  new THREE.Vector3(-R, 0.1, R),
  new THREE.Vector3(R, 0.1, R),
  new THREE.Vector3(R, 0.1, -R),
  new THREE.Vector3(-R, 0.1, -R),
  new THREE.Vector3(-R, 0.1, R),
];
const borderGeom = new THREE.BufferGeometry().setFromPoints(borderPts);
scene.add(new THREE.Line(borderGeom, new THREE.LineBasicMaterial({ color: 0xd1d5db, linewidth: 1.2 })));

function createTickLabel(text) {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = 128; canvas.height = 64;
  ctx.font = '400 20px Inter, sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = '#000000';
  ctx.fillText(text, 64, 32);
  const texture = new THREE.CanvasTexture(canvas);
  texture.minFilter = THREE.LinearFilter;
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true }));
  sprite.scale.set(14, 7, 1);
  return sprite;
}

for (let val = -R; val <= R; val += 50) {
  const xFront = createTickLabel(\`\${val}m\`);
  xFront.position.set(val, 0.5, R + 7);
  scene.add(xFront);

  const xBack = createTickLabel(\`\${val}m\`);
  xBack.position.set(val, 0.5, -R - 7);
  scene.add(xBack);

  const zLeft = createTickLabel(\`\${val}m\`);
  zLeft.position.set(-R - 7, 0.5, -val);
  scene.add(zLeft);

  const zRight = createTickLabel(\`\${val}m\`);
  zRight.position.set(R + 7, 0.5, -val);
  scene.add(zRight);
}

function createArchitecturalVolume(verts, faces, colorHex = 0xffffff, opacity = 1.0, isRoad = false) {
  const group = new THREE.Group();
  const numTriangles = faces.length;
  const pos = new Float32Array(numTriangles * 9);
  const colors = new Float32Array(numTriangles * 9);

  const pureWhite = new THREE.Color(colorHex);
  const selfShadowColor = new THREE.Color(0xf0f0f0);
  const sunFacingPositions = [];

  for (let fi = 0; fi < numTriangles; fi++) {
    const f = faces[fi];
    const p0 = new THREE.Vector3(verts[f[0]][0], verts[f[0]][2], -verts[f[0]][1]);
    const p1 = new THREE.Vector3(verts[f[1]][0], verts[f[1]][2], -verts[f[1]][1]);
    const p2 = new THREE.Vector3(verts[f[2]][0], verts[f[2]][2], -verts[f[2]][1]);

    const vA = new THREE.Vector3().subVectors(p1, p0);
    const vB = new THREE.Vector3().subVectors(p2, p0);
    const faceNormal = new THREE.Vector3().crossVectors(vA, vB).normalize();

    const dot = faceNormal.dot(sunVector);
    const isSunFacing = (isRoad || dot > 0.05);
    const c = isSunFacing ? pureWhite : selfShadowColor;

    for (let vi = 0; vi < 3; vi++) {
      const v = verts[f[vi]];
      pos[fi * 9 + vi * 3 + 0] = v[0];
      pos[fi * 9 + vi * 3 + 1] = v[2];
      pos[fi * 9 + vi * 3 + 2] = -v[1];

      colors[fi * 9 + vi * 3 + 0] = c.r;
      colors[fi * 9 + vi * 3 + 1] = c.g;
      colors[fi * 9 + vi * 3 + 2] = c.b;
    }

    if (isSunFacing && !isRoad) {
      for (let vi = 0; vi < 3; vi++) {
        const v = verts[f[vi]];
        sunFacingPositions.push(v[0], v[2], -v[1]);
      }
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geom.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geom.computeVertexNormals();

  const baseMat = new THREE.MeshBasicMaterial({
    vertexColors: true,
    transparent: opacity < 1.0,
    opacity: opacity,
    polygonOffset: isRoad,
    polygonOffsetFactor: isRoad ? 2.0 : 0.0,
    polygonOffsetUnits: isRoad ? 2.0 : 0.0,
  });
  const baseMesh = new THREE.Mesh(geom, baseMat);
  group.add(baseMesh);

  if (!isRoad) {
    const casterMat = new THREE.MeshBasicMaterial({ colorWrite: false });
    const casterMesh = new THREE.Mesh(geom, casterMat);
    casterMesh.castShadow = true;
    group.add(casterMesh);

    if (sunFacingPositions.length > 0) {
      const sunGeom = new THREE.BufferGeometry();
      sunGeom.setAttribute('position', new THREE.Float32BufferAttribute(sunFacingPositions, 3));
      sunGeom.computeVertexNormals();

      const buildingShadowOverlay = new THREE.Mesh(sunGeom, sharedShadowMat);
      buildingShadowOverlay.receiveShadow = true;
      group.add(buildingShadowOverlay);
    }
  }

  return { geom, baseMesh, group };
}

const interactiveObjects = [];
for (const b of DATA.buildings) {
  const { geom, baseMesh, group } = createArchitecturalVolume(b.vertices, b.faces, 0xffffff, 0.98, false);
  baseMesh.userData = {
    isBuilding: true,
    area: b.area,
    height: b.height,
    floors: b.floors,
    use: b.use,
  };

  const edges = new THREE.EdgesGeometry(geom, 20);
  const lineMat = new THREE.LineBasicMaterial({ color: new THREE.Color(0x999999), linewidth: 1.2 });
  group.add(new THREE.LineSegments(edges, lineMat));

  scene.add(group);
  interactiveObjects.push(baseMesh);
}

if (DATA.roads) {
  for (const r of DATA.roads) {
    const { group } = createArchitecturalVolume(r.vertices, r.faces, 0xffffff, 1.0, true);
    scene.add(group);
  }
  if (DATA.roadOutlines) {
    for (const outline of DATA.roadOutlines) {
      if (outline.length >= 2) {
        const rPts = outline.map(p => new THREE.Vector3(p[0], 0.04, -p[1]));
        const rGeom = new THREE.BufferGeometry().setFromPoints(rPts);
        const rMat = new THREE.LineBasicMaterial({ color: 0xd1d5db, linewidth: 1.0 });
        scene.add(new THREE.Line(rGeom, rMat));
      }
    }
  }
}

if (DATA.site) {
  const siteGroup = new THREE.Group();
  const geom = new THREE.BufferGeometry();
  const pos = new Float32Array(DATA.site.faces.length * 9);
  for (let fi = 0; fi < DATA.site.faces.length; fi++) {
    const f = DATA.site.faces[fi];
    for (let vi = 0; vi < 3; vi++) {
      const v = DATA.site.vertices[f[vi]];
      pos[fi * 9 + vi * 3 + 0] = v[0];
      pos[fi * 9 + vi * 3 + 1] = v[2];
      pos[fi * 9 + vi * 3 + 2] = -v[1];
    }
  }
  geom.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geom.computeVertexNormals();

  const baseMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(0xfca5a5),
    transparent: true, opacity: 0.88,
  });
  const baseMesh = new THREE.Mesh(geom, baseMat);
  baseMesh.castShadow = true;
  baseMesh.userData = {
    isSite: true,
    area: DATA.siteArea,
    tier: DATA.areaTier,
    far: DATA.metrics.far,
    bldgs: DATA.metrics.buildingCount,
    maxHeight: DATA.metrics.maxHeight,
    avgHeight: DATA.metrics.avgHeight,
    maxFloors: DATA.metrics.maxFloors,
    avgFloors: DATA.metrics.avgFloors,
  };
  siteGroup.add(baseMesh);
  interactiveObjects.push(baseMesh);

  if (DATA.sitePerimeter && DATA.sitePerimeter.length >= 3) {
    const outPts = DATA.sitePerimeter.map(p => new THREE.Vector3(p[0], 0.26, -p[1]));
    outPts.push(outPts[0].clone());
    const siteLineGeom = new THREE.BufferGeometry().setFromPoints(outPts);
    const siteLineMat = new THREE.LineBasicMaterial({ color: 0xef4444, linewidth: 2.5 });
    siteGroup.add(new THREE.Line(siteLineGeom, siteLineMat));
  }

  scene.add(siteGroup);
}

document.getElementById('title-text').innerText = DATA.cityName;
document.getElementById('coords-text').innerText = \`Lat: \${DATA.coords.lat?.toFixed(4) || '?'}, Lon: \${DATA.coords.lon?.toFixed(4) || '?'}\`;
document.getElementById('val-area').innerText = \`\${DATA.siteArea} m²\`;
document.getElementById('val-tier').innerText = \`\${DATA.areaTier} Tier\`;
document.getElementById('val-far').innerText = DATA.metrics.far;
document.getElementById('val-bldgs').innerText = DATA.metrics.buildingCount;

let isAnimatingCamera = false;
let animStartTime = 0;
let animStartPos = new THREE.Vector3();
let animEndPos = new THREE.Vector3();
const ANIM_DURATION = 350;

function snapToView(dirX, dirY, dirZ) {
  const target = controls.target.clone();
  animStartPos.copy(activeCamera.position);
  cameraOrtho.up.set(0, 1, 0);
  cameraPersp.up.set(0, 1, 0);

  if (dirY === 1) {
    const dx = animStartPos.x - target.x;
    const dz = animStartPos.z - target.z;
    const dist2d = Math.hypot(dx, dz);
    const angle = dist2d > 0.001 ? Math.atan2(dx, dz) : 0;
    const eps = 0.001 * camDist;
    animEndPos.set(target.x + eps * Math.sin(angle), target.y + camDist, target.z + eps * Math.cos(angle));
  } else if (dirY === -1) {
    const dx = animStartPos.x - target.x;
    const dz = animStartPos.z - target.z;
    const dist2d = Math.hypot(dx, dz);
    const angle = dist2d > 0.001 ? Math.atan2(dx, dz) : 0;
    const eps = 0.001 * camDist;
    animEndPos.set(target.x + eps * Math.sin(angle), target.y - camDist, target.z + eps * Math.cos(angle));
  } else if (dirX === 1) {
    animEndPos.set(target.x + camDist, target.y, target.z);
  } else if (dirX === -1) {
    animEndPos.set(target.x - camDist, target.y, target.z);
  } else if (dirZ === 1) {
    animEndPos.set(target.x, target.y, target.z + camDist);
  } else if (dirZ === -1) {
    animEndPos.set(target.x, target.y, target.z - camDist);
  }

  animStartTime = performance.now();
  isAnimatingCamera = true;
}

const gizmoContainer = document.getElementById('gizmo-container');
const gizmoCanvas = document.createElement('canvas');
gizmoCanvas.width = 240;
gizmoCanvas.height = 240;
gizmoCanvas.style.width = '120px';
gizmoCanvas.style.height = '120px';
gizmoContainer.appendChild(gizmoCanvas);
const gctx = gizmoCanvas.getContext('2d');

const AXES = [
  { label: 'X', dir: [1, 0, 0], color: '#ef4444', isNeg: false },
  { label: 'Y', dir: [0, 0, 1], color: '#22c55e', isNeg: false },
  { label: 'Z', dir: [0, 1, 0], color: '#3b82f6', isNeg: false },
  { label: '-X', dir: [-1, 0, 0], color: '#ef4444', isNeg: true },
  { label: '-Y', dir: [0, 0, -1], color: '#22c55e', isNeg: true },
  { label: '-Z', dir: [0, -1, 0], color: '#3b82f6', isNeg: true },
];

let gizmoRenderNodes = [];

function drawGizmo() {
  gctx.clearRect(0, 0, 240, 240);
  const cx = 120, cy = 120, r = 75;
  const mat = new THREE.Matrix4();
  mat.extractRotation(activeCamera.matrixWorldInverse);

  const projected = AXES.map((axis) => {
    const vec = new THREE.Vector3(...axis.dir).applyMatrix4(mat);
    return {
      ...axis,
      px: cx + vec.x * r,
      py: cy - vec.y * r,
      pz: vec.z,
    };
  });

  projected.sort((a, b) => a.pz - b.pz);
  gizmoRenderNodes = projected;

  for (const node of projected) {
    gctx.beginPath();
    gctx.moveTo(cx, cy);
    gctx.lineTo(node.px, node.py);
    gctx.strokeStyle = node.isNeg ? '#cbd5e1' : node.color;
    gctx.lineWidth = node.isNeg ? 2 : 4;
    gctx.stroke();
  }

  for (const node of projected) {
    gctx.beginPath();
    const radius = node.isNeg ? 10 : 16;
    gctx.arc(node.px, node.py, radius, 0, Math.PI * 2);

    if (node.isNeg) {
      gctx.fillStyle = '#ffffff';
      gctx.fill();
      gctx.strokeStyle = node.color;
      gctx.lineWidth = 3;
      gctx.stroke();
    } else {
      gctx.fillStyle = node.color;
      gctx.fill();
      gctx.font = 'bold 18px Inter, sans-serif';
      gctx.textAlign = 'center';
      gctx.textBaseline = 'middle';
      gctx.fillStyle = '#ffffff';
      gctx.fillText(node.label, node.px, node.py + 1);
    }
  }
}

gizmoCanvas.addEventListener('click', (e) => {
  const rect = gizmoCanvas.getBoundingClientRect();
  const scaleX = rect.width ? gizmoCanvas.width / rect.width : 2;
  const scaleY = rect.height ? gizmoCanvas.height / rect.height : 2;
  const mx = (e.clientX - rect.left) * scaleX;
  const my = (e.clientY - rect.top) * scaleY;

  const clickable = [...gizmoRenderNodes].reverse();
  for (const node of clickable) {
    const dist = Math.hypot(mx - node.px, my - node.py);
    const radius = node.isNeg ? 14 : 20;
    if (dist <= radius) {
      snapToView(node.dir[0], node.dir[1], node.dir[2]);
      break;
    }
  }
});

const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();
const tooltip = document.getElementById('tooltip');
let hoveredObj = null;

renderer.domElement.addEventListener('mousemove', (e) => {
  mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
  raycaster.setFromCamera(mouse, activeCamera);
  const hits = raycaster.intersectObjects(interactiveObjects);

  if (hoveredObj) {
    hoveredObj.material.color.setHex(hoveredObj.userData.isSite ? 0xfca5a5 : 0xffffff);
    hoveredObj = null;
  }

  if (hits.length > 0) {
    const obj = hits[0].object;
    hoveredObj = obj;

    if (obj.userData.isSite) {
      obj.material.color.setHex(0xf87171);
      tooltip.style.display = 'block';
      tooltip.style.left = (e.clientX + 14) + 'px';
      tooltip.style.top = (e.clientY + 14) + 'px';
      tooltip.innerHTML = \`
        <div style="font-weight:700; color:#0f172a; font-size:13px; margin-bottom:6px;">Testing Site Parcel</div>
        <div style="color:#334155; margin-bottom:3px;"><b style="color:#0f172a;">Site Area:</b> \${obj.userData.area} m² (\${obj.userData.tier} Tier)</div>
        <div style="color:#334155; margin-bottom:3px;"><b style="color:#0f172a;">Context Height:</b> \${obj.userData.avgHeight}m | \${obj.userData.maxHeight}m</div>
        <div style="color:#334155;"><b style="color:#0f172a;">Context Storeys:</b> \${obj.userData.avgFloors} | \${obj.userData.maxFloors}</div>
      \`;
    } else if (obj.userData.isBuilding) {
      obj.material.color.setHex(0xe2e8f0);
      tooltip.style.display = 'block';
      tooltip.style.left = (e.clientX + 14) + 'px';
      tooltip.style.top = (e.clientY + 14) + 'px';
      tooltip.innerHTML = \`
        <div style="font-weight:700; color:#0f172a; font-size:13px; margin-bottom:6px;">\${obj.userData.use}</div>
        <div style="color:#334155; margin-bottom:3px;"><b style="color:#0f172a;">Footprint:</b> \${obj.userData.area} m²</div>
        <div style="color:#334155; margin-bottom:3px;"><b style="color:#0f172a;">Height:</b> \${obj.userData.height} m</div>
        <div style="color:#334155;"><b style="color:#0f172a;">Storeys:</b> \${obj.userData.floors}</div>
      \`;
    }
  } else {
    tooltip.style.display = 'none';
  }
});

window.addEventListener('resize', () => {
  const newAspect = window.innerWidth / window.innerHeight;
  cameraPersp.aspect = newAspect;
  cameraPersp.updateProjectionMatrix();

  cameraOrtho.left = -orthoSize * newAspect;
  cameraOrtho.right = orthoSize * newAspect;
  cameraOrtho.top = orthoSize;
  cameraOrtho.bottom = -orthoSize;
  cameraOrtho.updateProjectionMatrix();

  renderer.setSize(window.innerWidth, window.innerHeight);
});

function animate() {
  requestAnimationFrame(animate);

  if (isAnimatingCamera) {
    const now = performance.now();
    const progress = Math.min(1.0, (now - animStartTime) / ANIM_DURATION);
    const easeProgress = 1 - Math.pow(1 - progress, 3);

    controls.enabled = false;
    activeCamera.position.lerpVectors(animStartPos, animEndPos, easeProgress);
    activeCamera.lookAt(controls.target);

    if (progress >= 1.0) {
      isAnimatingCamera = false;
      controls.enabled = true;
      controls.update();
    }
  } else {
    controls.update();
  }

  renderer.render(scene, activeCamera);
  drawGizmo();
}
animate();
</script>
</body>
</html>`;
}

export async function generateCustomSiteClient(payload, { signal, onProgress } = {}) {
  const lat = Number(payload.lat);
  const lon = Number(payload.lon);
  let customName = String(payload.name || 'Custom Location')
    .replace('(Custom)', '')
    .replace('(custom)', '')
    .replace('(Custom Site)', '')
    .trim();
  if (!customName) customName = 'Custom Location';

  const roadSetback = Number(payload.road_setback ?? 2.0);
  const buildingSetback = Number(payload.building_setback ?? 3.0);
  const customPolygon = Array.isArray(payload.custom_polygon) && payload.custom_polygon.length >= 3
    ? payload.custom_polygon
    : null;

  onProgress?.('Querying OpenStreetMap...');
  const osmData = await fetchOsmData(lat, lon, signal);
  if (signal?.aborted) throw new DOMException('Aborted', 'AbortError');

  onProgress?.('Processing parcels & road setbacks...');
  const { bldgs: parsedBldgs, roads: parsedRoads } = parseOsmData(osmData, lat, lon, 18.0);

  if (!parsedBldgs.length && !customPolygon) {
    throw new Error('No building footprints found within 140m of these coordinates. Try switching to Draw Parcel or moving the pin.');
  }

  let scx = 0;
  let scy = 0;
  let shiftedCustomPoly = null;
  let siteB = null;
  let siteAreaEstimate = 0;

  if (customPolygon) {
    const rawCustomPts = customPolygon.map(([plat, plon]) => latlonToLocalMeters(plat, plon, lat, lon));
    const openCustom = ensureRingOrientation(rawCustomPts, true);
    if (openCustom.length < 3 || Math.abs(ringSignedArea(openCustom)) < 1.0) {
      throw new Error('Drawn parcel polygon is too small or invalid.');
    }
    [scx, scy] = ringCentroid(openCustom);
    shiftedCustomPoly = openCustom.map(([x, y]) => [round2(x - scx), round2(y - scy)]);
    siteAreaEstimate = Math.round(Math.abs(ringSignedArea(shiftedCustomPoly)) * 100) / 100;
  } else {
    siteB = parsedBldgs.reduce((best, b) => {
      const d = Math.hypot(b.centroid[0], b.centroid[1]);
      const dBest = Math.hypot(best.centroid[0], best.centroid[1]);
      return d < dBest ? b : best;
    }, parsedBldgs[0]);
    [scx, scy] = siteB.centroid;
    siteAreaEstimate = siteB.area;
  }

  const customClipPoly = shiftedCustomPoly ? toClippingPoly(shiftedCustomPoly) : null;
  const customBBox = shiftedCustomPoly ? ringBBox(shiftedCustomPoly) : null;

  const shiftedBldgs = [];
  const contextBoxBounds = [-100.0, -100.0, 100.0, 100.0];
  for (const b of parsedBldgs) {
    if (siteB && b.id === siteB.id) continue;

    const vList = b.vertices.map(([vx, vy]) => [round2(vx - scx), round2(vy - scy)]);
    const bBox = ringBBox(vList);
    if (!bboxOverlaps(bBox, contextBoxBounds, 0.0)) continue;

    const hList = Array.isArray(b.holes)
      ? b.holes.map((hole) => hole.map(([vx, vy]) => [round2(vx - scx), round2(vy - scy)]))
      : [];
    if (customClipPoly && vList.length >= 3) {
      if (bboxOverlaps(customBBox, bBox, 0.5)) {
        const bClip = toClippingPoly([vList, ...hList]);
        if (bClip) {
          const inter = safeIntersection(customClipPoly, bClip);
          if (inter.length > 0) continue;
        }
      }
    }

    shiftedBldgs.push({
      id: b.id,
      vertices: vList,
      vertices_2d: vList,
      holes: hList,
      area: b.area,
      height: b.height,
      height_m: b.height_m,
      tags: b.tags,
    });
  }

  const rawSiteVerts = shiftedCustomPoly
    ? shiftedCustomPoly
    : siteB.vertices.map(([vx, vy]) => [round2(vx - scx), round2(vy - scy)]);

  const shiftedRoads = parsedRoads.map((r) => ({
    highway_type: r.highway_type,
    width_m: r.width_m,
    polyline_2d: r.polyline_2d.map(([rx, ry]) => [round2(rx - scx), round2(ry - scy)]),
  }));

  const shiftedSiteVerts = computeSmartParcel(
    rawSiteVerts,
    shiftedBldgs,
    shiftedRoads,
    shiftedCustomPoly,
    roadSetback,
    buildingSetback
  );

  const areaTier = computeAreaTier(siteAreaEstimate);
  const timestamp = Math.floor(Date.now() / 1000);
  const siteId = `custom_${areaTier.toLowerCase()}_${timestamp}`;
  const metrics = computeUrbanMetrics(shiftedSiteVerts, shiftedBldgs, 100.0);
  const [slat, slon] = localMetersToLatlon(scx, scy, lat, lon);

  onProgress?.('Extruding 3D geometry & context...');
  const radius = 100.0;
  const siteOpen = ensureRingOrientation(shiftedSiteVerts, true);
  const [cx, cy] = siteOpen.length >= 3 ? ringCentroid(siteOpen) : [0, 0];
  const siteArea = siteOpen.length >= 3 ? Math.round(Math.abs(ringSignedArea(siteOpen)) * 10) / 10 : metrics.site_area_m2;
  const finalTier = computeAreaTier(siteArea || siteAreaEstimate);
  const siteBoundaryCoords = siteOpen.map(([px, py]) => [px - cx, py - cy]);

  const clipBox = [[
    [cx - radius, cy - radius],
    [cx + radius, cy - radius],
    [cx + radius, cy + radius],
    [cx - radius, cy + radius],
    [cx - radius, cy - radius],
  ]];
  const clipBounds = [cx - radius, cy - radius, cx + radius, cy + radius];
  const siteClipPoly = toClippingPoly(siteOpen);
  const siteBox = siteOpen.length >= 3 ? ringBBox(siteOpen) : null;

  const buildingMeshes = [];
  const rawBuildings = [];
  for (const b of shiftedBldgs) {
    const h = Math.max(4.0, Number(b.height ?? b.height_m ?? 18.0));
    const outerVerts = b.vertices_2d || b.vertices || [];
    const holeVerts = Array.isArray(b.holes) ? b.holes : [];
    let bPoly = toClippingPoly(holeVerts.length > 0 ? [outerVerts, ...holeVerts] : outerVerts);
    if (!bPoly) continue;
    const bArea = Math.round(polygonArea(bPoly) * 10) / 10;

    let workMulti = [bPoly];
    if (siteClipPoly && siteBox && bboxOverlaps(ringBBox(bPoly[0]), siteBox, 0.5)) {
      const diff = safeDifference(workMulti, [siteClipPoly]);
      if (diff.length === 0) continue;
      const largest = largestPolygon(diff);
      if (!largest) continue;
      workMulti = [largest];
    }

    const clippedMulti = safeIntersection(workMulti, clipBox);
    const clippedPoly = largestPolygon(clippedMulti);
    if (!clippedPoly) continue;

    const mesh = extrudePolygon(clippedPoly, h);
    if (!mesh) continue;

    const centeredVerts = mesh.vertices.map(([vx, vy, vz]) => [round3(vx - cx), round3(vy - cy), vz]);
    const bFloors = Math.max(1, Math.round(h / 3.5));
    const bUse = parseBuildingFunction(b.tags, h);
    buildingMeshes.push({
      vertices: centeredVerts,
      faces: mesh.faces,
      height: Math.round(h * 10) / 10,
      area: bArea,
      floors: bFloors,
      use: bUse,
    });
    const fpOpen = ensureRingOrientation(clippedPoly[0], true).map(([px, py]) => [round2(px - cx), round2(py - cy)]);
    rawBuildings.push({
      id: b.id,
      vertices_2d: fpOpen,
      height: Math.round(h * 10) / 10,
      area: bArea,
      floors: bFloors,
      use: bUse,
    });
  }

  let siteMesh = null;
  if (siteClipPoly) {
    const clippedSite = largestPolygon(safeIntersection(siteClipPoly, clipBox)) || siteClipPoly;
    const mesh = extrudePolygon(clippedSite, 0.2);
    if (mesh) {
      siteMesh = {
        vertices: mesh.vertices.map(([vx, vy, vz]) => [round3(vx - cx), round3(vy - cy), vz]),
        faces: mesh.faces,
      };
    }
  }

  const roadCapsules = [];
  for (const r of shiftedRoads) {
    const hwType = String(r.highway_type || '').toLowerCase();
    if (NON_VEHICULAR_HIGHWAYS.has(hwType)) continue;
    const pts = r.polyline_2d || [];
    const width = Number(r.width_m || 6.0);
    if (pts.length < 2) continue;
    const segCaps = bufferPolylineCapsules(pts, width / 2.0, clipBounds);
    if (segCaps.length > 0) roadCapsules.push(...segCaps);
  }

  const roadMeshes = [];
  const roadOutlines = [];
  if (roadCapsules.length > 0) {
    const mergedRoads = safeUnion(roadCapsules);
    const clippedRoads = mergedRoads.length > 0 ? safeIntersection(mergedRoads, clipBox) : [];
    for (const rp of clippedRoads) {
      if (polygonArea(rp) < 1.0) continue;
      const mesh = extrudePolygon(rp, 0.01);
      if (!mesh) continue;
      roadMeshes.push({
        vertices: mesh.vertices.map(([vx, vy, vz]) => [round3(vx - cx), round3(vy - cy), vz]),
        faces: mesh.faces,
      });
      for (const ring of rp) {
        roadOutlines.push(ring.map(([px, py]) => [round2(px - cx), round2(py - cy)]));
      }
    }
  }

  const actualHeights = buildingMeshes.map((b) => b.height).filter((h) => Number.isFinite(h));
  const calcAvgH = actualHeights.length
    ? actualHeights.reduce((a, b) => a + b, 0) / actualHeights.length
    : metrics.avg_height_m;
  const calcMaxH = actualHeights.length ? Math.max(...actualHeights) : metrics.max_height_m;

  const sceneData = {
    buildings: buildingMeshes,
    site: siteMesh,
    sitePerimeter: siteBoundaryCoords,
    roads: roadMeshes,
    roadOutlines,
    greenSpaces: [],
    siteArea,
    areaTier: finalTier,
    radius,
    maxHeight: Math.round(calcMaxH * 10) / 10,
    cityName: customName,
    coords: { lat: Math.round(slat * 1e6) / 1e6, lon: Math.round(slon * 1e6) / 1e6 },
    debugLayers: {},
    metrics: {
      siteArea,
      areaTier: finalTier,
      far: metrics.floor_area_ratio,
      buildingCount: buildingMeshes.length,
      maxHeight: Math.round(calcMaxH * 10) / 10,
      avgHeight: Math.round(calcAvgH * 10) / 10,
      maxFloors: Math.max(1, Math.round(calcMaxH / 3.8)),
      avgFloors: Math.max(1, Math.round(calcAvgH / 3.8)),
    },
  };

  onProgress?.('Building interactive 3D WebGL scene...');
  const html = generateArchitecturalThreeJsHtml(sceneData);
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const blobUrl = URL.createObjectURL(blob);

  return {
    site_id: siteId,
    is_custom: true,
    is_client_only: true,
    city_code: 'custom',
    city_name: customName,
    lat: Math.round(slat * 1e6) / 1e6,
    lon: Math.round(slon * 1e6) / 1e6,
    area_tier: finalTier,
    site_area_m2: siteArea,
    avg_height_m: Math.round(calcAvgH * 10) / 10,
    max_height_m: Math.round(calcMaxH * 10) / 10,
    building_count: buildingMeshes.length,
    far: metrics.floor_area_ratio,
    render_html: blobUrl,
    scene_data: sceneData,
    raw_buildings: rawBuildings,
  };
}

export const extractUrbanContext = generateCustomSiteClient;
