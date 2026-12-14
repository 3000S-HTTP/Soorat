"use client";

import ClassicSlider from "./ClassicSlider";
import { ANCHORS } from "@/lib/catalog";
import { dictionary } from "@/lib/i18n";
import type { Feature, Locale } from "@/lib/types";

type Props = {
  locale: Locale;
  feature: Feature | null;
  hasFeatures: boolean;
  onChange: (patch: Partial<Feature>) => void;
  onDelete: () => void;
  onDeleteAll: () => void;
};

export default function AdjustmentPanel({
  locale,
  feature,
  hasFeatures,
  onChange,
  onDelete,
  onDeleteAll,
}: Props) {
  const t = dictionary(locale);
  const disabled = !feature;
  const anchor = feature ? ANCHORS[feature.category] : { x: 450, y: 600 };
  const dx = feature ? feature.x - anchor.x : 0;
  const dy = feature ? feature.y - anchor.y : 0;

  return (
    <aside className="adjustment-panel">
      <div className="retro-panel-heading">{t.adjustments}</div>
      <div className="adjustment-body">
        {!feature && <p className="adjustment-hint">{t.selectHint}</p>}

        <div className="mobile-hidden-adjustment">
          <ClassicSlider
            label={t.size}
            value={(feature?.scale ?? 1) * 100}
            min={25}
            max={500}
            suffix="%"
            disabled={disabled}
            onChange={(v) => onChange({ scale: v / 100 })}
          />
        </div>

        <ClassicSlider
          label={t.stretchX}
          value={(feature?.scaleX ?? 1) * 100}
          min={25}
          max={300}
          suffix="%"
          disabled={disabled}
          onChange={(v) => onChange({ scaleX: v / 100 })}
        />

        <ClassicSlider
          label={t.stretchY}
          value={(feature?.scaleY ?? 1) * 100}
          min={25}
          max={300}
          suffix="%"
          disabled={disabled}
          onChange={(v) => onChange({ scaleY: v / 100 })}
        />

        <div className="mobile-hidden-adjustment">
          <ClassicSlider
            label={t.positionX}
            value={dx}
            min={-350}
            max={350}
            disabled={disabled}
            onChange={(v) => onChange({ x: anchor.x + v })}
          />
        </div>

        <div className="mobile-hidden-adjustment">
          <ClassicSlider
            label={t.positionY}
            value={dy}
            min={-350}
            max={350}
            disabled={disabled}
            onChange={(v) => onChange({ y: anchor.y + v })}
          />
        </div>

        <ClassicSlider
          label={t.opacity}
          value={(feature?.opacity ?? 1) * 100}
          min={0}
          max={100}
          suffix="%"
          disabled={disabled}
          onChange={(v) => onChange({ opacity: v / 100 })}
        />

        <div className="delete-feature-actions">
          <button
            type="button"
            className="delete-feature-button"
            disabled={disabled}
            onClick={onDelete}
          >
            {t.deleteFeature}
          </button>
          <button
            type="button"
            className="delete-feature-button"
            disabled={!hasFeatures}
            onClick={onDeleteAll}
          >
            {t.deleteAllFeatures}
          </button>
        </div>
      </div>
    </aside>
  );
}
