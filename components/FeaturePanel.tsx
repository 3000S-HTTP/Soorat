"use client";

import { memo } from "react";
import {
  assetsFor,
  categoryName,
  visibleCategories,
  type Asset,
  type CategoryKey,
} from "@/lib/catalog";
import { dictionary } from "@/lib/i18n";
import type { AccessLevel, Locale } from "@/lib/types";

const FeatureThumb = memo(function FeatureThumb({
  asset,
  selected,
  onSelect,
}: {
  asset: Asset;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      className={`feature-thumb${selected ? " is-selected" : ""}`}
      onClick={onSelect}
      title={asset.id}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={asset.thumbnailSrc ?? asset.src} alt="" loading="lazy" decoding="async" />
      <small>{asset.id.replace(/^demo_/, "")}</small>
    </button>
  );
});

type Props = {
  locale: Locale;
  access: AccessLevel;
  category: CategoryKey;
  selectedAssetId?: string;
  gridEnabled: boolean;
  onCategoryChange: (key: CategoryKey) => void;
  onAssetSelect: (key: CategoryKey, asset: Asset) => void;
  onGridChange: (enabled: boolean) => void;
};

export default function FeaturePanel({
  locale,
  access,
  category,
  selectedAssetId,
  gridEnabled,
  onCategoryChange,
  onAssetSelect,
  onGridChange,
}: Props) {
  const t = dictionary(locale);
  const assets = assetsFor(category, access);

  return (
    <aside className="editor-feature-panel">
      <div className="classic-tabs">
        <button type="button" className="is-active">
          {t.features}
        </button>
        <button type="button" disabled>
          {t.details}
        </button>
      </div>
      <div className="feature-panel-body">
        <label className="classic-field">
          {t.category}
          <select value={category} onChange={(e) => onCategoryChange(e.target.value as CategoryKey)}>
            {visibleCategories(access).map((c) => (
              <option key={c.key} value={c.key}>
                {categoryName(c.key, locale)}
              </option>
            ))}
          </select>
        </label>

        <div className="mobile-feature-heading">
          {t.featureChoice} · {categoryName(category, locale)}
        </div>

        <div
          className="feature-grid"
          key={category}
          aria-label={`${categoryName(category, locale)} ${t.features.toLowerCase()}`}
        >
          {assets.length ? (
            assets.map((asset) => (
              <FeatureThumb
                key={`${category}-${asset.id}`}
                asset={asset}
                selected={asset.id === selectedAssetId}
                onSelect={() => onAssetSelect(category, asset)}
              />
            ))
          ) : (
            <p className="empty-features">{t.noFeatures}</p>
          )}
        </div>

        <label className="classic-checkbox">
          <input
            type="checkbox"
            checked={gridEnabled}
            onChange={(e) => onGridChange(e.target.checked)}
          />
          <span aria-hidden="true">{gridEnabled ? "✓" : ""}</span>
          {t.showGrid}
        </label>
      </div>
    </aside>
  );
}
