![bbox-mini](https://raw.githubusercontent.com/nidabatoolsheikh/bbox-mini/main/banner.svg)

Bounding boxes for any GeoJSON object. One file, no dependencies.

```sh
npm install github:nidabatoolsheikh/bbox-mini
```

```js
const { bbox, contains, intersects, toPolygon } = require('bbox-mini');

const box = bbox({ type: 'LineString', coordinates: [[74, 31], [67, 24]] });
// [67, 24, 74, 31]

contains(box, [70, 28]);           // true
intersects(box, [73, 30, 80, 35]); // true
toPolygon(box);                    // GeoJSON Polygon
```

Boxes are `[west, south, east, north]`. Boxes crossing the antimeridian are not supported.

MIT
