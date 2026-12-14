"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import SooratMark from "./SooratMark";
import {
  CARD_SCALE,
  CARD_TEMPLATES,
  cardFilename,
  cardSize,
  drawIdCard,
  renderIdCard,
  type CardTemplateId,
} from "@/lib/idCard";
import { dictionary } from "@/lib/i18n";
import type { IdCardFields, Locale } from "@/lib/types";

type Props = {
  locale: Locale;
  open: boolean;
  /** The current composite, captured from the Konva stage. */
  portrait: HTMLCanvasElement | null;
  onClose: () => void;
};

const STORAGE_KEY = "soorat-id-card-v1";

const DEFAULT_FIELDS: IdCardFields = {
  name: "VERA SOLSTICE",
  nickname: "VEE",
  dob: "01.01.1995",
  number: "SW-4421-88",
  issued: "14.12.2026",
  expires: "14.12.2036",
  tagline: "Professional face in the crowd",
  address: "1188 SUNSET BLVD, LOS ANGELES, CA",
  description: "5'10\" · BROWN HAIR · HAZEL EYES",
  extra: "CLASS D · ORGAN DONOR",
};

export default function IdCardDialog({ locale, open, portrait, onClose }: Props) {
  const t = dictionary(locale);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [fields, setFields] = useState<IdCardFields>(DEFAULT_FIELDS);
  const [template, setTemplate] = useState<CardTemplateId>("soorat");
  const [hydrated, setHydrated] = useState(false);
  const [saved, setSaved] = useState(false);

  const labels = useMemo(
    () => ({
      name: t.cardName,
      nickname: t.cardNickname,
      dob: t.cardDob,
      number: t.cardNumber,
      issued: t.cardIssued,
      expires: t.cardExpires,
      tagline: t.cardTagline,
      address: t.cardAddress,
      description: t.cardDescription,
      extra: t.cardExtra,
      fictional: t.cardFictional,
      fictionalId: t.cardFictionalId,
      authority: t.cardAuthority,
      cardTitle: t.cardTitle,
    }),
    [t],
  );

  const size = cardSize(template);

  // Restore saved card details once we are on the client.
  useEffect(() => {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
      if (raw && typeof raw === "object") {
        if (raw.fields && typeof raw.fields === "object") {
          setFields({ ...DEFAULT_FIELDS, ...raw.fields });
          if (CARD_TEMPLATES.includes(raw.template)) setTemplate(raw.template);
        } else {
          // Legacy flat shape.
          setFields({ ...DEFAULT_FIELDS, ...raw });
        }
      }
    } catch {
      /* ignore */
    }
    setHydrated(true);
  }, []);

  // Debounced persistence of details + chosen template.
  useEffect(() => {
    if (!hydrated) return;
    const id = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ fields, template }));
      } catch {
        /* ignore */
      }
    }, 250);
    return () => clearTimeout(id);
  }, [fields, template, hydrated]);

  // Redraw the live preview whenever the card or its content changes.
  useEffect(() => {
    if (!open) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.scale(CARD_SCALE, CARD_SCALE);
    drawIdCard(ctx, { portrait, fields, labels, template });
  }, [fields, labels, open, portrait, template]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, open]);

  const update = useCallback((patch: Partial<IdCardFields>) => {
    setFields((prev) => ({ ...prev, ...patch }));
  }, []);

  const exportCard = useCallback(() => {
    // Render a fresh, full-resolution canvas so the file never depends on the
    // on-screen preview size and never contains editor chrome.
    const canvas = renderIdCard({ portrait, fields, labels, template });
    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.download = cardFilename(template);
      link.href = url;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
      setSaved(true);
      setTimeout(() => setSaved(false), 2200);
    }, "image/png");
  }, [fields, labels, portrait, template]);

  if (!open) return null;

  const templates: { id: CardTemplateId; label: string }[] = [
    { id: "soorat", label: t.templateSoorat },
    { id: "america-classic", label: t.templateClassic },
    { id: "america-minimal", label: t.templateMinimal },
    { id: "america-vintage", label: t.templateVintage },
  ];

  const rows: { key: keyof IdCardFields; label: string; placeholder: string; optional?: boolean }[] = [
    { key: "name", label: t.cardName, placeholder: t.cardNamePlaceholder },
    { key: "nickname", label: t.cardNickname, placeholder: t.cardNicknamePlaceholder },
    { key: "dob", label: t.cardDob, placeholder: t.cardDobPlaceholder },
    { key: "number", label: t.cardNumber, placeholder: t.cardNumberPlaceholder },
    { key: "issued", label: t.cardIssued, placeholder: t.cardIssuedPlaceholder },
    { key: "expires", label: t.cardExpires, placeholder: t.cardExpiresPlaceholder },
    { key: "address", label: t.cardAddress, placeholder: t.cardAddressPlaceholder, optional: true },
    { key: "description", label: t.cardDescription, placeholder: t.cardDescriptionPlaceholder, optional: true },
    { key: "extra", label: t.cardExtra, placeholder: t.cardExtraPlaceholder, optional: true },
    { key: "tagline", label: t.cardTagline, placeholder: t.cardTaglinePlaceholder, optional: true },
  ];

  return (
    <div
      className="help-dialog-backdrop"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <section
        className="help-dialog-window idcard-window"
        role="dialog"
        aria-modal="true"
        aria-labelledby="idcard-title"
      >
        <header className="help-dialog-titlebar">
          <span className="help-dialog-app-icon idcard-app-icon">
            <SooratMark eyeColor="#c7f11d" />
          </span>
          <b id="idcard-title">{t.idCardWindow}</b>
          <div className="help-window-controls" aria-hidden="true">
            <span>_</span>
            <span>□</span>
          </div>
          <button type="button" onClick={onClose} aria-label={t.cardClose}>
            ×
          </button>
        </header>

        <div className="idcard-body">
          <div className="idcard-preview-column">
            <div className="idcard-section-label">{t.idCardPreview}</div>
            <div
              className={`idcard-preview-frame${template === "soorat" ? " is-landscape" : " is-portrait"}`}
            >
              <canvas
                ref={canvasRef}
                className="idcard-canvas"
                width={size.w * CARD_SCALE}
                height={size.h * CARD_SCALE}
                role="img"
                aria-label={t.idCardWindow}
              />
            </div>
            <p className="idcard-hint">{t.idCardHint}</p>
          </div>

          <div className="idcard-form-column">
            <div className="idcard-section-label">{t.idCardTemplate}</div>
            <div className="idcard-templates" role="radiogroup" aria-label={t.idCardTemplate}>
              {templates.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="radio"
                  aria-checked={template === item.id}
                  className={`idcard-template${template === item.id ? " is-active" : ""}`}
                  onClick={() => setTemplate(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="idcard-section-label">{t.idCardDetails}</div>
            <div className="idcard-fields">
              {rows.map((row) => (
                <label key={row.key} className="idcard-field">
                  <span>
                    {row.label}
                    {row.optional ? <i className="idcard-optional"> ·</i> : null}
                  </span>
                  <input
                    type="text"
                    value={fields[row.key]}
                    placeholder={row.placeholder}
                    maxLength={64}
                    onChange={(e) => update({ [row.key]: e.target.value } as Partial<IdCardFields>)}
                  />
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="help-dialog-actions idcard-actions">
          <button type="button" onClick={exportCard}>
            {saved ? t.cardExport + " ✓" : t.cardExport}
          </button>
          <button type="button" onClick={onClose}>
            {t.cardClose}
          </button>
        </div>
      </section>
    </div>
  );
}
