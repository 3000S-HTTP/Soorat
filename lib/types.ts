import type { CategoryKey } from "./catalog-data";

export type Locale = "en" | "ru" | "zh";

export type AccessLevel = "demo" | "full";

/** Editable text on the collectible ID card / AMERICAN ID. */
export type IdCardFields = {
  name: string;
  nickname: string;
  dob: string;
  number: string;
  issued: string;
  expires: string;
  tagline: string;
  address: string;
  description: string;
  extra: string;
};

/** One placed part (facial feature or body/outfit). */
export type Feature = {
  category: CategoryKey;
  assetId: string;
  /** Resolved artwork URL used by the canvas. */
  src: string;
  /** Centre inside the 900x1200 logical portrait canvas. */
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
