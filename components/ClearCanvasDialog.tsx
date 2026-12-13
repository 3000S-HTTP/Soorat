"use client";

import { useEffect, useRef } from "react";
import { dictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

type Props = {
  locale: Locale;
  open: boolean;
  onCancel: () => void;
  onConfirm: () => void;
};

export default function ClearCanvasDialog({ locale, open, onCancel, onConfirm }: Props) {
  const t = dictionary(locale);
  // Focus lands on the safe action, exactly like the reference window.
  const cancelRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) return;
    cancelRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onCancel]);

  if (!open) return null;

  return (
    <div
      className="help-dialog-backdrop"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onCancel();
      }}
    >
      <section
        className="help-dialog-window editor-clear-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="clear-dialog-title"
        aria-describedby="clear-dialog-warning"
      >
        <header className="help-dialog-titlebar">
          <span className="help-dialog-app-icon">!</span>
          <b id="clear-dialog-title">{t.clearCanvasWindow}</b>
          <div className="help-window-controls" aria-hidden="true">
            <span>_</span>
            <span>□</span>
          </div>
          <button type="button" onClick={onCancel} aria-label={t.closeClearCanvas}>
            ×
          </button>
        </header>
        <div className="editor-clear-dialog-body">
          <span className="editor-clear-dialog-icon" aria-hidden="true">
            !
          </span>
          <p id="clear-dialog-warning">{t.clearCanvasWarning}</p>
        </div>
        <div className="help-dialog-actions">
          <button
            type="button"
            onClick={() => {
              onConfirm();
              onCancel();
            }}
          >
            {t.clearCanvasApprove}
          </button>
          <button ref={cancelRef} type="button" onClick={onCancel}>
            {t.clearCanvasCancel}
          </button>
        </div>
      </section>
    </div>
  );
}
