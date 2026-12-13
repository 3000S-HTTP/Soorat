# FACE WITNESS — COMPOSITE STUDIO

A faithful, from-scratch reconstruction of the **Face Witness** facial-composite
editor (`https://facewitness.com/editor`): a retro Windows-95 styled studio in
which a witness assembles a police-sketch identikit by stacking independent
vector facial features on a 1000×1000 canvas.

Built with **Next.js (App Router) + React + Konva / react-konva**.

## What was reverse engineered

The original is a Next.js client app whose entire editor ships in a single
minified chunk (`_next/static/chunks/RetroEditor-*.js`). Using REA against a live
CDP session, the following were recovered **exactly** and reproduced here:

| Recovered artefact | Where it lives now |
| --- | --- |
| 383 feature assets across 13 categories (id, vector `src`, WebP thumbnail) | `public/identikit/**`, `public/identikit-thumbnails/**`, `lib/catalog-data.ts` |
| Render order, per-category anchor points, per-category base width | `lib/catalog-data.ts` (`Z_ORDER`, `ANCHORS`, `BASE_WIDTH`) |
| en / ru / zh UI strings and localised category names | `lib/catalog-data.ts` (`I18N`, `CATEGORY_NAMES`) |
| Alpha-trim image loader + pixel-accurate hit testing | `lib/imageLoader.ts` |
| Canvas geometry, zoom, export, pinch-to-scale, move handle | `components/CompositeCanvas.tsx` |
| Editor chrome (titlebar, menubar, toolbar, panels, statusbar, modal) | `components/*.tsx` |
| The complete editor stylesheet, verbatim | `app/globals.css` |

### Key mechanics (all mirrored)

* **Logical canvas** is always `1000×1000`; the Konva stage is rendered at a
  responsive square size (220–760 px desktop, min 160 px mobile) and scaled by
  `scale = size / 1000`.
* **Placement**: each feature is drawn at `BASE_WIDTH[category]` wide with its
  aspect ratio preserved (derived from the alpha-trimmed artwork), centred on
  `(x, y)` via `offsetX/offsetY = width/2, height/2`, multiplied by
  `scale`, `scaleX`, `scaleY`, and `opacity`.
* **Paint order**: fixed `Z_ORDER`; the selected category is moved to the end so
  the part being edited always sits on top.
* **Hit testing** is per-pixel against a ≤512 px alpha mask (threshold > 16) with
  a 1 px (3 px touch) margin; the active part additionally accepts a plain
  bounding-box hit so thin strokes stay grabbable. Overlapping parts cycle on
  double-click.
* **Vector trimming**: SVGs carry transparent padding. The loader rasterises them
  (≤1024 px), computes the alpha bounding box, pads ±2 px and derives
  `cropX/cropY/cropWidth/cropHeight`. Assets under `/identikit-render/` are used
  as-is.
* **Export**: the grid and selection layers are hidden, `stage.toCanvas({ pixelRatio: 1000 / size })`
  renders at full resolution, and the result downloads as
  `face-witness-composite.png`.
* **Persistence**: debounced (180 ms) to `localStorage["identikit-composite-v3"]`
  as `{ features, selectedCategory, selectedFeature, gridEnabled }`.
* **Grid**: lines at 250 / 500 / 750; the centre line is `#1544e8` (1.5 px, 0.45
  opacity), the rest `#999` (1 px, 0.22). Hidden on mobile.

## Access levels

The original gates parts behind `/api/access` (`demo` → only asset ids `001`/`002`,
`full` → everything). With no backend here the level is a client toggle in the
title bar and is persisted to `localStorage["face-witness-access"]`.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run typecheck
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
  ClassicSlider.tsx     # Win95 range control
  ClearCanvasDialog.tsx # "clear canvas" modal window
lib/
  catalog-data.ts   # generated data: assets, order, anchors, widths, i18n
  catalog.ts        # access filtering + derived helpers
  imageLoader.ts    # alpha-trim loader, masks, caches, hit tests
  useEditorState.ts # reducer + hydration + debounced persistence
  i18n.ts, types.ts
public/
  identikit/<folder>/<id>.svg             # 383 vector features
  identikit-thumbnails/<folder>/<hash>.webp
```

## Notes

* Artwork is the original site's own vector set, downloaded locally so the clone
  renders identically and works offline.
* Categories `facialHair`, `wrinkles` and `details` are empty in the reference
  build and therefore render "No features available", exactly as upstream.
