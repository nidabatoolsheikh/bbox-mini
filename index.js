// A bbox is [west, south, east, north].

/** Bounding box of any GeoJSON object, or null if it has no coordinates. */
function bbox(geojson) {
  const b = [Infinity, Infinity, -Infinity, -Infinity];
  const walk = (c) => {
    if (typeof c[0] !== 'number') return c.forEach(walk);
    b[0] = Math.min(b[0], c[0]);
    b[1] = Math.min(b[1], c[1]);
    b[2] = Math.max(b[2], c[0]);
    b[3] = Math.max(b[3], c[1]);
  };
  const visit = (g) => {
    if (!g) return;
    if (g.type === 'FeatureCollection') g.features.forEach(visit);
    else if (g.type === 'Feature') visit(g.geometry);
    else if (g.type === 'GeometryCollection') g.geometries.forEach(visit);
    else walk(g.coordinates);
  };
  visit(geojson);
  return b[0] === Infinity ? null : b;
}

/** Is the [lng, lat] point inside the bbox (edges included)? */
function contains([w, s, e, n], [x, y]) {
  return x >= w && x <= e && y >= s && y <= n;
}

/** Do two bboxes overlap or touch? */
function intersects(a, b) {
  return a[0] <= b[2] && a[2] >= b[0] && a[1] <= b[3] && a[3] >= b[1];
}

/** Turn a bbox into a GeoJSON Polygon. */
function toPolygon([w, s, e, n]) {
  return { type: 'Polygon', coordinates: [[[w, s], [e, s], [e, n], [w, n], [w, s]]] };
}

module.exports = { bbox, contains, intersects, toPolygon };
