# Building Context Generator

**Building Context Generator** is a zero-install WebGL extractor and Python/CLI toolkit for pulling real-world OpenStreetMap urban building footprints, heights, setbacks, and road networks into architectural CAD, BIM, and simulation workflows (**Rhino**, **Blender**, **Grasshopper**, **Ladybug**, **Python/ML**).

**[Open Live Tool & 3D Exporter](https://guzel-hairdressers.github.io/Building-Context-Generator/)** · **[GitHub Repository](https://github.com/guzel-hairdressers/Building-Context-Generator)**

---

## What You Can Do With It

1. **In-Browser Global OSM Extraction & 1-Click 3D Export**:
   - Browse 1,541 pre-extracted parcels across 8 cities (Barcelona, Paris, NYC, Tokyo, London, Chicago, Hong Kong, Singapore) OR click **Custom Site** to pick any coordinate on Earth or draw your own parcel polygon.
   - Download any site directly from the top-left info card in **`.OBJ`** (grouped `SiteParcel`, `ContextBuildings`, `Roads` in meters Z-up for Rhino/Blender/SketchUp), **`.GLB`** (binary glTF), or **`.JSON`** (clean 2D footprints, heights, road outlines, FAR/height metrics for Grasshopper/Python).
   - Works on both desktop and mobile browsers (touch-friendly 3D orbit, collapsible info drawer, mobile filter sheet, full-screen map picker).

![Building Context Generator browser explorer walkthrough](assets/context-generator-demo.gif)

---

## Integrations

### 1. Shareable Deep Links & `<iframe>` Embed Mode (Zero Backend)

Link directly to any preset parcel or extract live OpenStreetMap coordinates on load via URL query parameters:

- Preset site link:
  `https://guzel-hairdressers.github.io/Building-Context-Generator/?site=l_bcn_0074`
- Live coordinate extraction link:
  `https://guzel-hairdressers.github.io/Building-Context-Generator/?lat=35.659495&lon=139.700498&name=Shibuya`
- Minimal embeddable `<iframe>` for portfolios, wikis, or notebooks (`?embed=1` hides chrome bars while keeping 3D orbit and exports):
  ```html
  <iframe
    src="https://guzel-hairdressers.github.io/Building-Context-Generator/?lat=48.853054&lon=2.350066&name=Paris&embed=1"
    width="100%"
    height="520"
    style="border: 1px solid #cbd5e1; border-radius: 12px;"
  ></iframe>
  ```

### 2. Python Library & `bcg` CLI (Simulation, Rhino/Grasshopper & ML)

Install directly from GitHub:

```bash
pip install git+https://github.com/guzel-hairdressers/Building-Context-Generator.git
```

**1-line CLI export** (writes Z-up metric `.obj`, `.glb`, `.json`, or standalone `.html`):

```bash
bcg extract --query "Shibuya Scramble Crossing, Tokyo" --out ./shibuya --format obj,glb,json
bcg extract --lat 48.853054 --lon 2.350066 --name "Paris" --out ./paris --format obj,json
```

**Python API**:

```python
from building_context_generator import extract_site

site = extract_site(lat=48.853054, lon=2.350066, name="Paris")
site.to_obj("paris_context.obj")   # Rhino / Blender / EnergyPlus / CFD
site.to_glb("paris_context.glb")   # Blender / Three.js / WebXR
site.to_json("paris_context.json") # Grasshopper / Python pipelines
print(site.metrics)
```

### 3. Rhino, Blender & Grasshopper

- **Rhino / SketchUp**: Import downloaded `.obj` directly (units are meters, Z-up, centered at `(0, 0, 0)`, split into `SiteParcel`, `ContextBuildings`, and `Roads`).
- **Blender**: Import `.glb` or `.obj`, or run `blender --background --python blender_bridge.py -- paris_context.json` to set up materials and directional sun lighting automatically.
- **Grasshopper / Python**: Consume `.json` directly via `building-context-generator/v1` schema (`site_boundary.vertices_2d`, `context_buildings[].vertices_2d` + `height`, `road_outlines`, `metrics`).

---

## Local Development

```bash
pip install -e .
cd app && npm install
npm run dev
```

Open `http://localhost:5173` in your browser.
