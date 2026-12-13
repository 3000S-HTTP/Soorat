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

/** Logical canvas is always 1000x1000; the stage is scaled to fit the viewport. */
export const CANVAS_SIZE = 1000;

/** Persistence key used by the reference build. */
export const STORAGE_KEY = "identikit-composite-v3";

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
