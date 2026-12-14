"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import AdjustmentPanel from "./AdjustmentPanel";
import CategoryLibrary from "./CategoryLibrary";
import ClearCanvasDialog from "./ClearCanvasDialog";
import FeaturePanel from "./FeaturePanel";
import IdCardDialog from "./IdCardDialog";
import SooratMark from "./SooratMark";
import type { CompositeCanvasHandle } from "./CompositeCanvas";
import {
  ACCESS_KEY,
  CANVAS_HEIGHT,
  CANVAS_WIDTH,
  LEGACY_ACCESS_KEY,
  LEGACY_LOCALE_KEY,
  LOCALE_KEY,
  assetsFor,
  visibleCategories,
  type CategoryKey,
} from "@/lib/catalog";
import { LOCALES, dictionary } from "@/lib/i18n";
import { useEditorState } from "@/lib/useEditorState";
import type { AccessLevel, Locale } from "@/lib/types";

// Konva touches `window` at import time, so the stage is client-only.
const CompositeCanvas = dynamic(() => import("./CompositeCanvas"), {
  ssr: false,
  loading: () => <div className="canvas-panel" />,
});

export default function Editor() {
  const [locale, setLocale] = useState<Locale>("en");
  const [access, setAccess] = useState<AccessLevel>("full");
  const [panel, setPanel] = useState<"library" | "adjustments">("library");
  const [clearOpen, setClearOpen] = useState(false);
  const [cardOpen, setCardOpen] = useState(false);
  const [portrait, setPortrait] = useState<HTMLCanvasElement | null>(null);
  const canvasApi = useRef<CompositeCanvasHandle | null>(null);

  useEffect(() => {
    try {
      const url = new URL(window.location.href);
      const lang =
        url.searchParams.get("lang") ??
        localStorage.getItem(LOCALE_KEY) ??
        localStorage.getItem(LEGACY_LOCALE_KEY);
      if (lang && LOCALES.some((l) => l.id === lang)) setLocale(lang as Locale);
      const storedAccess =
        localStorage.getItem(ACCESS_KEY) ?? localStorage.getItem(LEGACY_ACCESS_KEY);
      if (storedAccess === "demo" || storedAccess === "full") setAccess(storedAccess);
    } catch {
      /* ignore */
    }
  }, []);

  const changeLocale = useCallback((next: Locale) => {
    setLocale(next);
    try {
      localStorage.setItem(LOCALE_KEY, next);
    } catch {
      /* ignore */
    }
  }, []);

  const changeAccess = useCallback((next: AccessLevel) => {
    setAccess(next);
    try {
      localStorage.setItem(ACCESS_KEY, next);
    } catch {
      /* ignore */
    }
  }, []);

  const {
    state,
    selected,
    chooseCategory,
    chooseAsset,
    updateFeature,
    removeFeature,
    clearFeatures,
    selectFeature,
    setGridEnabled,
  } = useEditorState(access);

  const t = dictionary(locale);
  const hasFeatures = useMemo(() => Object.keys(state.features).length > 0, [state.features]);
  const selectedAssetId = state.features[state.selectedCategory]?.assetId;

  // Keep the selection valid for the current access level.
  useEffect(() => {
    if (!assetsFor(state.selectedCategory, access).length) {
      const first = visibleCategories(access)[0]?.key;
      if (first) chooseCategory(first);
    }
  }, [access, chooseCategory, state.selectedCategory]);

  const onApi = useCallback((api: CompositeCanvasHandle) => {
    canvasApi.current = api;
  }, []);

  const onDeleteSelected = useCallback(() => {
    if (state.selectedFeature) removeFeature(state.selectedFeature);
  }, [removeFeature, state.selectedFeature]);

  const onAdjust = useCallback(
    (patch: Parameters<typeof updateFeature>[1]) => {
      if (state.selectedFeature) updateFeature(state.selectedFeature, patch);
    },
    [state.selectedFeature, updateFeature],
  );

  const openIdCard = useCallback(() => {
    // Freeze the current composite as the card photograph.
    setPortrait(canvasApi.current?.capturePortrait() ?? null);
    setCardOpen(true);
  }, []);

  return (
    <main className="editor-page">
      <div className="editor-shell">
        <div className="editor-titlebar">
          <div className="editor-app-title">
            <span className="editor-app-icon">
              <SooratMark />
            </span>
            <b>SOORAT</b>
          </div>
          <div className="editor-title-actions">
            <div className="language-switch" role="group" aria-label="Language">
              {LOCALES.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  aria-pressed={locale === l.id}
                  onClick={() => changeLocale(l.id)}
                >
                  {l.label}
                </button>
              ))}
            </div>
            <div className="language-switch" role="group" aria-label="Access level">
              <button
                type="button"
                aria-pressed={access === "demo"}
                onClick={() => changeAccess(access === "demo" ? "full" : "demo")}
              >
                {access === "demo" ? "DEMO" : "FULL"}
              </button>
            </div>
            <div className="editor-window-controls">
              <span aria-hidden="true">_</span>
              <span aria-hidden="true">□</span>
              <a className="editor-exit" href="/" aria-label={t.exit} title={t.exit}>
                <span aria-hidden="true">×</span>
              </a>
            </div>
          </div>
        </div>

        <nav className="editor-menubar" aria-label="Editor menu">
          <button type="button">{t.file}</button>
          <button type="button">{t.edit}</button>
          <button type="button">{t.view}</button>
          <button type="button">{t.help}</button>
        </nav>

        <div className="editor-toolbar">
          <button type="button" onClick={() => canvasApi.current?.exportPng()}>
            <span className="floppy-icon" aria-hidden="true">
              <i />
            </span>
            <b>{t.save}</b>
          </button>
          <button
            type="button"
            className="idcard-button"
            onClick={openIdCard}
            aria-label={t.idCard}
            title={t.idCard}
          >
            <span className="idcard-button-icon" aria-hidden="true">
              <SooratMark eyeColor="silver" />
            </span>
            <b>{t.idCard}</b>
          </button>
          <button
            type="button"
            className="mobile-delete-feature"
            disabled={!state.selectedFeature}
            onClick={onDeleteSelected}
          >
            {t.deleteFeature}
          </button>
          <button
            type="button"
            className="clear-canvas-button"
            disabled={!hasFeatures}
            onClick={() => setClearOpen(true)}
            aria-label={t.clearCanvasTitle}
            title={t.clearCanvasTitle}
          >
            {t.clearCanvasShort}
          </button>
        </div>

        <div className={`editor-main is-${panel}-panel`}>
          <div className="mobile-panel-tabs" role="tablist" aria-label={t.featureLibrary}>
            <button
              type="button"
              role="tab"
              aria-selected={panel === "library"}
              className={panel === "library" ? "is-active" : ""}
              onClick={() => setPanel("library")}
            >
              {t.library}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={panel === "adjustments"}
              className={panel === "adjustments" ? "is-active" : ""}
              onClick={() => setPanel("adjustments")}
            >
              {t.featureSettings}
            </button>
          </div>

          <CategoryLibrary
            locale={locale}
            access={access}
            active={state.selectedCategory}
            onSelect={chooseCategory}
          />

          <FeaturePanel
            locale={locale}
            access={access}
            category={state.selectedCategory}
            selectedAssetId={selectedAssetId}
            gridEnabled={state.gridEnabled}
            onCategoryChange={chooseCategory}
            onAssetSelect={chooseAsset}
            onGridChange={setGridEnabled}
          />

          <CompositeCanvas
            features={state.features}
            activeCategory={state.selectedCategory}
            selected={state.selectedFeature}
            gridEnabled={state.gridEnabled}
            onSelect={selectFeature}
            onMove={(key: CategoryKey, x: number, y: number) => updateFeature(key, { x, y })}
            onScale={(key: CategoryKey, scale: number) => updateFeature(key, { scale })}
            onApi={onApi}
          />

          <AdjustmentPanel
            locale={locale}
            feature={selected}
            hasFeatures={hasFeatures}
            onChange={onAdjust}
            onDelete={onDeleteSelected}
            onDeleteAll={() => setClearOpen(true)}
          />
        </div>

        <div className="editor-statusbar">
          <span>{t.ready}</span>
          <span>
            {t.zoom}: 100%
          </span>
          <span>
            {t.grid}: {state.gridEnabled ? t.on : t.off}
          </span>
          <span>
            {t.canvas}: {CANVAS_WIDTH}x{CANVAS_HEIGHT}
          </span>
        </div>

        <ClearCanvasDialog
          locale={locale}
          open={clearOpen}
          onCancel={() => setClearOpen(false)}
          onConfirm={clearFeatures}
        />

        <IdCardDialog
          locale={locale}
          open={cardOpen}
          portrait={portrait}
          onClose={() => setCardOpen(false)}
        />
      </div>
    </main>
  );
}
