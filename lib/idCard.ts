import type { IdCardFields } from "./types";

/** Card templates: the SOORAT novelty card plus three AMERICAN ID presets. */
export type CardTemplateId =
  | "soorat"
  | "america-classic"
  | "america-minimal"
  | "america-vintage";

export const CARD_TEMPLATES: readonly CardTemplateId[] = [
  "soorat",
  "america-classic",
  "america-minimal",
  "america-vintage",
];

/** Logical card sizes and the render multiplier. */
export const CARD_SIZES: Record<CardTemplateId, { w: number; h: number }> = {
  soorat: { w: 1000, h: 630 },
  "america-classic": { w: 640, h: 1016 },
  "america-minimal": { w: 640, h: 1016 },
  "america-vintage": { w: 640, h: 1016 },
};

export const CARD_SCALE = 2;

/** Default (SOORAT) card dimensions, kept for older call sites. */
export const CARD_WIDTH = CARD_SIZES.soorat.w;
export const CARD_HEIGHT = CARD_SIZES.soorat.h;

export function cardSize(template: CardTemplateId) {
  return CARD_SIZES[template] ?? CARD_SIZES.soorat;
}

export function cardFilename(template: CardTemplateId) {
  return template === "soorat" ? "soorat-id-card.png" : `american-id-${template.replace("america-", "")}.png`;
}

export type CardLabels = {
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
  fictional: string;
  fictionalId: string;
  authority: string;
  cardTitle: string;
};

export type CardInput = {
  portrait: HTMLCanvasElement | null;
  fields: IdCardFields;
  labels: CardLabels;
  template: CardTemplateId;
};

const FONT_DISPLAY = '"Bahnschrift", "Segoe UI Semibold", "Segoe UI", Arial, sans-serif';
const FONT_BODY = '"Segoe UI", "MS Sans Serif", Tahoma, sans-serif';
const FONT_MONO = '"Consolas", "Lucida Console", "Courier New", monospace';
const FONT_SERIF = '"Georgia", "Book Antiqua", "Times New Roman", serif';

const CREAM = "#f4efe2";
const GOLD = "#d8b45c";
const TEAL_DEEP = "#08191f";

type TextOpts = {
  font: string;
  fill: string;
  letterSpacing?: number;
  align?: CanvasTextAlign;
  baseline?: CanvasTextBaseline;
  maxWidth?: number;
  minSize?: number;
};

function setFont(ctx: CanvasRenderingContext2D, font: string) {
  ctx.font = font;
}

function text(ctx: CanvasRenderingContext2D, value: string, x: number, y: number, opts: TextOpts) {
  const {
    font,
    fill,
    letterSpacing = 0,
    align = "left",
    baseline = "alphabetic",
    maxWidth,
    minSize = 8,
  } = opts;
  setFont(ctx, font);
  if (letterSpacing && "letterSpacing" in ctx) {
    (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = `${letterSpacing}px`;
  }
  ctx.fillStyle = fill;
  ctx.textAlign = align;
  ctx.textBaseline = baseline;

  let draw = value || "";
  if (maxWidth) {
    // Shrink the font size, then ellipsise, so nothing ever overflows the card.
    const sizeMatch = font.match(/(\d+(?:\.\d+)?)px/);
    const baseSize = sizeMatch ? Number(sizeMatch[1]) : 16;
    let size = baseSize;
    while (size > minSize && ctx.measureText(draw).width > maxWidth) {
      size -= 1;
      setFont(ctx, font.replace(/(\d+(?:\.\d+)?)px/, `${size}px`));
    }
    if (ctx.measureText(draw).width > maxWidth) {
      while (draw.length > 1 && ctx.measureText(`${draw}…`).width > maxWidth) {
        draw = draw.slice(0, -1);
      }
      draw = `${draw}…`;
    }
  }

  ctx.fillText(draw, x, y);
  if (letterSpacing && "letterSpacing" in ctx) {
    (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = "0px";
  }
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

/** Deterministic PRNG so the preview and the export are byte-identical. */
function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Banknote-style guilloche: nested, slightly modulated rings. */
function guilloche(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  colour: string,
  alpha: number,
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = colour;
  ctx.lineWidth = 0.8;
  const rings = Math.round(radius / 4);
  for (let i = 1; i <= rings; i += 1) {
    const base = (radius * i) / rings;
    ctx.beginPath();
    for (let a = 0; a <= Math.PI * 2 + 0.02; a += 0.05) {
      const r = base + Math.sin(a * 9 + i * 0.5) * 2.2 + Math.cos(a * 4) * 1.2;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r * 0.92;
      if (a === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.restore();
}

/** The pixel bust mark, drawn with canvas rects. */
export function drawSooratMark(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  colour: string,
  eyeColour: string,
) {
  const u = size / 16;
  const rect = (px: number, py: number, pw: number, ph: number, fill: string) => {
    ctx.fillStyle = fill;
    ctx.fillRect(Math.round(x + px * u), Math.round(y + py * u), Math.ceil(pw * u), Math.ceil(ph * u));
  };
  rect(5, 2, 6, 1, colour);
  rect(4, 3, 8, 5, colour);
  rect(7, 8, 2, 2, colour);
  rect(3, 10, 10, 1, colour);
  rect(2, 11, 12, 4, colour);
  rect(6, 5, 1, 1, eyeColour);
  rect(9, 5, 1, 1, eyeColour);
}

function drawPhoto(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  portrait: HTMLCanvasElement | null,
) {
  ctx.save();
  roundRect(ctx, x, y, w, h, 10);
  ctx.clip();

  ctx.fillStyle = "#f1f1ee";
  ctx.fillRect(x, y, w, h);

  if (portrait && portrait.width > 0) {
    ctx.drawImage(portrait, x, y, w, h);
  } else {
    ctx.fillStyle = "#0d262d";
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = "rgba(244,239,226,0.35)";
    ctx.lineWidth = 2;
    for (let i = -h; i < w; i += 22) {
      ctx.beginPath();
      ctx.moveTo(x + i, y + h);
      ctx.lineTo(x + i + h, y);
      ctx.stroke();
    }
  }

  // Print-like inner vignette.
  const vg = ctx.createLinearGradient(x, y, x, y + h);
  vg.addColorStop(0, "rgba(0,0,0,0.16)");
  vg.addColorStop(0.18, "rgba(0,0,0,0)");
  vg.addColorStop(0.82, "rgba(0,0,0,0)");
  vg.addColorStop(1, "rgba(0,0,0,0.28)");
  ctx.fillStyle = vg;
  ctx.fillRect(x, y, w, h);
  ctx.restore();

  // Frame.
  roundRect(ctx, x, y, w, h, 10);
  ctx.strokeStyle = CREAM;
  ctx.lineWidth = 3;
  ctx.stroke();
  roundRect(ctx, x - 4, y - 4, w + 8, h + 8, 13);
  ctx.strokeStyle = "rgba(216,180,92,0.55)";
  ctx.lineWidth = 1.2;
  ctx.stroke();
}

function drawBarcode(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  seed: string,
) {
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const rnd = mulberry32(hash >>> 0);
  ctx.save();
  ctx.fillStyle = "rgba(244,239,226,0.85)";
  let cursor = x;
  while (cursor < x + w - 2) {
    const bar = 1 + Math.floor(rnd() * 3);
    const gap = 1 + Math.floor(rnd() * 3);
    ctx.fillRect(cursor, y, bar, h);
    cursor += bar + gap;
  }
  ctx.restore();
}

/** Render the whole card into `ctx`, in logical 1000x630 space. */
function drawSooratCard(ctx: CanvasRenderingContext2D, input: CardInput) {
  const { portrait, fields, labels } = input;
  const W = CARD_SIZES.soorat.w;
  const H = CARD_SIZES.soorat.h;
  const PAD = 44;

  ctx.save();
  roundRect(ctx, 0, 0, W, H, 22);
  ctx.save();
  ctx.clip();

  // Base plate.
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#123540");
  bg.addColorStop(0.5, "#0c2830");
  bg.addColorStop(1, TEAL_DEEP);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Decorative engraving.
  guilloche(ctx, W - 40, 30, 210, GOLD, 0.1);
  guilloche(ctx, 60, H - 10, 260, GOLD, 0.05);

  // Fine dot texture.
  ctx.fillStyle = "rgba(244,239,226,0.045)";
  for (let y = 8; y < H; y += 14) {
    for (let x = 8; x < W; x += 14) ctx.fillRect(x, y, 1, 1);
  }

  // Grain.
  const rnd = mulberry32(20261214);
  ctx.fillStyle = "rgba(255,255,255,0.05)";
  for (let i = 0; i < 1400; i += 1) {
    ctx.fillRect(rnd() * W, rnd() * H, 1, 1);
  }

  // Coloured spine on the left edge.
  const spine = ctx.createLinearGradient(0, 0, 0, H);
  spine.addColorStop(0, GOLD);
  spine.addColorStop(0.5, "#c98a3c");
  spine.addColorStop(1, "#a9552f");
  ctx.fillStyle = spine;
  ctx.fillRect(0, 0, 10, H);

  // Header.
  drawSooratMark(ctx, PAD, 32, 34, CREAM, "#0f2f38");
  text(ctx, "SOORAT", PAD + 48, 60, {
    font: `700 30px ${FONT_DISPLAY}`,
    fill: CREAM,
    letterSpacing: 8,
  });
  text(ctx, labels.fictional.toUpperCase(), W - PAD, 42, {
    font: `600 13px ${FONT_BODY}`,
    fill: GOLD,
    letterSpacing: 3,
    align: "right",
  });
  text(ctx, fields.number || "\u2014", W - PAD, 70, {
    font: `600 16px ${FONT_MONO}`,
    fill: "rgba(244,239,226,0.82)",
    letterSpacing: 2,
    align: "right",
    maxWidth: 300,
  });
  ctx.strokeStyle = "rgba(216,180,92,0.32)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(PAD, 96);
  ctx.lineTo(W - PAD, 96);
  ctx.stroke();

  // Portrait.
  const photoX = PAD;
  const photoY = 126;
  const photoW = 300;
  const photoH = 400;
  drawPhoto(ctx, photoX, photoY, photoW, photoH, portrait);

  // Nickname plate under the photograph.
  text(ctx, labels.nickname.toUpperCase(), photoX, photoY + photoH + 34, {
    font: `600 12px ${FONT_BODY}`,
    fill: GOLD,
    letterSpacing: 2.5,
  });
  text(ctx, fields.nickname || "\u2014", photoX, photoY + photoH + 64, {
    font: `700 26px ${FONT_DISPLAY}`,
    fill: CREAM,
    maxWidth: photoW,
    minSize: 14,
  });

  // Right-hand data column.
  const colX = photoX + photoW + 44;
  const colW = W - PAD - colX;

  text(ctx, labels.name.toUpperCase(), colX, 168, {
    font: `600 12px ${FONT_BODY}`,
    fill: GOLD,
    letterSpacing: 2.5,
  });
  text(ctx, fields.name || "\u2014", colX, 206, {
    font: `700 40px ${FONT_DISPLAY}`,
    fill: CREAM,
    maxWidth: colW,
    minSize: 18,
  });
  ctx.strokeStyle = "rgba(244,239,226,0.22)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(colX, 224);
  ctx.lineTo(W - PAD, 224);
  ctx.stroke();

  const halfW = (colW - 28) / 2;
  text(ctx, labels.dob.toUpperCase(), colX, 276, {
    font: `600 12px ${FONT_BODY}`,
    fill: GOLD,
    letterSpacing: 2.5,
  });
  text(ctx, fields.dob || "\u2014", colX, 306, {
    font: `600 22px ${FONT_MONO}`,
    fill: CREAM,
    maxWidth: halfW,
    minSize: 12,
  });
  text(ctx, labels.issued.toUpperCase(), colX + halfW + 28, 276, {
    font: `600 12px ${FONT_BODY}`,
    fill: GOLD,
    letterSpacing: 2.5,
  });
  text(ctx, fields.issued || "\u2014", colX + halfW + 28, 306, {
    font: `600 22px ${FONT_MONO}`,
    fill: CREAM,
    maxWidth: halfW,
    minSize: 12,
  });

  text(ctx, labels.number.toUpperCase(), colX, 366, {
    font: `600 12px ${FONT_BODY}`,
    fill: GOLD,
    letterSpacing: 2.5,
  });
  text(ctx, fields.number || "\u2014", colX, 398, {
    font: `700 26px ${FONT_MONO}`,
    fill: CREAM,
    letterSpacing: 3,
    maxWidth: colW,
    minSize: 14,
  });

  // Tagline plate.
  roundRect(ctx, colX, 430, colW, 74, 8);
  ctx.fillStyle = "rgba(244,239,226,0.07)";
  ctx.fill();
  ctx.strokeStyle = "rgba(216,180,92,0.35)";
  ctx.lineWidth = 1;
  ctx.stroke();
  text(ctx, labels.tagline.toUpperCase(), colX + 16, 456, {
    font: `600 10px ${FONT_BODY}`,
    fill: GOLD,
    letterSpacing: 2,
  });
  text(ctx, fields.tagline || "\u2014", colX + 16, 484, {
    font: `italic 600 19px ${FONT_BODY}`,
    fill: "rgba(244,239,226,0.92)",
    maxWidth: colW - 32,
    minSize: 12,
  });

  // Footer: barcode + micro-print + seal.
  drawBarcode(ctx, photoX, 560, photoW, 34, fields.number || "soorat");
  text(
    ctx,
    "SOORAT PORTRAIT STUDIO · THIS CARD IS A FICTIONAL NOVELTY ITEM, NOT A GOVERNMENT-ISSUED DOCUMENT.",
    photoX,
    620,
    {
      font: `500 9px ${FONT_BODY}`,
      fill: "rgba(244,239,226,0.5)",
      letterSpacing: 0.6,
      maxWidth: 700,
      minSize: 7,
    },
  );

  // Wax seal.
  const sealX = W - PAD - 34;
  const sealY = 520;
  const sealR = 38;
  const seal = ctx.createRadialGradient(sealX - 10, sealY - 12, 4, sealX, sealY, sealR);
  seal.addColorStop(0, "#e8cd86");
  seal.addColorStop(1, "#a9631f");
  ctx.beginPath();
  ctx.arc(sealX, sealY, sealR, 0, Math.PI * 2);
  ctx.fillStyle = seal;
  ctx.fill();
  ctx.strokeStyle = "rgba(8,25,31,0.5)";
  ctx.lineWidth = 2;
  ctx.stroke();
  text(ctx, "SW", sealX, sealY + 1, {
    font: `700 22px ${FONT_DISPLAY}`,
    fill: "#3a1f08",
    align: "center",
    baseline: "middle",
    letterSpacing: 2,
  });
  text(ctx, "EST. 2026", sealX, sealY + 20, {
    font: `600 7px ${FONT_BODY}`,
    fill: "rgba(58,31,8,0.8)",
    align: "center",
    baseline: "middle",
    letterSpacing: 1,
  });

  // Inner keyline.
  roundRect(ctx, 14, 14, W - 28, H - 28, 16);
  ctx.strokeStyle = "rgba(216,180,92,0.35)";
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ctx.restore();
  ctx.restore();
}

// ---------------------------------------------------------------------------
// AMERICAN ID — three presets, one shared grid
// ---------------------------------------------------------------------------

type AmericanPreset = "america-classic" | "america-minimal" | "america-vintage";

type Palette = {
  paper: string;
  paperTo: string;
  ink: string;
  sub: string;
  accent: string;
  band: string;
  bandText: string;
  rule: string;
  label: string;
  star: string;
  frame: string;
  noticeFill: string;
  noticeInk: string;
};

const PRESETS: Record<AmericanPreset, Palette> = {
  "america-classic": {
    paper: "#fcfbf7",
    paperTo: "#f1eee6",
    ink: "#12233d",
    sub: "#4d5d78",
    accent: "#b0202a",
    band: "#12233d",
    bandText: "#ffffff",
    rule: "#c6ccd8",
    label: "#a01c26",
    star: "#123063",
    frame: "#12233d",
    noticeFill: "#f3e7e8",
    noticeInk: "#8f1a22",
  },
  "america-minimal": {
    paper: "#ffffff",
    paperTo: "#fafafa",
    ink: "#141414",
    sub: "#9aa0a6",
    accent: "#c0392b",
    band: "#ffffff",
    bandText: "#141414",
    rule: "#e6e6e6",
    label: "#a8adb3",
    star: "#d8d8d8",
    frame: "#dcdcdc",
    noticeFill: "#faf2f2",
    noticeInk: "#b03a2e",
  },
  "america-vintage": {
    paper: "#f2e8d0",
    paperTo: "#e3d5b4",
    ink: "#1d2b45",
    sub: "#6b6349",
    accent: "#7a2230",
    band: "#5f1c27",
    bandText: "#f4ecd8",
    rule: "#a2916a",
    label: "#7a2230",
    star: "#7a2230",
    frame: "#4a3f2c",
    noticeFill: "#e6d8b7",
    noticeInk: "#7a2230",
  },
};

/** Five-pointed star (the only "emblem" the card ever draws). */
function star(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  colour: string,
  points = 5,
  rotate = -Math.PI / 2,
) {
  const inner = r * 0.42;
  ctx.beginPath();
  for (let i = 0; i < points * 2; i += 1) {
    const rad = i % 2 === 0 ? r : inner;
    const a = (Math.PI / points) * i + rotate;
    const x = cx + Math.cos(a) * rad;
    const y = cy + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fillStyle = colour;
  ctx.fill();
}

/** Word-wrap a value into at most `maxLines`, ellipsising any overflow. */
function wrapLines(
  ctx: CanvasRenderingContext2D,
  value: string,
  maxWidth: number,
  maxLines: number,
): string[] {
  const words = String(value ?? "").trim().split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let cur = "";
  let i = 0;
  for (; i < words.length; i += 1) {
    const test = cur ? `${cur} ${words[i]}` : words[i];
    if (ctx.measureText(test).width <= maxWidth || !cur) {
      cur = test;
    } else {
      lines.push(cur);
      cur = words[i];
      if (lines.length === maxLines) break;
    }
  }
  if (lines.length < maxLines) {
    if (cur) lines.push(cur);
  } else {
    const rest = cur || words.slice(i).join(" ");
    if (rest) {
      let last = lines[maxLines - 1];
      while (last.length > 1 && ctx.measureText(`${last}…`).width > maxWidth) {
        last = last.slice(0, -1);
      }
      lines[maxLines - 1] = `${last}…`;
    }
  }
  return lines;
}

/** Draw a wrapped block; returns the y just below the last line. */
function block(
  ctx: CanvasRenderingContext2D,
  value: string,
  x: number,
  y: number,
  maxWidth: number,
  maxLines: number,
  opts: TextOpts & { lineHeight: number },
) {
  ctx.font = opts.font;
  const lines = wrapLines(ctx, value, maxWidth, maxLines);
  const { lineHeight, ...rest } = opts;
  for (let i = 0; i < lines.length; i += 1) {
    text(ctx, lines[i], x, y + i * lineHeight, { ...rest, maxWidth });
  }
  return y + lines.length * lineHeight;
}

/** Small caps field label. */
function fieldLabel(
  ctx: CanvasRenderingContext2D,
  value: string,
  x: number,
  y: number,
  colour: string,
  font: string = FONT_BODY,
  align: CanvasTextAlign = "left",
  letterSpacing = 2.6,
) {
  text(ctx, value.toUpperCase(), x, y, {
    font: `700 10.5px ${font}`,
    fill: colour,
    letterSpacing,
    align,
    maxWidth: 300,
    minSize: 8,
  });
}

/** Photo area: cover-fit the current composition inside `w`x`h`. */
function drawPortrait(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  portrait: HTMLCanvasElement | null,
) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.fillStyle = "#eceae4";
  ctx.fillRect(x, y, w, h);
  if (portrait && portrait.width > 0) {
    // Crop to the head and shoulders rather than the whole 3:4 frame.
    const sw = portrait.width * 0.64;
    const sh = portrait.height * 0.64;
    const sx = portrait.width * 0.18;
    const sy = portrait.height * 0.1;
    const s = Math.max(w / sw, h / sh);
    const dw = sw * s;
    const dh = sh * s;
    ctx.drawImage(portrait, sx, sy, sw, sh, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
  } else {
    ctx.fillStyle = "#d7d4cc";
    ctx.fillRect(x, y, w, h);
    text(ctx, "NO PORTRAIT", x + w / 2, y + h / 2, {
      font: `700 12px ${FONT_BODY}`,
      fill: "#8b877d",
      align: "center",
      baseline: "middle",
      letterSpacing: 3,
    });
  }
  ctx.restore();
}

/** The aged-paper wash used by the vintage preset. */
function vintagePaper(ctx: CanvasRenderingContext2D, W: number, H: number) {
  const g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, "#f5ecd6");
  g.addColorStop(0.55, "#efe3c4");
  g.addColorStop(1, "#e2d2ac");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  const rnd = mulberry32(19840704);
  for (let i = 0; i < 2600; i += 1) {
    const x = rnd() * W;
    const y = rnd() * H;
    ctx.fillStyle = rnd() > 0.5 ? "rgba(120,96,52,0.10)" : "rgba(255,252,240,0.28)";
    ctx.fillRect(x, y, 1, 1);
  }
  // Faint plate lines, like old security paper (decorative, not a seal).
  ctx.strokeStyle = "rgba(122,34,48,0.06)";
  ctx.lineWidth = 1;
  for (let x = -H; x < W; x += 17) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + H, H);
    ctx.stroke();
  }
}

/** Render an AMERICAN ID preset into `ctx` in logical 640x1016 space. */
function drawAmericanCard(ctx: CanvasRenderingContext2D, input: CardInput, preset: AmericanPreset) {
  const { portrait, fields, labels } = input;
  const P = PRESETS[preset];
  const W = CARD_SIZES[preset].w;
  const H = CARD_SIZES[preset].h;
  const M = 28;
  const HEAD = 104;
  const inner = { x: M, y: M, w: W - M * 2, h: H - M * 2 };
  const FD = preset === "america-vintage" ? FONT_SERIF : FONT_DISPLAY;
  const FB = preset === "america-vintage" ? FONT_SERIF : FONT_BODY;

  ctx.save();
  roundRect(ctx, 0, 0, W, H, 16);
  ctx.save();
  ctx.clip();

  if (preset === "america-vintage") {
    vintagePaper(ctx, W, H);
    // Faint engraved rosette behind the data (decorative, not a seal).
    guilloche(ctx, W * 0.72, H * 0.44, 210, "#7a2230", 0.05);
  } else {
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, P.paper);
    g.addColorStop(1, P.paperTo);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  }

  // ---- header ------------------------------------------------------------
  if (preset === "america-minimal") {
    text(ctx, labels.cardTitle, W / 2, 60, {
      font: `700 27px ${FD}`,
      fill: P.ink,
      align: "center",
      letterSpacing: 6,
      maxWidth: W - 120,
      minSize: 16,
    });
    text(ctx, labels.authority, W / 2, 82, {
      font: `600 9.5px ${FB}`,
      fill: P.sub,
      align: "center",
      letterSpacing: 4,
      maxWidth: W - 120,
      minSize: 7,
    });
    ctx.strokeStyle = P.ink;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(M, 96);
    ctx.lineTo(W - M, 96);
    ctx.stroke();
    ctx.strokeStyle = P.rule;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(M, 100);
    ctx.lineTo(W - M, 100);
    ctx.stroke();
  } else {
    ctx.fillStyle = P.band;
    ctx.fillRect(0, 0, W, HEAD);
    // corner ticks
    ctx.strokeStyle = "rgba(255,255,255,0.28)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(M, 22);
    ctx.lineTo(M, HEAD - 22);
    ctx.moveTo(W - M, 22);
    ctx.lineTo(W - M, HEAD - 22);
    ctx.stroke();
    star(ctx, M + 30, 44, 19, P.bandText);
    text(ctx, labels.cardTitle, M + 62, 50, {
      font: `700 27px ${FD}`,
      fill: P.bandText,
      letterSpacing: 3.4,
      maxWidth: W - 200,
      minSize: 16,
    });
    text(ctx, labels.authority, M + 63, 74, {
      font: `600 10px ${FB}`,
      fill: "rgba(255,255,255,0.82)",
      letterSpacing: 3,
      maxWidth: W - 210,
      minSize: 7,
    });
    // tricolour micro-bar
    ctx.fillStyle = "#b0202a";
    ctx.fillRect(W - M - 40, 30, 8, 44);
    ctx.fillStyle = "rgba(255,255,255,0.92)";
    ctx.fillRect(W - M - 30, 30, 6, 44);
    ctx.fillStyle = "#2b4a86";
    ctx.fillRect(W - M - 22, 30, 8, 44);
    // accent rule under the band
    ctx.fillStyle = P.accent;
    ctx.fillRect(0, HEAD, W, preset === "america-vintage" ? 2 : 4);
  }

  // ---- photo + identity column -------------------------------------------
  const photoX = M + 6;
  const photoY = 124;
  const photoW = 246;
  const photoH = 328;

  ctx.save();
  ctx.shadowColor = "rgba(20,30,50,0.16)";
  ctx.shadowBlur = 8;
  ctx.shadowOffsetY = 3;
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(photoX, photoY, photoW, photoH);
  ctx.restore();

  drawPortrait(ctx, photoX, photoY, photoW, photoH, portrait);

  ctx.strokeStyle = P.frame;
  ctx.lineWidth = 2;
  ctx.strokeRect(photoX - 1, photoY - 1, photoW + 2, photoH + 2);
  ctx.strokeStyle = P.rule;
  ctx.lineWidth = 1;
  ctx.strokeRect(photoX + 6, photoY + 6, photoW - 12, photoH - 12);

  const colX = photoX + photoW + 20;
  const colW = W - M - 6 - colX;

  fieldLabel(ctx, labels.name, colX, 142, P.label, FONT_BODY);
  block(ctx, fields.name, colX, 176, colW, 2, {
    font: `700 26px ${FD}`,
    fill: P.ink,
    lineHeight: 29,
    minSize: 15,
  });

  ctx.strokeStyle = P.rule;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(colX, 232);
  ctx.lineTo(W - M - 6, 232);
  ctx.stroke();

  fieldLabel(ctx, labels.dob, colX, 256, P.sub, FONT_BODY);
  text(ctx, fields.dob || "—", colX, 280, {
    font: `600 17px ${FONT_MONO}`,
    fill: P.ink,
    maxWidth: colW,
    minSize: 11,
  });

  fieldLabel(ctx, labels.number, colX, 320, P.sub, FONT_BODY);
  text(ctx, fields.number || "—", colX, 346, {
    font: `700 19px ${FONT_MONO}`,
    fill: P.accent,
    letterSpacing: 1.6,
    maxWidth: colW,
    minSize: 11,
  });

  fieldLabel(ctx, labels.nickname, colX, 386, P.sub, FONT_BODY);
  text(ctx, fields.nickname || "—", colX, 410, {
    font: `600 17px ${FD}`,
    fill: P.ink,
    maxWidth: colW,
    minSize: 11,
  });

  // ---- description under the photo ---------------------------------------
  fieldLabel(ctx, labels.description, photoX, 484, P.label, FB);
  block(ctx, fields.description, photoX, 508, photoW + 10, 2, {
    font: `italic 600 14px ${FB}`,
    fill: P.sub,
    lineHeight: 18,
    minSize: 10,
  });

  // ---- address -----------------------------------------------------------
  const fullW = W - M * 2;
  fieldLabel(ctx, labels.address, M, 560, P.label, FB);
  block(ctx, fields.address, M, 584, fullW, 2, {
    font: `600 14px ${FB}`,
    fill: P.ink,
    lineHeight: 18,
    minSize: 10,
  });

  ctx.strokeStyle = P.rule;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(M, 626);
  ctx.lineTo(W - M, 626);
  ctx.stroke();

  // ---- dates -------------------------------------------------------------
  const cellW = fullW / 2;
  const dateRow = (i: number, label: string, value: string) => {
    const x = M + cellW * i;
    fieldLabel(ctx, label, x, 650, P.sub, FB);
    text(ctx, value || "—", x, 678, {
      font: `700 18px ${FONT_MONO}`,
      fill: P.ink,
      maxWidth: cellW - 16,
      minSize: 11,
    });
  };
  dateRow(0, labels.issued, fields.issued);
  dateRow(1, labels.expires, fields.expires);
  ctx.strokeStyle = P.rule;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(M + cellW, 640);
  ctx.lineTo(M + cellW, 688);
  ctx.stroke();

  ctx.strokeStyle = P.rule;
  ctx.beginPath();
  ctx.moveTo(M, 704);
  ctx.lineTo(W - M, 704);
  ctx.stroke();

  // ---- additional info ---------------------------------------------------
  fieldLabel(ctx, labels.extra, M, 726, P.label, FB);
  block(ctx, fields.extra, M, 750, fullW, 2, {
    font: `600 14px ${FB}`,
    fill: P.ink,
    lineHeight: 18,
    minSize: 10,
  });

  // ---- fictional notice --------------------------------------------------
  const noticeY = 800;
  const noticeH = 52;
  roundRect(ctx, M, noticeY, fullW, noticeH, 6);
  ctx.fillStyle = P.noticeFill;
  ctx.fill();
  ctx.strokeStyle = P.noticeInk;
  ctx.lineWidth = 1.4;
  ctx.stroke();
  star(ctx, M + 22, noticeY + noticeH / 2, 7, P.noticeInk);
  star(ctx, W - M - 22, noticeY + noticeH / 2, 7, P.noticeInk);
  text(ctx, labels.fictionalId, W / 2, noticeY + noticeH / 2 + 1, {
    font: `700 13px ${FB}`,
    fill: P.noticeInk,
    align: "center",
    baseline: "middle",
    letterSpacing: 2.2,
    maxWidth: fullW - 70,
    minSize: 9,
  });

  // ---- footer ------------------------------------------------------------
  ctx.strokeStyle = P.rule;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(M, 884);
  ctx.lineTo(W - M, 884);
  ctx.stroke();

  const stars = 9;
  for (let i = 0; i < stars; i += 1) {
    star(ctx, W / 2 - ((stars - 1) * 20) / 2 + i * 20, 908, 4.4, P.star);
  }
  text(ctx, labels.fictional.toUpperCase(), W / 2, 938, {
    font: `700 10px ${FB}`,
    fill: P.sub,
    align: "center",
    letterSpacing: 3,
    maxWidth: fullW,
    minSize: 7,
  });
  text(ctx, "SOORAT PORTRAIT STUDIO — NOT A GOVERNMENT-ISSUED DOCUMENT", W / 2, 960, {
    font: `500 8.5px ${FB}`,
    fill: P.sub,
    align: "center",
    letterSpacing: 1.4,
    maxWidth: fullW,
    minSize: 6,
  });

  // ---- frame -------------------------------------------------------------
  if (preset === "america-minimal") {
    ctx.strokeStyle = P.rule;
    ctx.lineWidth = 1.2;
    roundRect(ctx, inner.x, inner.y, inner.w, inner.h, 10);
    ctx.stroke();
  } else if (preset === "america-vintage") {
    ctx.strokeStyle = P.frame;
    ctx.lineWidth = 2.2;
    roundRect(ctx, inner.x, inner.y, inner.w, inner.h, 10);
    ctx.stroke();
    ctx.lineWidth = 0.8;
    roundRect(ctx, inner.x + 6, inner.y + 6, inner.w - 12, inner.h - 12, 7);
    ctx.stroke();
    // ornament corners
    const c = 30;
    ctx.lineWidth = 1.6;
    const corners: [number, number, number, number][] = [
      [inner.x + 14, inner.y + 14, 1, 1],
      [inner.x + inner.w - 14, inner.y + 14, -1, 1],
      [inner.x + 14, inner.y + inner.h - 14, 1, -1],
      [inner.x + inner.w - 14, inner.y + inner.h - 14, -1, -1],
    ];
    for (const [cx, cy, sx, sy] of corners) {
      ctx.beginPath();
      ctx.moveTo(cx, cy + sy * c);
      ctx.lineTo(cx, cy);
      ctx.lineTo(cx + sx * c, cy);
      ctx.stroke();
    }
  } else {
    ctx.strokeStyle = P.frame;
    ctx.lineWidth = 2.4;
    roundRect(ctx, inner.x, inner.y, inner.w, inner.h, 10);
    ctx.stroke();
    ctx.strokeStyle = P.accent;
    ctx.lineWidth = 1;
    roundRect(ctx, inner.x + 6, inner.y + 6, inner.w - 12, inner.h - 12, 7);
    ctx.stroke();
  }

  ctx.restore();
  ctx.restore();
}

/** Draw the whole card, dispatching on the chosen template. */
export function drawIdCard(ctx: CanvasRenderingContext2D, input: CardInput) {
  const template = input.template ?? "soorat";
  if (template === "soorat") {
    drawSooratCard(ctx, input);
    return;
  }
  drawAmericanCard(ctx, input, template);
}

/** Draw the card into a fresh canvas at the given multiplier. */
export function renderIdCard(input: CardInput, scale = CARD_SCALE): HTMLCanvasElement {
  const { w, h } = cardSize(input.template ?? "soorat");
  const canvas = document.createElement("canvas");
  canvas.width = w * scale;
  canvas.height = h * scale;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.scale(scale, scale);
    drawIdCard(ctx, input);
  }
  return canvas;
}
