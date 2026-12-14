import {
  ANCHORS,
  BASE_WIDTH,
  CATALOG,
  CATEGORIES,
  CATEGORY_NAMES,
  Z_ORDER,
  type Asset,
  type Category,
  type CategoryKey,
} from "./catalog-data";
import type { AccessLevel, Locale } from "./types";

export {
  ANCHORS,
  BASE_WIDTH,
  CATALOG,
  CATEGORIES,
  CATEGORY_NAMES,
  Z_ORDER,
};
export type { Asset, Category, CategoryKey };

/** Logical portrait canvas: a 3:4 vertical frame (900x1200). */
export const CANVAS_WIDTH = 900;
export const CANVAS_HEIGHT = 1200;
/** Width / height = 0.75. */
export const CANVAS_ASPECT = CANVAS_WIDTH / CANVAS_HEIGHT;

/** Exported portrait resolution (2x the logical canvas). */
export const EXPORT_WIDTH = CANVAS_WIDTH * 2;
export const EXPORT_HEIGHT = CANVAS_HEIGHT * 2;

export const PORTRAIT_FILENAME = "soorat-portrait.png";

/** Canvas paper colour, used on screen and baked into exports. */
export const CANVAS_BACKGROUND = "#f1f1ee";

/** SOORAT persistence key, plus the legacy reference key we migrate from. */
export const STORAGE_KEY = "soorat-composite-v4";
export const LEGACY_STORAGE_KEY = "identikit-composite-v3";
export const LOCALE_KEY = "soorat-locale";
export const ACCESS_KEY = "soorat-access";
export const LEGACY_LOCALE_KEY = "face-witness-locale";
export const LEGACY_ACCESS_KEY = "face-witness-access";

/**
 * Reference square canvas (1000x1000) -> SOORAT portrait canvas (900x1200).
 *
 *   x' = x * FACE_SCALE + FACE_OFFSET_X
 *   y' = y * FACE_SCALE + FACE_OFFSET_Y
 *
 * `canonicalAnchors` / `canonicalBaseWidth` below are the pre-migration values;
 * they are only used when translating an existing saved composition.
 */
export const FACE_SCALE = 0.8;
export const FACE_OFFSET_X = 50;
export const FACE_OFFSET_Y = 214;

export const CANONICAL_ANCHORS: Record<CategoryKey, { x: number; y: number }> = {
  body: { x: 450, y: 950 },
  chin: { x: 500, y: 515 },
  ears: { x: 500, y: 500 },
  eyes: { x: 500, y: 430 },
  eyebrows: { x: 500, y: 365 },
  nose: { x: 500, y: 520 },
  mouth: { x: 500, y: 650 },
  hair: { x: 500, y: 245 },
  facialHair: { x: 500, y: 690 },
  beard: { x: 500, y: 700 },
  mustache: { x: 500, y: 610 },
  wrinkles: { x: 500, y: 535 },
  details: { x: 500, y: 590 },
  glasses: { x: 500, y: 435 },
};

/** Categories that always sit behind everything, even while selected. */
export const ALWAYS_BEHIND: ReadonlySet<CategoryKey> = new Set<CategoryKey>(["body"]);

/** Map a reference-canvas point onto the portrait canvas. */
export function toPortrait(x: number, y: number): { x: number; y: number } {
  return { x: x * FACE_SCALE + FACE_OFFSET_X, y: y * FACE_SCALE + FACE_OFFSET_Y };
}

const DEMO_IDS = new Set(["001", "002"]);

/**
 * Demo access exposes only the first two parts of every category.
 * Full access exposes the whole catalogue.
 */
export function assetsFor(key: CategoryKey, access: AccessLevel): Asset[] {
  const all = CATALOG[key] ?? [];
  return access === "full" ? all : all.filter((a) => DEMO_IDS.has(a.id));
}

/** Categories that actually contain at least one accessible part. */
export function visibleCategories(access: AccessLevel): Category[] {
  return CATEGORIES.filter((c) => assetsFor(c.key, access).length > 0);
}

export function findAsset(key: CategoryKey, id: string, access: AccessLevel): Asset | undefined {
  return assetsFor(key, access).find((a) => a.id === id);
}

/** Localised category name (falls back to the base English strip label). */
export function categoryName(key: CategoryKey, locale: Locale): string {
  if (locale === "ru") return CATEGORY_NAMES.ru[key] ?? baseLabel(key);
  if (locale === "zh") return CATEGORY_NAMES.zh[key] ?? baseLabel(key);
  return baseLabel(key);
}

function baseLabel(key: CategoryKey): string {
  return CATEGORIES.find((c) => c.key === key)?.label ?? key;
}
