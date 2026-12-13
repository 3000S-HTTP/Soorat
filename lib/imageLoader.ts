"use client";

import { useEffect, useState } from "react";
import { BASE_WIDTH, type CategoryKey } from "./catalog-data";
import type { Feature } from "./types";

/**
 * Loading an identikit part.
 *
 * Vector parts carry transparent padding around the artwork. The reference app
 * pre-rasterises trimmed WebP "render" files; when only the SVG is available it
 * trims the alpha bounding box client-side. We keep that fallback path so the
 * SVG artwork aligns exactly like the pre-rendered bitmaps.
 */
export type LoadedImage = {
  image: HTMLImageElement;
  cropX: number;
  cropY: number;
  cropWidth: number;
  cropHeight: number;
};

export type AlphaMask = { width: number; height: number; alpha: Uint8ClampedArray };

const TRIM_ALPHA_THRESHOLD = 8;
const HIT_ALPHA_THRESHOLD = 16;
const MAX_TRIM_DIM = 1024;
const MAX_MASK_DIM = 512;

const loadCache = new Map<string, Promise<LoadedImage>>();
const resolvedCache = new Map<string, LoadedImage>();
const maskCache = new WeakMap<LoadedImage, AlphaMask>();

/** Synchronous lookup for hit-testing; undefined until the part has loaded. */
export function getResolvedImage(src: string): LoadedImage | undefined {
  return resolvedCache.get(src);
}

export function loadIdentikitImage(src: string): Promise<LoadedImage> {
  const cached = loadCache.get(src);
  if (cached) return cached;

  const promise = new Promise<LoadedImage>((resolve, reject) => {
    const image = new window.Image();
    image.decoding = "async";
    image.onload = () => {
      const w = image.naturalWidth || image.width;
      const h = image.naturalHeight || image.height;

      // Pre-rendered bitmaps are already trimmed.
      if (src.includes("/identikit-render/")) {
        resolve({ image, cropX: 0, cropY: 0, cropWidth: w, cropHeight: h });
        return;
      }

      const scale = Math.min(1, MAX_TRIM_DIM / Math.max(w, h));
      const cw = Math.max(1, Math.round(w * scale));
      const ch = Math.max(1, Math.round(h * scale));
      const canvas = document.createElement("canvas");
      canvas.width = cw;
      canvas.height = ch;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) {
        resolve({ image, cropX: 0, cropY: 0, cropWidth: w, cropHeight: h });
        return;
      }

      ctx.drawImage(image, 0, 0, cw, ch);
      const data = ctx.getImageData(0, 0, cw, ch).data;

      let minX = cw;
      let minY = ch;
      let maxX = -1;
      let maxY = -1;
      for (let y = 0; y < ch; y += 1) {
        for (let x = 0; x < cw; x += 1) {
          if (data[(y * cw + x) * 4 + 3] <= TRIM_ALPHA_THRESHOLD) continue;
          if (x < minX) minX = x;
          if (y < minY) minY = y;
          if (x > maxX) maxX = x;
          if (y > maxY) maxY = y;
        }
      }

      if (maxX < minX || maxY < minY) {
        resolve({ image, cropX: 0, cropY: 0, cropWidth: w, cropHeight: h });
        return;
      }

      minX = Math.max(0, minX - 2);
      minY = Math.max(0, minY - 2);
      maxX = Math.min(cw - 1, maxX + 2);
      maxY = Math.min(ch - 1, maxY + 2);

      resolve({
        image,
        cropX: minX / scale,
        cropY: minY / scale,
        cropWidth: (maxX - minX + 1) / scale,
        cropHeight: (maxY - minY + 1) / scale,
      });
    };
    image.onerror = () => reject(new Error("identikit_image_load_failed"));
    image.src = src;
  });

  loadCache.set(src, promise);
  promise.catch(() => loadCache.delete(src));
  promise.then((loaded) => resolvedCache.set(src, loaded)).catch(() => {});
  return promise;
}

export function getAlphaMask(loaded: LoadedImage): AlphaMask | null {
  const cached = maskCache.get(loaded);
  if (cached) return cached;

  const canvas = document.createElement("canvas");
  const scale = Math.min(1, MAX_MASK_DIM / Math.max(loaded.cropWidth, loaded.cropHeight));
  canvas.width = Math.max(1, Math.round(loaded.cropWidth * scale));
  canvas.height = Math.max(1, Math.round(loaded.cropHeight * scale));
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;

  ctx.drawImage(
    loaded.image,
    loaded.cropX,
    loaded.cropY,
    loaded.cropWidth,
    loaded.cropHeight,
    0,
    0,
    canvas.width,
    canvas.height,
  );
  const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
  const alpha = new Uint8ClampedArray(canvas.width * canvas.height);
  for (let i = 0; i < alpha.length; i += 1) alpha[i] = data[i * 4 + 3];

  const mask: AlphaMask = { width: canvas.width, height: canvas.height, alpha };
  maskCache.set(loaded, mask);
  return mask;
}

/** React hook: resolve and trim a part, cached by URL. */
export function useLoadedImage(src: string | null): LoadedImage | null {
  const [loaded, setLoaded] = useState<LoadedImage | null>(null);

  useEffect(() => {
    if (!src) {
      setLoaded(null);
      return;
    }
    let alive = true;
    setLoaded(null);
    loadIdentikitImage(src)
      .then((li) => {
        if (alive) setLoaded(li);
      })
      .catch(() => {
        if (alive) setLoaded(null);
      });
    return () => {
      alive = false;
    };
  }, [src]);

  return loaded;
}

/** Rendered size of a feature in canvas units (base width fitted to the artwork aspect). */
export function featureBox(
  category: CategoryKey,
  loaded: LoadedImage,
  scale = 1,
  scaleX = 1,
  scaleY = 1,
): { width: number; height: number } {
  const base = BASE_WIDTH[category];
  const height = (base * loaded.cropHeight) / loaded.cropWidth;
  return { width: base * scale * scaleX, height: height * scale * scaleY };
}

/** Axis-aligned bounding-box test on the rendered rectangle. */
export function containsPointBox(feature: Feature, loaded: LoadedImage, px: number, py: number): boolean {
  const base = BASE_WIDTH[feature.category];
  const height = (base * loaded.cropHeight) / loaded.cropWidth;
  const localX = (px - feature.x) / (feature.scale * feature.scaleX) + base / 2;
  const localY = (py - feature.y) / (feature.scale * feature.scaleY) + height / 2;
  return localX >= 0 && localY >= 0 && localX < base && localY < height;
}

/**
 * Pixel-accurate test against the artwork alpha channel, with a small margin
 * so thin strokes stay grabbable. `touch` widens the margin.
 */
export function containsPointAlpha(
  feature: Feature,
  loaded: LoadedImage,
  px: number,
  py: number,
  touch = false,
): boolean {
  if (feature.opacity <= 0) return false;
  const base = BASE_WIDTH[feature.category];
  const height = (base * loaded.cropHeight) / loaded.cropWidth;
  const localX = (px - feature.x) / (feature.scale * feature.scaleX) + base / 2;
  const localY = (py - feature.y) / (feature.scale * feature.scaleY) + height / 2;
  if (localX < 0 || localY < 0 || localX >= base || localY >= height) return false;

  const mask = getAlphaMask(loaded);
  if (!mask) return false;

  const cx = Math.floor((localX / base) * mask.width);
  const cy = Math.floor((localY / height) * mask.height);
  const radius = touch ? 3 : 1;
  for (let dy = -radius; dy <= radius; dy += 1) {
    for (let dx = -radius; dx <= radius; dx += 1) {
      const x = cx + dx;
      const y = cy + dy;
      if (x < 0 || y < 0 || x >= mask.width || y >= mask.height) continue;
      if (mask.alpha[y * mask.width + x] > HIT_ALPHA_THRESHOLD) return true;
    }
  }
  return false;
}
