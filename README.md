# SOORAT — PORTRAIT STUDIO

A retro Windows-95 styled portrait studio built on the DNA of the **Face
Witness** facial-composite editor. Where the original assembled a police-sketch
identikit on a square canvas, SOORAT composes a full **3:4 portrait** — face,
neck, shoulders and outfit — and turns it into your own fictional collectible
**ID card**.

Built with **Next.js (App Router) + React + Konva / react-konva**.

## Features

* **3:4 portrait canvas** — a `900×1200` logical frame (exact 3:4) with a
  responsive 3:4 preview, a 3-column/3-row alignment grid, and a `1800×2400`
  PNG export (`soorat-portrait.png`).
* **Body & outfit category** — 30 generated upper-body parts (shoulder shapes
  and widths, slim/average/broad/muscular/soft neck columns, necklines, tees,
  shirts, knitwear, polos, blazers, coats, hoodies, uniforms, a scarf, and more)
  drawn as clean vector line art — smooth Bézier silhouettes, consistent stroke
  weights and diagonal halftone tone screens — in the same `#111111` ink idiom as
  the reference feature set. Shoulders keep a margin inside the frame and the
  neck flows continuously into the trapezius, so the jaw always sits on a
  believable neck. The body always renders behind the face.
* **ID card studio** — freeze the current portrait as the card photograph and
  export a high-quality PNG, independent of the portrait export. Four templates:
  the **SOORAT novelty** card and three **AMERICAN ID** presets — **Classic**,
  **Minimal** and **Vintage** — each with its own palette, type and border
  treatment on a shared, strictly aligned grid. Editable fields: full name,
  display name, date of birth, fictional ID number, issue date, expiration date,
  and optional address, personal description and additional info; long values
  wrap and ellipsise rather than breaking the layout. Every AMERICAN ID carries a
  visible **FICTIONAL ID — NOT A GOVERNMENT ID** designation; no real seals,
  government logos or security features are drawn.
* **383 reference features** across 13 categories (eyes, noses, mouths, hair,
  brows, ears, chins, beards, moustaches, glasses, …), alpha-trimmed and
  pixel-accurately hit-tested.
* **EN / RU / 简** localisation, **DEMO / FULL** access levels, and debounced
  `localStorage` persistence with one-time migration from the reference build's
  saved compositions.

## Key mechanics

* **Logical canvas** is always `900×1200`; the Konva stage is rendered at a
  responsive 3:4 size that fits both the available width and height, scaled by
  `scale = size / 900`.
* **Placement**: each part is drawn at `BASE_WIDTH[category]` wide with its
  aspect ratio preserved (derived from the alpha-trimmed artwork), centred on
  `(x, y)` via `offsetX/offsetY = width/2, height/2`, multiplied by `scale`,
  `scaleX`, `scaleY`, and `opacity`.
* **Paint order**: fixed `Z_ORDER` (`body` first, i.e. furthest back); the
  selected category is moved to the end so the part being edited sits on top —
  except `body`, which stays behind everything even while selected.
* **Hit testing** is per-pixel against a ≤512 px alpha mask (threshold > 16)
  with a 1 px (3 px touch) margin; the active part additionally accepts a plain
  bounding-box hit so thin strokes stay grabbable. Overlapping parts cycle on
  double-click.
* **Vector trimming**: SVGs carry transparent padding. The loader rasterises them
  (≤1024 px), computes the alpha bounding box, pads ±2 px and derives
  `cropX/cropY/cropWidth/cropHeight`.
* **Export**: the grid and selection layers are hidden,
  `stage.toCanvas({ pixelRatio: 1800 / size })` renders at full resolution, and
  the result downloads as `soorat-portrait.png`.
* **Persistence**: debounced (180 ms) to `localStorage["soorat-composite-v4"]`
  as `{ features, selectedCategory, selectedFeature, gridEnabled }`. If no v4
  state exists, the reference build's `identikit-composite-v3` composition is
  read once and migrated onto the portrait canvas.
* **Grid**: lines at 225 / 450 / 675 (vertical) and 300 / 600 / 900 (horizontal);
  the centre lines are `#1544e8` (1.5 px, 0.45 opacity), the rest `#999`
  (1 px, 0.22). Hidden on mobile.

## Access levels

Parts are gated the same way as the reference (`demo` → only asset ids
`001`/`002`, `full` → everything). With no backend here the level is a client
toggle in the title bar and is persisted to `localStorage["soorat-access"]`.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run typecheck
npm run gen:bodies # regenerate the body/outfit SVG set
```

## Project layout

```
app/
  layout.tsx        # document shell + metadata
  page.tsx          # renders <Editor/>
  globals.css       # the reference editor stylesheet (verbatim) + additions
components/
  Editor.tsx            # chrome, locale/access state, panel switching
  CompositeCanvas.tsx   # Konva stage, hit testing, drag, pinch, export
  CategoryLibrary.tsx   # bottom category strip
  FeaturePanel.tsx      # category select + thumbnail grid + grid toggle
  AdjustmentPanel.tsx   # size / stretch / position / opacity / delete
  IdCardDialog.tsx      # ID card studio (fields + live preview + export)
  SooratMark.tsx        # the pixel-bust application mark
  ClassicSlider.tsx     # Win95 range control
  ClearCanvasDialog.tsx # "clear canvas" modal window
lib/
  catalog-data.ts   # generated data: assets, order, anchors, widths, i18n
  catalog.ts        # canvas metrics, access filtering, migration transform
  idCard.ts         # canvas-2D ID card renderer
  imageLoader.ts    # alpha-trim loader, masks, caches, hit tests
  useEditorState.ts # reducer + hydration + migration + debounced persistence
  i18n.ts, types.ts
scripts/
  gen-bodies.mjs    # body/outfit asset generator (clean vector line art)
public/
  identikit/bodies/<id>.svg               # 30 generated body/outfit parts
  identikit/<folder>/<id>.svg             # 383 reference vector features
  identikit-thumbnails/<folder>/<hash>.webp
```

## Notes

* The facial feature artwork is the reference site's own vector set, downloaded
  locally so the studio renders identically and works offline. The `body`
  artwork is generated here in the same ink idiom by `scripts/gen-bodies.mjs`.
* Categories `facialHair`, `wrinkles` and `details` are empty in the reference
  build and therefore render "No features available", exactly as upstream.
