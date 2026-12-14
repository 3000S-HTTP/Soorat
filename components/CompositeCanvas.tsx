"use client";

import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from "react";
import { Group, Image as RKImage, Layer, Line, Rect, Stage, Text } from "react-konva";
import type Konva from "konva";
import {
  ALWAYS_BEHIND,
  BASE_WIDTH,
  CANVAS_ASPECT,
  CANVAS_BACKGROUND,
  CANVAS_HEIGHT,
  CANVAS_WIDTH,
  EXPORT_HEIGHT,
  EXPORT_WIDTH,
  PORTRAIT_FILENAME,
  Z_ORDER,
  type CategoryKey,
} from "@/lib/catalog";
import {
  containsPointAlpha,
  containsPointBox,
  getResolvedImage,
  useLoadedImage,
  type LoadedImage,
} from "@/lib/imageLoader";
import type { Feature } from "@/lib/types";

export type CompositeCanvasHandle = {
  /** Download the finished portrait as a 3:4 PNG. */
  exportPng: () => void;
  /** The finished portrait as an offscreen canvas, chrome excluded. */
  capturePortrait: () => HTMLCanvasElement | null;
};

type Props = {
  features: Partial<Record<CategoryKey, Feature>>;
  activeCategory: CategoryKey;
  selected: CategoryKey | null;
  gridEnabled: boolean;
  onSelect: (key: CategoryKey | null) => void;
  onMove: (key: CategoryKey, x: number, y: number) => void;
  onScale: (key: CategoryKey, scale: number) => void;
  /** Receives the imperative API (used because the canvas is loaded with ssr:false). */
  onApi?: (api: CompositeCanvasHandle) => void;
};

const MIN_STAGE = 200;
const MOBILE_MIN_STAGE = 150;
const MAX_STAGE = 720;

function heightFor(category: CategoryKey, loaded: LoadedImage): number {
  const base = BASE_WIDTH[category];
  return (base * loaded.cropHeight) / loaded.cropWidth;
}

function FeatureNode({
  feature,
  selected,
  onMove,
  onInteractionStart,
  onInteractionEnd,
}: {
  feature: Feature;
  selected: boolean;
  onMove: (key: CategoryKey, x: number, y: number) => void;
  onInteractionStart: (e: Konva.KonvaEventObject<DragEvent>) => void;
  onInteractionEnd: () => void;
}) {
  const loaded = useLoadedImage(feature.src);
  if (!loaded) return null;
  const base = BASE_WIDTH[feature.category];
  const height = heightFor(feature.category, loaded);

  return (
    <RKImage
      id={`feature-${feature.category}`}
      image={loaded.image}
      crop={{ x: loaded.cropX, y: loaded.cropY, width: loaded.cropWidth, height: loaded.cropHeight }}
      width={base}
      height={height}
      x={feature.x}
      y={feature.y}
      offsetX={base / 2}
      offsetY={height / 2}
      scaleX={feature.scale * feature.scaleX}
      scaleY={feature.scale * feature.scaleY}
      opacity={feature.opacity}
      listening={selected}
      draggable={selected}
      onDragStart={onInteractionStart}
      onDragEnd={(e) => {
        onInteractionEnd();
        onMove(feature.category, e.target.x(), e.target.y());
      }}
    />
  );
}

function SelectionOutline({ feature }: { feature: Feature }) {
  const loaded = useLoadedImage(feature.src);
  if (!loaded) return null;
  const base = BASE_WIDTH[feature.category];
  const height = heightFor(feature.category, loaded);
  const width = base * feature.scale * feature.scaleX;
  const boxHeight = height * feature.scale * feature.scaleY;
  return (
    <Rect
      x={feature.x - width / 2}
      y={feature.y - boxHeight / 2}
      width={width}
      height={boxHeight}
      stroke="#1544e8"
      strokeWidth={1}
      dash={[5, 5]}
      opacity={0.45}
    />
  );
}

const GRID_V = [CANVAS_WIDTH * 0.25, CANVAS_WIDTH * 0.5, CANVAS_WIDTH * 0.75];
const GRID_H = [CANVAS_HEIGHT * 0.25, CANVAS_HEIGHT * 0.5, CANVAS_HEIGHT * 0.75];

/**
 * Categories that live on the always-behind layer (the body, with its neck,
 * shoulders, torso and clothing) and those that live on the face layer above it.
 * Keeping them in separate Konva layers means the body can never be raised above
 * the face, no matter what is selected.
 */
const BEHIND_KEYS = Z_ORDER.filter((key) => ALWAYS_BEHIND.has(key));
const FACE_KEYS = Z_ORDER.filter((key) => !ALWAYS_BEHIND.has(key));

const CompositeCanvas = forwardRef<CompositeCanvasHandle, Props>(function CompositeCanvas(
  { features, activeCategory, selected, gridEnabled, onSelect, onMove, onScale, onApi },
  ref,
) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<Konva.Stage | null>(null);
  const bodyLayerRef = useRef<Konva.Layer | null>(null);
  const faceLayerRef = useRef<Konva.Layer | null>(null);
  const gridLayerRef = useRef<Konva.Layer | null>(null);
  const selectionLayerRef = useRef<Konva.Layer | null>(null);
  const moveLayerRef = useRef<Konva.Layer | null>(null);
  const [size, setSize] = useState(640);
  const [isMobile, setIsMobile] = useState(false);

  const lastPress = useRef<CategoryKey | null>(null);
  const lastClick = useRef<{ x: number; y: number; time: number; category: CategoryKey } | null>(null);
  const pointerArmed = useRef(false);
  const pinch = useRef<{
    category: CategoryKey;
    distance: number;
    scale: number;
    scaleX: number;
    scaleY: number;
    nextScale: number;
  } | null>(null);
  const handleDrag = useRef<{ handleX: number; handleY: number; featureX: number; featureY: number } | null>(
    null,
  );

  // Responsive stage sizing: keep the 3:4 frame inside the available box.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const measure = () => {
      const mobile = window.matchMedia("(max-width: 720px)").matches;
      setIsMobile(mobile);
      const pad = mobile ? 8 : 40;
      const availW = Math.max(80, el.clientWidth - pad);
      let availH = el.clientHeight - pad;
      if (mobile || !Number.isFinite(availH) || availH < 80) {
        // The canvas panel is content-sized on narrow layouts.
        availH = window.innerHeight * 0.62;
      }
      const fit = Math.min(availW, availH * CANVAS_ASPECT);
      setSize(Math.max(mobile ? MOBILE_MIN_STAGE : MIN_STAGE, Math.min(MAX_STAGE, fit)));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const scale = size / CANVAS_WIDTH;
  const stageHeight = CANVAS_HEIGHT * scale;

  /**
   * Face parts, bottom-to-top. A selected face part is raised to the top of the
   * *face* layer only — the body layer is a separate layer below and is never
   * affected.
   */
  const renderOrder = useMemo(() => {
    if (selected && features[selected] && !ALWAYS_BEHIND.has(selected)) {
      return [...FACE_KEYS.filter((k) => k !== selected), selected];
    }
    return FACE_KEYS;
  }, [selected, features]);

  const bodyFeatures = BEHIND_KEYS.map((key) => ({ key, feature: features[key] })).filter(
    (entry): entry is { key: CategoryKey; feature: Feature } => Boolean(entry.feature),
  );

  const selectedFeature = selected ? features[selected] ?? null : null;
  const activeFeature = features[activeCategory] ?? null;

  /** Rasterise the portrait at export resolution, excluding editor chrome. */
  const renderPortrait = useCallback((): HTMLCanvasElement | null => {
    const stage = stageRef.current;
    if (!stage) return null;
    const hidden = [gridLayerRef.current, selectionLayerRef.current, moveLayerRef.current].filter(
      (layer): layer is Konva.Layer => Boolean(layer?.isVisible()),
    );
    hidden.forEach((layer) => layer.hide());
    stage.draw();
    const source = stage.toCanvas({ pixelRatio: EXPORT_WIDTH / size });
    hidden.forEach((layer) => layer.show());
    stage.draw();

    const output = document.createElement("canvas");
    output.width = EXPORT_WIDTH;
    output.height = EXPORT_HEIGHT;
    const ctx = output.getContext("2d");
    if (!ctx) return null;
    ctx.fillStyle = CANVAS_BACKGROUND;
    ctx.fillRect(0, 0, output.width, output.height);
    ctx.drawImage(source, 0, 0, output.width, output.height);
    return output;
  }, [size]);

  const exportPng = useCallback(() => {
    const canvas = renderPortrait();
    if (!canvas) return;
    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.download = PORTRAIT_FILENAME;
      link.href = url;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    }, "image/png");
  }, [renderPortrait]);

  useImperativeHandle(ref, () => ({ exportPng, capturePortrait: renderPortrait }), [
    exportPng,
    renderPortrait,
  ]);

  useEffect(() => {
    onApi?.({ exportPng, capturePortrait: renderPortrait });
  }, [exportPng, renderPortrait, onApi]);

  const hitTest = useCallback(
    (touch: boolean, skipDeselect: boolean): CategoryKey | null => {
      const stage = stageRef.current;
      const pos = stage?.getPointerPosition();
      if (!stage || !pos) return null;
      const px = pos.x / scale;
      const py = pos.y / scale;

      const candidates = [...renderOrder]
        .reverse()
        .concat([...BEHIND_KEYS].reverse())
        .filter((key) => {
          const feature = features[key];
          if (!feature) return false;
          const loaded = getResolvedImage(feature.src);
          return loaded ? containsPointAlpha(feature, loaded, px, py, touch) : false;
        });

      // Keep the active part clickable when its box (not necessarily its thin
      // strokes) is under the cursor, so it can be re-grabbed easily. The body
      // box is the whole canvas, so it is only offered *after* everything that
      // is actually under the cursor.
      let ordered = candidates;
      if (!touch && activeFeature) {
        const loaded = getResolvedImage(activeFeature.src);
        if (loaded && containsPointBox(activeFeature, loaded, px, py)) {
          const rest = candidates.filter((k) => k !== activeCategory);
          ordered = ALWAYS_BEHIND.has(activeCategory) ? [...rest, activeCategory] : [activeCategory, ...rest];
        }
      }

      if (!ordered.length) {
        lastPress.current = null;
        lastClick.current = null;
        if (!skipDeselect) onSelect(null);
        return null;
      }

      // Double-click cycles through overlapping parts at the same spot.
      const prev = lastClick.current;
      const prevIndex =
        prev && Date.now() - prev.time < 650 && Math.hypot(prev.x - px, prev.y - py) < 20
          ? ordered.indexOf(prev.category)
          : -1;
      const pick =
        prevIndex >= 0 && ordered.length > 1 ? ordered[(prevIndex + 1) % ordered.length] : ordered[0];

      lastPress.current = pick;
      lastClick.current = { x: px, y: py, time: Date.now(), category: pick };
      onSelect(pick);
      return pick;
    },
    [activeCategory, activeFeature, features, onSelect, renderOrder, scale],
  );

  const onMouseDown = useCallback(
    (e: Konva.KonvaEventObject<MouseEvent>) => {
      if (e.target.getLayer()?.id() === "move-handle-layer") return;
      hitTest(false, false);
    },
    [hitTest],
  );

  const onTouchStart = useCallback(
    (e: Konva.KonvaEventObject<TouchEvent>) => {
      const touches = e.evt.touches;
      if (touches.length === 1) {
        pointerArmed.current =
          e.target.getLayer()?.id() !== "move-handle-layer" && !hitTest(true, true);
        return;
      }
      pointerArmed.current = false;
      const category = lastPress.current ?? selected;
      if (!category || touches.length < 2) return;
      const feature = features[category];
      if (!feature) return;
      e.evt.preventDefault();
      stageRef.current?.findOne(`#feature-${category}`)?.stopDrag();
      e.target.stopDrag();
      const distance = Math.hypot(
        touches[0].clientX - touches[1].clientX,
        touches[0].clientY - touches[1].clientY,
      );
      selectionLayerRef.current?.hide();
      pinch.current = {
        category,
        distance,
        scale: feature.scale,
        scaleX: feature.scaleX,
        scaleY: feature.scaleY,
        nextScale: feature.scale,
      };
    },
    [features, hitTest, selected],
  );

  const onTouchMove = useCallback((e: Konva.KonvaEventObject<TouchEvent>) => {
    const state = pinch.current;
    const touches = e.evt.touches;
    if (!state || touches.length < 2) return;
    e.evt.preventDefault();
    const stage = stageRef.current;
    stage?.findOne(`#feature-${state.category}`)?.stopDrag();
    e.target.stopDrag();
    const distance = Math.hypot(
      touches[0].clientX - touches[1].clientX,
      touches[0].clientY - touches[1].clientY,
    );
    const nextScale = Math.max(0.25, Math.min(5, (state.scale * distance) / Math.max(1, state.distance)));
    state.nextScale = nextScale;
    const node = stage?.findOne(`#feature-${state.category}`);
    node?.scale({ x: nextScale * state.scaleX, y: nextScale * state.scaleY });
    node?.getLayer()?.batchDraw();
  }, []);

  const onTouchEnd = useCallback(
    (e: Konva.KonvaEventObject<TouchEvent>) => {
      if (e.evt.touches.length >= 2) return;
      const state = pinch.current;
      pinch.current = null;
      selectionLayerRef.current?.show();
      if (state) {
        pointerArmed.current = false;
        onScale(state.category, state.nextScale);
      } else if (e.evt.touches.length === 0 && pointerArmed.current) {
        pointerArmed.current = false;
        onSelect(null);
      }
    },
    [onScale, onSelect],
  );

  return (
    <div className="canvas-panel" ref={wrapRef}>
      <Stage
        ref={stageRef}
        width={size}
        height={stageHeight}
        className="composite-stage"
        onMouseDown={onMouseDown}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        {/* Layer 1 — background paper. */}
        <Layer scaleX={scale} scaleY={scale}>
          <Rect width={CANVAS_WIDTH} height={CANVAS_HEIGHT} fill={CANVAS_BACKGROUND} />
        </Layer>

        {/* Layer 2 — the body: neck, shoulders, torso and clothing. Always
            behind everything else; selection can never reorder it. */}
        <Layer ref={bodyLayerRef} scaleX={scale} scaleY={scale}>
          {bodyFeatures.map(({ key, feature }) => (
            <FeatureNode
              key={`${key}-${feature.assetId}`}
              feature={feature}
              selected={selected === key}
              onMove={onMove}
              onInteractionStart={(e) => {
                if (lastPress.current !== key) {
                  e.target.stopDrag();
                  return;
                }
                selectionLayerRef.current?.hide();
              }}
              onInteractionEnd={() => selectionLayerRef.current?.show()}
            />
          ))}
        </Layer>

        {/* Layer 3 — the face: every facial feature, drawn above the body. */}
        <Layer ref={faceLayerRef} scaleX={scale} scaleY={scale}>
          {renderOrder.map((key) => {
            const feature = features[key];
            if (!feature) return null;
            return (
              <FeatureNode
                key={`${key}-${feature.assetId}`}
                feature={feature}
                selected={selected === key}
                onMove={onMove}
                onInteractionStart={(e) => {
                  // Cancel a drag that started on a part other than the last press
                  // (overlapping artwork picks by alpha, not by z-order).
                  if (lastPress.current !== key) {
                    e.target.stopDrag();
                    return;
                  }
                  selectionLayerRef.current?.hide();
                }}
                onInteractionEnd={() => selectionLayerRef.current?.show()}
              />
            );
          })}
        </Layer>

        <Layer
          ref={gridLayerRef}
          scaleX={scale}
          scaleY={scale}
          visible={gridEnabled && !isMobile}
          listening={false}
        >
          {GRID_V.map((stop) => (
            <Line
              key={`v-${stop}`}
              points={[stop, 0, stop, CANVAS_HEIGHT]}
              stroke={Math.abs(stop - CANVAS_WIDTH / 2) < 0.001 ? "#1544e8" : "#999"}
              strokeWidth={Math.abs(stop - CANVAS_WIDTH / 2) < 0.001 ? 1.5 : 1}
              opacity={Math.abs(stop - CANVAS_WIDTH / 2) < 0.001 ? 0.45 : 0.22}
            />
          ))}
          {GRID_H.map((stop) => (
            <Line
              key={`h-${stop}`}
              points={[0, stop, CANVAS_WIDTH, stop]}
              stroke={Math.abs(stop - CANVAS_HEIGHT / 2) < 0.001 ? "#1544e8" : "#999"}
              strokeWidth={Math.abs(stop - CANVAS_HEIGHT / 2) < 0.001 ? 1.5 : 1}
              opacity={Math.abs(stop - CANVAS_HEIGHT / 2) < 0.001 ? 0.45 : 0.22}
            />
          ))}
        </Layer>

        <Layer ref={selectionLayerRef} scaleX={scale} scaleY={scale} listening={false}>
          {selectedFeature ? <SelectionOutline feature={selectedFeature} /> : null}
        </Layer>

        {isMobile && selectedFeature ? (
          <Layer ref={moveLayerRef} id="move-handle-layer" scaleX={scale} scaleY={scale}>
            <Group
              x={selectedFeature.x + (BASE_WIDTH[selectedFeature.category] * selectedFeature.scale * selectedFeature.scaleX) / 2 + 72}
              y={selectedFeature.y - 72}
              draggable
              onDragStart={(e) => {
                handleDrag.current = {
                  handleX: e.target.x(),
                  handleY: e.target.y(),
                  featureX: selectedFeature.x,
                  featureY: selectedFeature.y,
                };
              }}
              onDragMove={(e) => {
                const state = handleDrag.current;
                if (!state) return;
                const nextX = state.featureX + (e.target.x() - state.handleX);
                const nextY = state.featureY + (e.target.y() - state.handleY);
                const node = stageRef.current?.findOne(`#feature-${selectedFeature.category}`);
                node?.position({ x: nextX, y: nextY });
                node?.getLayer()?.batchDraw();
              }}
              onDragEnd={(e) => {
                const state = handleDrag.current;
                handleDrag.current = null;
                if (!state) return;
                onMove(
                  selectedFeature.category,
                  state.featureX + (e.target.x() - state.handleX),
                  state.featureY + (e.target.y() - state.handleY),
                );
              }}
            >
              <Rect
                x={-54}
                y={-54}
                width={108}
                height={108}
                fill="#c0c0c0"
                stroke="#555"
                strokeWidth={7}
                shadowColor="#fff"
                shadowOffsetX={-5}
                shadowOffsetY={-5}
              />
              <Rect x={-40} y={-40} width={80} height={80} fill="#000080" />
              <Text
                x={-43}
                y={-41}
                width={86}
                height={82}
                text="✥"
                align="center"
                verticalAlign="middle"
                fill="#fff"
                fontSize={68}
                fontStyle="bold"
              />
            </Group>
          </Layer>
        ) : null}
      </Stage>
    </div>
  );
});

export default CompositeCanvas;
