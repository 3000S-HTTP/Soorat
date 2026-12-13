import type { CategoryKey } from "./catalog-data";

export type Locale = "en" | "ru" | "zh";

export type AccessLevel = "demo" | "full";

/** One placed facial feature. */
export type Feature = {
  category: CategoryKey;
  assetId: string;
  /** Resolved artwork URL used by the canvas. */
  src: string;
  /** Centre inside the 1000x1000 logical canvas. */
  x: number;
  y: number;
  /** Uniform size multiplier. */
  scale: number;
  /** Horizontal stretch multiplier. */
  scaleX: number;
  /** Vertical stretch multiplier. */
  scaleY: number;
  /** 0..1 */
  opacity: number;
};

/** Serialisable editor state (persisted to localStorage). */
export type EditorState = {
  features: Partial<Record<CategoryKey, Feature>>;
  selectedCategory: CategoryKey;
  selectedFeature: CategoryKey | null;
  gridEnabled: boolean;
};
