"use client";

import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from "react";
import {
  ANCHORS,
  LEGACY_STORAGE_KEY,
  STORAGE_KEY,
  assetsFor,
  findAsset,
  toPortrait,
  visibleCategories,
} from "./catalog";
import type { AccessLevel } from "./types";
import type { Asset, CategoryKey } from "./catalog-data";
import type { EditorState, Feature } from "./types";

type Action =
  | { type: "hydrate"; state: EditorState }
  | { type: "chooseCategory"; key: CategoryKey }
  | { type: "chooseAsset"; key: CategoryKey; asset: Asset }
  | { type: "updateFeature"; key: CategoryKey; patch: Partial<Feature> }
  | { type: "removeFeature"; key: CategoryKey }
  | { type: "clearFeatures" }
  | { type: "selectFeature"; key: CategoryKey | null }
  | { type: "setGridEnabled"; enabled: boolean };

function emptyState(access: AccessLevel): EditorState {
  return {
    features: {},
    selectedCategory: visibleCategories(access)[0]?.key ?? "chin",
    selectedFeature: null,
    gridEnabled: true,
  };
}

function makeFeature(key: CategoryKey, asset: Asset): Feature {
  const anchor = ANCHORS[key];
  return {
    category: key,
    assetId: asset.id,
    src: asset.src,
    x: anchor.x,
    y: anchor.y,
    scale: 1,
    scaleX: 1,
    scaleY: 1,
    opacity: 1,
  };
}

function reducer(state: EditorState, action: Action): EditorState {
  switch (action.type) {
    case "hydrate":
      return action.state;

    case "chooseCategory": {
      const key = action.key;
      const nextSelected = state.features[key] ? key : null;
      if (state.selectedCategory === key && state.selectedFeature === nextSelected) return state;
      return { ...state, selectedCategory: key, selectedFeature: nextSelected };
    }

    case "chooseAsset": {
      const { key, asset } = action;
      const existing = state.features[key];
      const feature: Feature = existing
        ? { ...existing, assetId: asset.id, src: asset.src, category: key }
        : makeFeature(key, asset);
      const features: Partial<Record<CategoryKey, Feature>> = { ...state.features, [key]: feature };
      return {
        ...state,
        selectedCategory: key,
        selectedFeature: key,
        features,
      };
    }

    case "updateFeature": {
      const current = state.features[action.key];
      if (!current) return state;
      const changed = Object.entries(action.patch).some(
        ([k, v]) => (current as Record<string, unknown>)[k] !== v,
      );
      if (!changed) return state;
      const features: Partial<Record<CategoryKey, Feature>> = {
        ...state.features,
        [action.key]: { ...current, ...action.patch },
      };
      return {
        ...state,
        features,
      };
    }

    case "removeFeature": {
      if (!state.features[action.key]) return state;
      const features = { ...state.features };
      delete features[action.key];
      return {
        ...state,
        features,
        selectedFeature: state.selectedFeature === action.key ? null : state.selectedFeature,
      };
    }

    case "clearFeatures":
      if (Object.keys(state.features).length === 0) return state;
      return { ...state, features: {}, selectedFeature: null };

    case "selectFeature": {
      const key = action.key;
      if (!key) {
        return state.selectedFeature === null ? state : { ...state, selectedFeature: null };
      }
      if (state.selectedFeature === key && state.selectedCategory === key) return state;
      return { ...state, selectedFeature: key, selectedCategory: key };
    }

    case "setGridEnabled":
      return { ...state, gridEnabled: action.enabled };

    default:
      return state;
  }
}

type StoredState = {
  features?: Record<string, Partial<Feature> | null>;
  selectedCategory?: string;
  selectedFeature?: string | null;
  gridEnabled?: boolean;
};

function readStored(key: string): StoredState | null {
  const raw = JSON.parse(localStorage.getItem(key) ?? "null");
  if (!raw || typeof raw !== "object" || !raw.features) return null;
  return raw as StoredState;
}

/**
 * Rebuild the feature map from stored state.
 *
 * `migrate` translates a saved reference-canvas composition (1000x1000) onto the
 * SOORAT portrait canvas, preserving each part's offset from its anchor so the
 * saved face keeps its proportions. Unknown categories/parts are dropped.
 */
function normaliseFeatures(
  raw: StoredState,
  access: AccessLevel,
  migrate: boolean,
): Partial<Record<CategoryKey, Feature>> {
  const features: Partial<Record<CategoryKey, Feature>> = {};
  for (const [key, value] of Object.entries(raw.features ?? {})) {
    if (!value) continue;
    const category = key as CategoryKey;
    if (!ANCHORS[category]) continue;
    // Legacy demo state referenced a glasses part that no longer exists.
    const assetId =
      category === "glasses" && value.assetId === "002" ? "001" : value.assetId;
    if (!assetId) continue;
    const asset = findAsset(category, assetId, access);
    if (!asset) continue;

    const anchor = ANCHORS[category];
    const num = (v: unknown, fallback: number) =>
      typeof v === "number" && Number.isFinite(v) ? v : fallback;

    let x = num(value.x, anchor.x);
    let y = num(value.y, anchor.y);
    if (migrate) {
      const p = toPortrait(x, y);
      x = p.x;
      y = p.y;
    }

    features[category] = {
      category,
      assetId: asset.id,
      src: asset.src,
      x,
      y,
      scale: num(value.scale, 1),
      scaleX: num(value.scaleX, 1),
      scaleY: num(value.scaleY, 1),
      opacity: num(value.opacity, 1),
    };
  }
  return features;
}

function fromStored(
  raw: StoredState,
  access: AccessLevel,
  migrate: boolean,
): EditorState {
  const fallback = emptyState(access);
  const features = normaliseFeatures(raw, access, migrate);
  const selectedCategory = assetsFor(raw.selectedCategory as CategoryKey, access).length
    ? (raw.selectedCategory as CategoryKey)
    : fallback.selectedCategory;
  return {
    features,
    selectedCategory,
    selectedFeature: features[selectedCategory] ? selectedCategory : null,
    gridEnabled: raw.gridEnabled !== false,
  };
}

function hydrate(access: AccessLevel): EditorState {
  const fallback = emptyState(access);
  try {
    const current = readStored(STORAGE_KEY);
    if (current) return fromStored(current, access, false);
    // One-time migration from the reference build's saved composition.
    const legacy = readStored(LEGACY_STORAGE_KEY);
    if (legacy) return fromStored(legacy, access, true);
    return fallback;
  } catch {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
    return fallback;
  }
}

export function useEditorState(access: AccessLevel) {
  const [state, dispatch] = useReducer(reducer, undefined, () => emptyState(access));
  const [hydrated, setHydrated] = useState(false);
  const latest = useRef(state);
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const shouldSave = useRef(false);

  // Hydrate from storage on mount / when the access level changes.
  useEffect(() => {
    dispatch({ type: "hydrate", state: hydrate(access) });
    setHydrated(true);
  }, [access]);

  // Debounced persistence.
  useEffect(() => {
    latest.current = state;
    shouldSave.current = hydrated;
    if (!hydrated) return;
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(latest.current));
      } catch {
        /* storage may be unavailable */
      }
    }, 180);
    return () => {
      if (saveTimer.current) clearTimeout(saveTimer.current);
    };
  }, [hydrated, state]);

  useEffect(
    () => () => {
      if (shouldSave.current) {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(latest.current));
        } catch {
          /* ignore */
        }
      }
    },
    [],
  );

  const chooseCategory = useCallback(
    (key: CategoryKey) => dispatch({ type: "chooseCategory", key }),
    [],
  );
  const chooseAsset = useCallback((key: CategoryKey, asset: Asset) => {
    if (!assetsFor(key, access).some((a) => a.id === asset.id)) return;
    dispatch({ type: "chooseAsset", key, asset });
  }, [access]);
  const updateFeature = useCallback(
    (key: CategoryKey, patch: Partial<Feature>) => dispatch({ type: "updateFeature", key, patch }),
    [],
  );
  const removeFeature = useCallback(
    (key: CategoryKey) => dispatch({ type: "removeFeature", key }),
    [],
  );
  const clearFeatures = useCallback(() => dispatch({ type: "clearFeatures" }), []);
  const selectFeature = useCallback(
    (key: CategoryKey | null) => dispatch({ type: "selectFeature", key }),
    [],
  );
  const setGridEnabled = useCallback(
    (enabled: boolean) => dispatch({ type: "setGridEnabled", enabled }),
    [],
  );

  const selected = state.selectedFeature ? state.features[state.selectedFeature] ?? null : null;

  return useMemo(
    () => ({
      state,
      selected,
      hydrated,
      chooseCategory,
      chooseAsset,
      updateFeature,
      removeFeature,
      clearFeatures,
      selectFeature,
      setGridEnabled,
    }),
    [
      state,
      selected,
      hydrated,
      chooseCategory,
      chooseAsset,
      updateFeature,
      removeFeature,
      clearFeatures,
      selectFeature,
      setGridEnabled,
    ],
  );
}
