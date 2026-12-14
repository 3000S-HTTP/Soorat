// Generates the SOORAT "Body" identikit assets.
//
// The reference feature set (chins, ears, eyes, hair, ...) is pen-and-ink line
// art: solid #111111 ink on a transparent ground, with halftone/dither shading
// for tone. The bodies below are drawn in exactly that language, but as clean
// vector work (smooth Bezier contours, consistent stroke weights, diagonal
// halftone screens) rather than pixel art, so they hold up at export size.
//
//   node scripts/gen-bodies.mjs
//
// Output: public/identikit/bodies/001.svg ... 030.svg
//
// Anatomy notes
// -------------
// Local artwork box is 800x500, and the ink touches all four edges, so after the
// editor's alpha-trim the render box is 800x500 for every body (within a couple
// of pixels). The library renders the body at BASE_WIDTH 800 inside the
// 900x1200 portrait canvas, anchored at (450, 950), so local coordinates map
// onto the canvas 1:1 with y offset +700:
//
//   local y   0  -> canvas  700   neck top (fades in behind the jaw, chin ends ~700-748)
//   local y 110  -> canvas  810   neck base / trapezius start
//   local y 208  -> canvas  908   shoulder tips
//   local y 500  -> canvas 1200   frame bottom (upper chest)
//
// The neck is a *continuous* structure: one smooth stroke runs from the neck top
// down each side and flows straight into the trapezius, with the garment
// neckline branching off at the neck base. Shoulders sit well inside the frame
// (roughly two thirds of the width) and the upper arms flare out to touch the
// side edges near the bottom, so every body shares one trim box. Volume comes
// from a halftone tone on the neck column, a denser crescent under the jaw, and
// clavicle/sternal lines — never from random lines.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = join(HERE, "..", "public", "identikit", "bodies");

const W = 800;
const H = 500;
const CX = 400;

const INK = "#111111";
/** Neck base and shoulder tips, in local units (canvas = local + 700). */
const NECK_BASE = 110;
const SHOULDER_Y = 208;
/** Where the arm silhouette meets the artwork edge (keeps every body's bbox identical). */
const EDGE = 8;
/**
 * The top of the neck is deliberately *narrow*: the jawline of the face set
 * reaches canvas y=700 at roughly x=400/500, so a neck that is wide at the top
 * would poke out from under the jaw. The column starts just behind the chin and
 * flares out towards the trapezius.
 */
const NECK_TOP_HALF = { slim: 47, average: 52, broad: 57, muscular: 59, soft: 54 };
/** How far the top edge of the neck sags below its corners, tracking the jaw. */
const NECK_TOP_SAG = 18;
/**
 * The neck's ink fades in over this band (local y), so the column always reads
 * as emerging from *behind* the jaw. Chin parts put the jawline anywhere between
 * canvas y~700 and y~740, so a hard neck edge either cuts across the chin or
 * leaves a visible gap; a short fade makes both cases read as a natural
 * jaw-to-neck transition.
 */
const NECK_FADE_TOP = -8;
const NECK_FADE_BOTTOM = 22;
/** Where the neck's tone (skin screen) starts, just below the silhouette top. */
const NECK_TONE_TOP = 5;

const f = (n) => String(Math.round(n * 100) / 100);
/** Point formatter. X is clamped into the artwork box so nothing escapes sideways. */
const P = (x, y) => `${f(Math.max(6, Math.min(W - 6, x)))} ${f(y)}`;

// ---------------------------------------------------------------------------
// Path helpers
// ---------------------------------------------------------------------------

/** Mirror a path across the centre line (x -> W - x). */
function mirror(d) {
  const tokens = d.match(/[MLCZ]|-?\d*\.?\d+/g) ?? [];
  let out = "";
  let i = 0;
  while (i < tokens.length) {
    const t = tokens[i++];
    out += `${t} `;
    if (t === "M" || t === "L") {
      const x = Number(tokens[i++]);
      const y = Number(tokens[i++]);
      out += `${P(W - x, y)} `;
    } else if (t === "C") {
      for (let k = 0; k < 3; k += 1) {
        const x = Number(tokens[i++]);
        const y = Number(tokens[i++]);
        out += `${P(W - x, y)} `;
      }
    }
  }
  return out.trim();
}

function path(d, o = {}) {
  const {
    fill = "none",
    stroke = INK,
    w = 0,
    dash = null,
    cap = "round",
    join = "round",
    opacity = null,
  } = o;
  let s = `<path d="${d}" fill="${fill}"`;
  if (stroke && w > 0) {
    s += ` stroke="${stroke}" stroke-width="${f(w)}" stroke-linecap="${cap}" stroke-linejoin="${join}"`;
  }
  if (dash) s += ` stroke-dasharray="${dash}"`;
  if (opacity !== null) s += ` opacity="${opacity}"`;
  return `${s}/>`;
}

// ---------------------------------------------------------------------------
// Shared body geometry
// ---------------------------------------------------------------------------

/**
 * The neck's outer side: one smooth curve from the top corner (just behind the
 * jaw) flaring out into the trapezius. Shared by the silhouette, the tone fill
 * and the garment region so they can never disagree.
 */
function neckSide(p, from = 0) {
  const top = p.neckTopHalf;
  const fl = p.neckFlare;
  const bY = p.neckBaseY ?? NECK_BASE;
  return `C ${P(CX - top - fl * 0.22, from + (bY - from) * 0.4)} ${P(CX - top - fl * 0.78, from + (bY - from) * 0.8)} ${P(CX - p.neckHalf - fl, bY)}`;
}

/**
 * The top edge of the neck, from the corner (CX-topHalf) to the centre line.
 * It sags towards the middle so it tracks the underside of the jaw instead of
 * cutting a straight line across the chin.
 */
function neckTopArc(p, yCorner, yCentre) {
  const top = p.neckTopHalf;
  return `C ${P(CX - top * 0.9, yCorner + (yCentre - yCorner) * 0.35)} ${P(CX - top * 0.55, yCentre)} ${P(CX, yCentre)}`;
}

/** The same arc in reverse (centre -> corner), for closing a region. */
function neckTopArcRev(p, yCentre, yCorner) {
  const top = p.neckTopHalf;
  return `C ${P(CX - top * 0.55, yCentre)} ${P(CX - top * 0.9, yCorner + (yCentre - yCorner) * 0.35)} ${P(CX - top, yCorner)}`;
}

/** Neck sides + trapezius + upper arm + frame bottom, ending on the centre line. */
function contour(p, opts = {}) {
  const from = opts.from ?? 0;
  const fl = p.neckFlare;
  const bY = p.neckBaseY ?? NECK_BASE;
  const sX = CX - p.shoulderHalf;
  const sY = p.shoulderY ?? SHOULDER_Y;
  const style = p.shoulderStyle ?? "slope";

  let d = `M ${P(CX - p.neckTopHalf, from)}`;
  d += ` ${neckSide(p, from)}`;
  // trapezius: leaves the neck shallow, rolls out and down to the shoulder tip
  if (style === "square") {
    d += ` C ${P(CX - p.neckHalf - fl - 40, bY + 16)} ${P(sX + 104, sY - 42)} ${P(sX, sY)}`;
  } else if (style === "round") {
    d += ` C ${P(CX - p.neckHalf - fl - 30, bY + 24)} ${P(sX + 126, sY - 10)} ${P(sX, sY)}`;
  } else {
    d += ` C ${P(CX - p.neckHalf - fl - 34, bY + 20)} ${P(sX + 148, sY - 34)} ${P(sX, sY)}`;
  }
  // deltoid rolling over the top of the arm, then the arm falling to the frame
  d += ` C ${P(sX - 2, sY + 76)} ${P(sX - 44, sY + 164)} ${P(sX - 92, sY + 234)}`;
  d += ` C ${P(sX - 146, sY + 306)} ${P(sX - 178, H - 66)} ${P(EDGE, H + 12)}`;
  return d;
}

/** The garment neckline, drawn from the centre line out to the neck base. */
function neckline(p) {
  const nh = p.neckHalf;
  const fl = p.neckFlare;
  const bY = p.neckBaseY ?? NECK_BASE;
  const p0x = CX - nh - fl;
  const p0y = bY;
  const kind = p.neckline ?? "crew";
  const depth = p.neckDepth ?? 42;
  const cy = bY + depth;

  if (kind === "v") {
    return { d: `M ${P(CX, cy)} L ${P(p0x, p0y)}`, cy, p0: [p0x, p0y] };
  }
  if (kind === "square") {
    const w = p0x - CX;
    return {
      d: `M ${P(CX, cy)} L ${P(CX + w * 0.45, cy)} Q ${P(CX + w * 0.8, cy)} ${P(CX + w * 0.86, cy - depth * 0.5)} L ${P(p0x, p0y)}`,
      cy,
      p0: [p0x, p0y],
    };
  }
  // crew / scoop: quarter-ellipse from the centre up to the neck base
  const rx = CX - p0x;
  const ry = depth;
  const k = 0.5523;
  return {
    d:
      `M ${P(CX, cy)}` +
      ` C ${P(CX - rx * k, cy)} ${P(CX - rx, cy - ry * k)} ${P(p0x, p0y)}`,
    cy,
    p0: [p0x, p0y],
  };
}

/** Continuation from the neck base out over the shoulder and down the arm. */
function belowNeckBase(p) {
  const d = contour(p);
  // strip the leading `M x y` and the neck-side cubic (first C command)
  return d.replace(/^M [^C]+C [^C]+/, "").trim();
}

/** Left half of the neck area (used for tone), closed on the centre line. */
function neckRegion(p, topY = NECK_TONE_TOP, sag = topY + NECK_TOP_SAG) {
  const top = p.neckTopHalf;
  const bY = p.neckBaseY ?? NECK_BASE;
  let d = `M ${P(CX - top, topY)}`;
  d += ` ${neckSide(p, topY)}`;
  d += ` L ${P(CX, bY)} L ${P(CX, sag)}`;
  d += ` ${neckTopArcRev(p, sag, topY)}`;
  return `${d} Z`;
}

/** Soft band of shadow hugging the underside of the jaw (left half). */
function jawCrescent(p) {
  const top = p.neckTopHalf;
  const y0 = NECK_TONE_TOP + 1;
  const y1 = y0 + NECK_TOP_SAG;
  const band = 13;
  const d =
    `M ${P(CX - top, y0)}` +
    ` ${neckTopArc(p, y0, y1)}` +
    ` L ${P(CX, y1 + band)}` +
    ` ${neckTopArcRev(p, y1 + band, y0 + band)}`;
  return `${d} Z`;
}

/** Closed garment region (left half; mirrored by the caller). */
function region(p) {
  if (p.coverNeck) {
    const from = p.coverTop ?? 8;
    let d = `M ${P(CX - p.neckTopHalf, from)}`;
    d += ` ${neckSide(p, from)}`;
    d += ` ${belowNeckBase(p)}`;
    d += ` L ${P(CX, H + 12)} Z`;
    return d;
  }
  const nl = neckline(p);
  return `${nl.d} ${belowNeckBase(p)} L ${P(CX, H + 12)} Z`;
}

// ---------------------------------------------------------------------------
// Tone screens
// ---------------------------------------------------------------------------

const TONES = {
  ink: { gap: 4, width: 3.7, angle: 45 },
  dark: { gap: 5.4, width: 3.1, angle: 45 },
  mid: { gap: 7, width: 2.4, angle: 45 },
  soft: { gap: 9, width: 1.7, angle: 45 },
  light: { gap: 12, width: 1.2, angle: 45 },
};

/**
 * Skin screens for the neck. Deliberately much lighter than any garment tone so
 * the column reads as rounded flesh rather than as stubble/beard, and so the
 * face's own pixel shading stays dominant.
 */
const SKIN_SCREEN = { gap: 11, width: 1.25, angle: 45 };
const SKIN_DEEP = { gap: 8.5, width: 1.55, angle: 45 };

// ---------------------------------------------------------------------------
// Garment builders
// ---------------------------------------------------------------------------

const NECK_HALF = { slim: 58, average: 66, broad: 76, muscular: 74, soft: 70 };

const garments = {
  tee(a, p, o = {}) {
    const { crease = true, stripes = 0, solid = false } = o;
    if (solid) a.solidNeck();
    // shoulder seam
    a.sym(seam(p), { w: 4 });
    a.sym(sleeveHem(p), { w: 4 });
    a.sym(armHem(p), { w: 3.4 });
    if (crease) {
      a.sym(foldUnderArm(p), { w: 3 });
      a.line1(foldChest(p), { w: 3 });
    }
    for (let i = 0; i < stripes; i += 1) {
      const y = 250 + i * 34;
      if (y < H - 10) a.clipLine(0, y, W, y, { w: 7 });
    }
  },

  polo(a, p) {
    a.sym(collarFlap(p, { size: 0.86, drop: 58 }), { fill: INK, stroke: null });
    a.sym(collarStand(p), { w: 4 });
    a.centre(placketBand(CX - 15, p.neckBaseY + 30, CX + 15, H, p), { fill: INK, stroke: null });
    a.centre(circle(CX, p.neckBaseY + 62, 7), { fill: INK, stroke: null });
    a.centre(circle(CX, p.neckBaseY + 132, 7), { fill: INK, stroke: null });
    a.sym(seam(p), { w: 4 });
    a.sym(sleeveHem(p), { w: 4 });
  },

  shirt(a, p, o = {}) {
    const { pocket = false, wide = false, solid = false } = o;
    if (solid) a.solidNeck();
    a.sym(collarFlap(p, { size: wide ? 1.06 : 0.96, drop: wide ? 76 : 68 }), { fill: INK, stroke: null });
    a.sym(collarStand(p), { w: 4 });
    a.sym(yokeSeam(p), { w: 3.4 });
    a.centre(placketBand(CX - 13, p.neckBaseY + 34, CX + 13, H, p), { fill: INK, stroke: null });
    for (let y = p.neckBaseY + 92; y < H - 24; y += 84) {
      a.centre(circle(CX + 2, y, 7), { fill: INK, stroke: null });
    }
    a.sym(seam(p), { w: 4 });
    a.sym(sleeveHem(p), { w: 4 });
    if (pocket) {
      a.sym(pocket2(p), { fill: "none", stroke: INK, w: 3.4 });
    }
  },

  sweater(a, p, o = {}) {
    const { ribs = true, v = false } = o;
    a.sym(seam(p), { w: 4 });
    a.sym(raglan(p), { w: 3.6 });
    if (v) {
      a.sym(collarBandV(p), { w: 5 });
    } else {
      a.sym(collarBand(p), { w: 4.6 });
    }
    if (ribs) {
      a.clipDash(0, H - 40, 0, 40, { w: 3, dash: "7 6" });
      a.clipLine(0, H - 42, W, H - 42, { w: 3 });
    }
  },

  turtleneck(a, p) {
    a.sym(p.coverNeckFold(), { w: 4 });
    a.clipLine(0, 30, W, 30, { w: 3 });
    for (let y = 44; y < 120; y += 13) a.clipLine(0, y, W, y, { w: 2.6 });
    a.sym(seam(p), { w: 4 });
    a.sym(sleeveHem(p), { w: 4 });
  },

  hoodie(a, p, o = {}) {
    const { zip = false } = o;
    // hood: a bold rounded mass folded behind the neck
    const nh = p.neckHalf;
    const bY = p.neckBaseY;
    a.sym(
      `M ${P(CX - nh - 6, bY + 4)} C ${P(CX - nh - 96, bY - 8)} ${P(CX - nh - 148, bY + 78)} ${P(CX - nh - 150, bY + 168)} C ${P(CX - nh - 120, bY + 206)} ${P(CX - nh - 40, bY + 190)} ${P(CX - nh + 4, bY + 118)}`,
      { w: 8 },
    );
    a.centre(
      `M ${P(CX - 30, bY - 2)} C ${P(CX - 12, bY + 40)} ${P(CX - 16, bY + 78)} ${P(CX - 34, bY + 104)}`,
      { w: 4 },
    );
    a.centre(`M ${P(CX + 30, bY - 2)} C ${P(CX + 12, bY + 40)} ${P(CX + 16, bY + 78)} ${P(CX + 34, bY + 104)}`, { w: 4 });
    a.centre(circle(CX - 34, bY + 108, 5.5), { fill: INK, stroke: null });
    a.centre(circle(CX + 34, bY + 108, 5.5), { fill: INK, stroke: null });
    if (zip) {
      a.centre(`M ${P(CX, bY + 34)} L ${P(CX, H)}`, { w: 4.4, dash: "9 5" });
    } else {
      a.centre(pouch(p), { w: 3.4 });
    }
    a.sym(seam(p), { w: 4 });
    a.sym(sleeveHem(p), { w: 4 });
  },

  blazer(a, p, o = {}) {
    const { tie = false, shawl = false } = o;
    const bY = p.neckBaseY;
    const nh = p.neckHalf;
    if (shawl) {
      a.sym(
        `M ${P(CX - nh - 4, bY - 2)} C ${P(CX - nh - 60, bY + 92)} ${P(CX - 176, bY + 196)} ${P(CX - 168, H)}`,
        { w: 6.5 },
      );
    } else {
      a.sym(
        `M ${P(CX - nh - 4, bY - 2)} C ${P(CX - nh - 30, bY + 52)} ${P(CX - 96, bY + 112)} ${P(CX - 110, bY + 176)} L ${P(CX - 22, bY + 296)}`,
        { w: 6 },
      );
    }
    a.centre(circle(CX + 6, bY + 300, 8), { fill: INK, stroke: null });
    a.sym(breastSeam(p), { w: 3.2 });
    if (shawl) {
      a.centre(
        `M ${P(CX, bY + 74)} L ${P(CX - 62, bY + 44)} L ${P(CX - 62, bY + 104)} Z`,
        { fill: INK, stroke: null },
      );
      a.centre(
        `M ${P(CX, bY + 74)} L ${P(CX + 62, bY + 44)} L ${P(CX + 62, bY + 104)} Z`,
        { fill: INK, stroke: null },
      );
      a.centre(circle(CX, bY + 74, 11), { fill: INK, stroke: null });
    }
    if (tie) {
      a.centre(
        `M ${P(CX, bY + 62)} L ${P(CX - 30, bY + 30)} L ${P(CX - 17, bY + 10)} L ${P(CX + 17, bY + 10)} L ${P(CX + 30, bY + 30)} Z`,
        { fill: INK, stroke: null },
      );
      a.centre(
        `M ${P(CX - 22, bY + 200)} L ${P(CX + 22, bY + 200)} L ${P(CX + 13, bY + 62)} L ${P(CX - 13, bY + 62)} Z`,
        { fill: INK, stroke: null },
      );
    }
  },

  coat(a, p, o = {}) {
    const { double: dbl = false, belt = true } = o;
    const bY = p.neckBaseY;
    const nh = p.neckHalf;
    a.sym(
      `M ${P(CX - nh - 6, bY - 2)} C ${P(CX - nh - 62, bY + 76)} ${P(CX - 196, bY + 132)} ${P(CX - 186, bY + 250)}`,
      { w: 6.5 },
    );
    if (dbl) {
      a.centre(`M ${P(CX - 62, bY + 96)} L ${P(CX - 62, H)}`, { w: 4.6 });
      for (let y = bY + 140; y < H - 20; y += 88) {
        a.centre(circle(CX - 96, y, 7), { fill: INK, stroke: null });
        a.centre(circle(CX - 28, y, 7), { fill: INK, stroke: null });
      }
    } else {
      a.centre(`M ${P(CX, bY + 92)} L ${P(CX, H)}`, { w: 4.6 });
      for (let y = bY + 140; y < H - 20; y += 80) {
        a.centre(circle(CX + 14, y, 7), { fill: INK, stroke: null });
      }
    }
    if (belt) {
      a.clipLine(-10, bY + 262, W + 10, bY + 262, { w: 22 });
      a.centre(circle(CX + 84, bY + 262, 13), { fill: INK, stroke: null });
      a.centre(circle(CX + 84, bY + 262, 5), { fill: "none", stroke: INK, w: 3 });
      a.centre(pocket3(p), { w: 3.2 });
    }
    a.sym(seam(p), { w: 4 });
  },

  military(a, p) {
    const bY = p.neckBaseY;
    const nh = p.neckHalf;
    a.centre(
      `M ${P(CX - nh - 8, bY - 4)} L ${P(CX + nh + 8, bY - 4)} L ${P(CX + nh + 4, bY + 34)}` +
        ` L ${P(CX + 18, bY + 30)} L ${P(CX, bY + 58)} L ${P(CX - 18, bY + 30)} L ${P(CX - nh - 4, bY + 34)} Z`,
      { fill: INK, stroke: null },
    );
    a.centre(placketBand(CX - 15, bY + 40, CX + 15, H, p), { fill: INK, stroke: null });
    for (let y = bY + 96; y < H - 24; y += 62) {
      a.centre(circle(CX + 2, y, 7), { fill: INK, stroke: null });
    }
    a.sym(epaulette(p), { w: 4.6 });
    a.sym(chestPocket(p, p.shoulderY + 118), { w: 3.4 });
    a.sym(seam(p), { w: 4 });
  },

  labcoat(a, p) {
    const bY = p.neckBaseY;
    const nh = p.neckHalf;
    a.sym(
      `M ${P(CX - nh - 6, bY - 2)} C ${P(CX - nh - 54, bY + 74)} ${P(CX - 150, bY + 130)} ${P(CX - 128, bY + 232)}`,
      { w: 5.6 },
    );
    a.centre(`M ${P(CX + 52, bY + 96)} L ${P(CX + 52, H)}`, { w: 3.6 });
    for (let y = bY + 136; y < H - 24; y += 78) {
      a.centre(circle(CX + 40, y, 7), { fill: INK, stroke: null });
    }
    a.sym(hipPocket(p), { w: 3.4 });
    a.sym(seam(p), { w: 4 });
  },

  scarf(a, p) {
    const bY = p.neckBaseY;
    const nh = p.neckHalf;
    const y0 = bY - 8;
    const y1 = bY + 96;
    a.sym(
      `M ${P(CX - nh - 40, y0)} C ${P(CX - nh - 30, y0 + 46)} ${P(CX - nh - 26, y1 - 40)} ${P(CX - nh - 20, y1)}`,
      { w: 7 },
    );
    a.centre(`M ${P(CX - nh - 40, y0)} L ${P(CX + nh + 40, y0)}`, { w: 7 });
    a.centre(`M ${P(CX - nh - 22, y1)} L ${P(CX + nh + 22, y1)}`, { w: 4 });
    for (let y = y0 + 24; y < y1 - 6; y += 17) {
      a.clipDash(-10, y, W + 10, y, { w: 3, dash: "12 9" });
    }
    a.centre(
      `M ${P(CX + 30, y1 - 30)} C ${P(CX + 118, y1 - 20)} ${P(CX + 128, y1 + 90)} ${P(CX + 116, y1 + 172)} L ${P(CX + 44, y1 + 172)} C ${P(CX + 54, y1 + 90)} ${P(CX + 46, y1 - 6)} ${P(CX + 30, y1 - 30)} Z`,
      { fill: INK, stroke: null },
    );
    for (let y = y1 + 12; y < y1 + 160; y += 26) {
      a.line1raw(`M ${P(CX + 40, y)} L ${P(CX + 118, y)}`, { stroke: "#f1f1ee", w: 3 });
    }
    a.sym(seam(p), { w: 4 });
  },
};

// --- small garment detail builders -----------------------------------------

function seam(p) {
  const bY = p.neckBaseY;
  const fl = p.neckFlare;
  const nL = CX - p.neckHalf;
  const sX = CX - p.shoulderHalf;
  const sY = p.shoulderY;
  return `M ${P(nL - fl + 4, bY + 8)} C ${P(nL - fl - 84, bY + 12)} ${P(sX + 128, sY - 48)} ${P(sX + 12, sY - 8)}`;
}

function sleeveHem(p) {
  const sX = CX - p.shoulderHalf;
  const sY = p.shoulderY;
  return `M ${P(sX + 6, sY + 74)} C ${P(sX - 6, sY + 132)} ${P(sX - 22, sY + 206)} ${P(sX - 30, sY + 286)}`;
}

function armHem(p) {
  const sX = CX - p.shoulderHalf;
  const sY = p.shoulderY;
  return `M ${P(sX + 2, sY + 232)} C ${P(sX - 6, sY + 300)} ${P(sX - 12, sY + 360)} ${P(sX - 14, H + 4)}`;
}

function foldUnderArm(p) {
  const sX = CX - p.shoulderHalf;
  const sY = p.shoulderY;
  return `M ${P(sX + 34, sY + 214)} C ${P(sX + 6, sY + 244)} ${P(sX - 30, sY + 262)} ${P(sX - 72, sY + 268)}`;
}

function foldChest(p) {
  const bY = p.neckBaseY;
  return `M ${P(CX - 34, bY + 176)} C ${P(CX - 118, bY + 156)} ${P(CX - 196, bY + 176)} ${P(CX - 252, bY + 218)}`;
}

function collarStand(p) {
  const nh = p.neckHalf;
  const bY = p.neckBaseY;
  return `M ${P(CX - nh - 16, bY + 2)} C ${P(CX - nh - 6, bY + 26)} ${P(CX - 40, bY + 34)} ${P(CX - 6, bY + 30)}`;
}

function collarFlap(p, o = {}) {
  const { size = 1, drop = 64 } = o;
  const nh = p.neckHalf;
  const bY = p.neckBaseY;
  const x0 = CX - nh - 2;
  const a = 44 * size;
  const b = drop;
  return (
    `M ${P(x0 + 4, bY - 10)}` +
    ` C ${P(x0 - a * 0.5, bY + b * 0.44)} ${P(x0 - a, bY + b * 0.86)} ${P(x0 - a * 1.06, bY + b)}` +
    ` C ${P(x0 - a * 0.3, bY + b * 0.9)} ${P(CX - 24, bY + b * 0.58)} ${P(CX - 16, bY + 8)} Z`
  );
}

function collarBand(p) {
  const nh = p.neckHalf;
  const bY = p.neckBaseY;
  return `M ${P(CX - nh - 14, bY + 4)} C ${P(CX - nh - 2, bY + 36)} ${P(CX - 40, bY + 46)} ${P(CX - 8, bY + 40)}`;
}

function collarBandV(p) {
  const nh = p.neckHalf;
  const bY = p.neckBaseY;
  const depth = p.neckDepth ?? 84;
  return `M ${P(CX - nh - 14, bY + 2)} L ${P(CX, bY + depth + 10)}`;
}

function raglan(p) {
  const bY = p.neckBaseY;
  const nL = CX - p.neckHalf;
  const sX = CX - p.shoulderHalf;
  const sY = p.shoulderY;
  return `M ${P(nL - 20, bY + 26)} C ${P(nL - 120, bY + 60)} ${P(sX + 150, sY + 34)} ${P(sX + 10, sY + 96)}`;
}

/** Dart running from the underarm toward the centre of the chest. */
function breastSeam(p) {
  const bY = p.neckBaseY;
  const sX = CX - p.shoulderHalf;
  const sY = p.shoulderY;
  return `M ${P(sX + 30, sY + 210)} C ${P(sX + 96, sY + 252)} ${P(CX - 118, bY + 268)} ${P(CX - 62, bY + 300)}`;
}

function yokeSeam(p) {
  const bY = p.neckBaseY;
  const sX = CX - p.shoulderHalf;
  const sY = p.shoulderY;
  return `M ${P(CX - 30, bY + 74)} C ${P(CX - 150, bY + 58)} ${P(sX + 96, sY - 30)} ${P(sX + 12, sY - 8)}`;
}

function pocket2(p) {
  const sX = CX - p.shoulderHalf;
  const sY = p.shoulderY;
  const x0 = sX + 92;
  const x1 = sX + 208;
  const y0 = sY + 118;
  const y1 = sY + 212;
  return (
    `M ${P(x0, y0)} L ${P(x1, y0)} L ${P(x1, y1)} L ${P(x0, y1)} Z` +
    ` M ${P(x0, y0)} L ${P(x1, y0)} L ${P((x0 + x1) / 2, y0 + 40)} Z`
  );
}

function chestPocket(p, y) {
  const x0 = CX - p.neckHalf - 96;
  const x1 = CX - p.neckHalf - 8;
  return (
    `M ${P(x0, y)} L ${P(x1, y)} L ${P(x1, y + 86)} L ${P(x0, y + 86)} Z` +
    ` M ${P(x0, y)} L ${P(x1, y)} L ${P((x0 + x1) / 2, y + 34)} Z`
  );
}

function epaulette(p) {
  const bY = p.neckBaseY;
  const nL = CX - p.neckHalf;
  const sX = CX - p.shoulderHalf;
  const sY = p.shoulderY;
  return `M ${P(nL - 26, bY + 6)} C ${P(nL - 96, bY + 18)} ${P(sX + 96, sY - 4)} ${P(sX + 14, sY + 6)} M ${P(sX + 24, sY - 4)} L ${P(sX + 40, sY + 8)}`;
}

function hipPocket(p) {
  const y = p.neckBaseY + 300;
  const x0 = CX - p.neckHalf - 190;
  const x1 = CX - p.neckHalf - 30;
  return (
    `M ${P(x0, y)} L ${P(x1, y)} L ${P(x1, y + 92)} L ${P(x0, y + 92)} Z` +
    ` M ${P(x0, y)} L ${P(x1, y)}`
  );
}

function pocket3(p) {
  const bY = p.neckBaseY;
  const x0 = CX - p.neckHalf - 176;
  const x1 = CX - p.neckHalf - 26;
  const y = bY + 286;
  return `M ${P(x0, y)} L ${P(x1, y)} L ${P(x1 + 16, y + 96)} L ${P(x0 - 16, y + 96)} Z`;
}

function pouch(p) {
  const bY = p.neckBaseY;
  return `M ${P(CX - 148, bY + 210)} C ${P(CX - 110, bY + 288)} ${P(CX + 110, bY + 288)} ${P(CX + 148, bY + 210)}`;
}

function placketBand(x0, y0, x1, y1, p) {
  return `M ${P(x0, y0)} L ${P(x1, y0)} L ${P(x1 + 4, y1)} L ${P(x0 - 4, y1)} Z`;
}

function circle(x, y, r) {
  return (
    `M ${P(x - r, y)} A ${f(r)} ${f(r)} 0 1 0 ${P(x + r, y)}` +
    ` A ${f(r)} ${f(r)} 0 1 0 ${P(x - r, y)} Z`
  );
}

// ---------------------------------------------------------------------------
// Art collector
// ---------------------------------------------------------------------------

class Art {
  constructor(p) {
    this.p = p;
    this.region = region(p);
    this.regionMirror = mirror(this.region);
    this.layers = { mass: [], shade: [], line: [] };
    this.tone = p.tone && TONES[p.tone] ? p.tone : null;
    this.solid = p.tone === "solid";
  }

  /** Halftone / solid mass of the whole garment. */
  mass() {
    if (this.solid) {
      this.layers.mass.push(path(this.region, { fill: INK, stroke: null }));
      this.layers.mass.push(path(this.regionMirror, { fill: INK, stroke: null }));
    } else if (this.tone) {
      this.layers.mass.push(path(this.region, { fill: "url(#screen)", stroke: null }));
      this.layers.mass.push(path(this.regionMirror, { fill: "url(#screen)", stroke: null }));
    }
  }

  /** Halftone tone on the neck itself, so the column reads as rounded skin. */
  neckTone() {
    const op = this.p.neckShadeOpacity ?? 0.42;
    const d = neckRegion(this.p);
    this.layers.shade.push(path(d, { fill: "url(#skin)", stroke: null, opacity: op }));
    this.layers.shade.push(path(mirror(d), { fill: "url(#skin)", stroke: null, opacity: op }));
    if (this.p.jawShadow === false) return;
    const c = jawCrescent(this.p);
    this.layers.shade.push(path(c, { fill: "url(#skin-deep)", stroke: null, opacity: 0.38 }));
    this.layers.shade.push(path(mirror(c), { fill: "url(#skin-deep)", stroke: null, opacity: 0.38 }));
  }

  /** Fill the neck opening with the garment fabric (turtlenecks, hoods). */
  solidNeck() {
    this.layers.mass.push(path(this.region, { fill: INK, stroke: null }));
    this.layers.mass.push(path(this.regionMirror, { fill: INK, stroke: null }));
  }

  /** Draw a path and its mirror in the line layer. */
  sym(d, o) {
    this.layers.line.push(path(d, o));
    this.layers.line.push(path(mirror(d), o));
  }

  /** Draw a centre-line element once. */
  centre(d, o) {
    this.layers.line.push(path(d, o));
  }

  /** Alias used by builders for clarity. */
  line1(d, o) {
    this.centre(d, o);
  }

  /** Draw one path, mirrored, exactly as given (no fill helpers). */
  line1raw(d, o) {
    this.centre(d, o);
  }

  /** Raw (already positioned) stroke inside the garment clip. */
  raw(d, o) {
    this.layers.line.push(path(d, o));
  }

  /** A line clipped to the garment region. */
  clipLine(x0, y0, x1, y1, o) {
    this.layers.line.push(`<g clip-path="url(#regionclip)">${path(`M ${P(x0, y0)} L ${P(x1, y1)}`, o)}</g>`);
  }

  /** A dashed line clipped to the garment region. */
  clipDash(x0, y0, x1, y1, o) {
    this.layers.line.push(`<g clip-path="url(#regionclip)">${path(`M ${P(x0, y0)} L ${P(x1, y1)}`, o)}</g>`);
  }

  toSvg() {
    const screen = (this.tone && TONES[this.tone]) ? TONES[this.tone] : TONES.mid;
    const defs = [];
    defs.push(
      `<clipPath id="regionclip">${path(this.region, { fill: INK, stroke: null })}${path(this.regionMirror, {
        fill: INK,
        stroke: null,
      })}</clipPath>`,
    );
    const t = screen.gap;
    defs.push(
      `<pattern id="screen" width="${f(t)}" height="${f(t)}" patternUnits="userSpaceOnUse" patternTransform="rotate(${screen.angle})">` +
        `<line x1="0" y1="0" x2="0" y2="${f(t)}" stroke="${INK}" stroke-width="${f(screen.width)}"/></pattern>`,
    );
    for (const [id, sk] of [
      ["skin", SKIN_SCREEN],
      ["skin-deep", SKIN_DEEP],
    ]) {
      defs.push(
        `<pattern id="${id}" width="${f(sk.gap)}" height="${f(sk.gap)}" patternUnits="userSpaceOnUse" patternTransform="rotate(${sk.angle})">` +
          `<line x1="0" y1="0" x2="0" y2="${f(sk.gap)}" stroke="${INK}" stroke-width="${f(sk.width)}"/></pattern>`,
      );
    }
    // Vertical fade so the top of the neck dissolves into the jaw instead of
    // drawing a hard edge across (or above) the chin.
    defs.push(
      `<linearGradient id="neckfade-grad" gradientUnits="userSpaceOnUse" x1="0" y1="${f(NECK_FADE_TOP)}" x2="0" y2="${f(NECK_FADE_BOTTOM)}">` +
        `<stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#fff"/></linearGradient>`,
    );
    defs.push(
      `<mask id="neckfade" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}">` +
        `<rect x="0" y="0" width="${W}" height="${H}" fill="url(#neckfade-grad)"/></mask>`,
    );
    this.mass();
    if (!this.p.coverNeck) this.neckTone();
    const outline = contour(this.p);
    this.layers.line.push(
      `<g mask="url(#neckfade)">${path(outline, { w: this.p.lineWeight ?? 7 })}${path(mirror(outline), {
        w: this.p.lineWeight ?? 7,
      })}</g>`,
    );

    const shade = this.layers.shade.length ? `<g mask="url(#neckfade)">${this.layers.shade.join("")}</g>` : "";
    const body = [...this.layers.mass, shade, ...this.layers.line].join("");
    return (
      `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">` +
      `<defs>${defs.join("")}</defs>${body}</svg>\n`
    );
  }
}

// ---------------------------------------------------------------------------
// The body library
// ---------------------------------------------------------------------------

/**
 * Neck character presets. These drive the neck half-width, the flare into the
 * trapezius and how much shadow sits under the jaw, giving each body its own
 * believable neck rather than a repeated template.
 */
const NECKS = {
  slim: { neckHalf: NECK_HALF.slim, neckTopHalf: NECK_TOP_HALF.slim, neckFlare: 34, jawShadow: 0.7 },
  average: { neckHalf: NECK_HALF.average, neckTopHalf: NECK_TOP_HALF.average, neckFlare: 46, jawShadow: 1 },
  broad: { neckHalf: NECK_HALF.broad, neckTopHalf: NECK_TOP_HALF.broad, neckFlare: 54, jawShadow: 1.1 },
  muscular: { neckHalf: NECK_HALF.muscular, neckTopHalf: NECK_TOP_HALF.muscular, neckFlare: 60, jawShadow: 1.25 },
  soft: { neckHalf: NECK_HALF.soft, neckTopHalf: NECK_TOP_HALF.soft, neckFlare: 44, jawShadow: 0.85 },
};

const SHOULDERS = {
  narrow: 240,
  medium: 264,
  broad: 288,
  extra: 304,
};

const DECOR = {
  /** Lateral tone down each side of the neck, so the column reads as rounded. */
  neckSides(a, p) {
    const nh = p.neckHalf;
    const bY = p.neckBaseY;
    a.sym(
      `M ${P(CX - nh + 12, 30)} C ${P(CX - nh + 4, bY - 70)} ${P(CX - nh + 8, bY - 34)} ${P(CX - nh + 22, bY - 2)}`,
      { w: 2.6, dash: "9 7" },
    );
  },
  /** Sternocleidomastoid: a long diagonal from behind the jaw to the sternal notch. */
  sternal(a, p) {
    const nh = p.neckHalf;
    const bY = p.neckBaseY;
    a.sym(
      `M ${P(CX - nh + 30, 34)} C ${P(CX - nh + 38, bY - 74)} ${P(CX - nh + 38, bY - 28)} ${P(CX - 18, bY + 4)}`,
      { w: 3 },
    );
  },
  clavicle(a, p) {
    const bY = p.neckBaseY;
    const nh = p.neckHalf;
    a.sym(`M ${P(CX - 16, bY + 22)} C ${P(CX - 58, bY + 10)} ${P(CX - 96, bY + 8)} ${P(CX - nh - 34, bY + 16)}`, { w: 3.4 });
    a.centre(`M ${P(CX - 15, bY + 21)} L ${P(CX, bY + 30)} L ${P(CX + 15, bY + 21)}`, { w: 3.4 });
  },
};

function body(spec) {
  const neck = NECKS[spec.neck];
  const p = {
    ...neck,
    shoulderHalf: SHOULDERS[spec.shoulders],
    shoulderStyle: spec.style ?? "slope",
    neckline: spec.neckline ?? "crew",
    neckDepth: spec.depth ?? 42,
    neckBaseY: spec.neckBaseY ?? NECK_BASE,
    shoulderY: spec.shoulderY ?? SHOULDER_Y,
    tone: spec.tone === undefined ? "light" : spec.tone,
    coverNeck: !!spec.coverNeck,
    coverTop: spec.coverTop ?? 8,
    coverNeckFold() {
      const nh = this.neckHalf;
      return `M ${P(CX - nh - 2, 26)} C ${P(CX - nh + 22, 40)} ${P(CX - 34, 46)} ${P(CX - 6, 42)}`;
    },
  };
  const a = new Art(p);
  garments[spec.garment](a, p, spec.options ?? {});
  if (spec.clavicles) DECOR.clavicle(a, p);
  if (spec.neckSides !== false) DECOR.neckSides(a, p);
  if (spec.sternal !== false) DECOR.sternal(a, p);
  return a.toSvg();
}

const BODIES = [
  // --- t-shirts & light tops ------------------------------------------------
  { id: "001", name: "T-shirt · average", neck: "average", shoulders: "medium", garment: "tee", clavicles: true, tone: "mid", options: { crease: true } },
  { id: "002", name: "T-shirt · broad", neck: "broad", shoulders: "extra", garment: "tee", tone: "light" },
  { id: "003", name: "T-shirt · slim", neck: "slim", shoulders: "narrow", garment: "tee", clavicles: true, tone: "light" },
  { id: "004", name: "T-shirt · V-neck", neck: "average", shoulders: "medium", garment: "tee", neckline: "v", depth: 92, clavicles: true, tone: null },
  { id: "005", name: "Top · scoop neck", neck: "soft", shoulders: "medium", garment: "tee", neckline: "scoop", depth: 66, clavicles: true, tone: "soft" },
  { id: "006", name: "T-shirt · athletic", neck: "muscular", shoulders: "extra", garment: "tee", tone: "mid" },
  { id: "007", name: "T-shirt · black", neck: "average", shoulders: "medium", garment: "tee", tone: "solid" },
  { id: "008", name: "Striped top", neck: "average", shoulders: "medium", garment: "tee", clavicles: true, tone: null, options: { stripes: 6 } },

  // --- knitwear -------------------------------------------------------------
  { id: "009", name: "Knit sweater", neck: "average", shoulders: "broad", garment: "sweater", tone: "soft" },
  { id: "010", name: "V-neck knit", neck: "average", shoulders: "broad", garment: "sweater", neckline: "v", depth: 86, tone: "soft", options: { v: true } },
  { id: "011", name: "Turtleneck", neck: "broad", shoulders: "broad", garment: "turtleneck", tone: "mid", coverNeck: true, coverTop: 6 },
  { id: "012", name: "Black turtleneck", neck: "average", shoulders: "medium", garment: "turtleneck", tone: "solid", coverNeck: true, coverTop: 6 },
  { id: "013", name: "Cardigan", neck: "soft", shoulders: "medium", garment: "blazer", tone: "soft" },

  // --- shirts ---------------------------------------------------------------
  { id: "014", name: "Formal shirt", neck: "average", shoulders: "broad", garment: "shirt", clavicles: false, tone: null, options: { pocket: true } },
  { id: "015", name: "Dress shirt", neck: "slim", shoulders: "medium", garment: "shirt", tone: null, options: { wide: true } },
  { id: "016", name: "Oxford shirt", neck: "broad", shoulders: "extra", garment: "shirt", tone: "soft", options: { pocket: true } },
  { id: "017", name: "Polo shirt", neck: "average", shoulders: "medium", garment: "polo", tone: "light" },
  { id: "018", name: "Polo · slim", neck: "slim", shoulders: "narrow", garment: "polo", tone: "light" },

  // --- outerwear ------------------------------------------------------------
  { id: "019", name: "Hoodie", neck: "soft", shoulders: "broad", garment: "hoodie", tone: "mid" },
  { id: "020", name: "Zip hoodie", neck: "average", shoulders: "medium", garment: "hoodie", tone: "mid", options: { zip: true } },
  { id: "021", name: "Blazer", neck: "average", shoulders: "broad", garment: "blazer", tone: "soft" },
  { id: "022", name: "Suit · tie", neck: "average", shoulders: "broad", garment: "blazer", tone: "soft", options: { tie: true } },
  { id: "023", name: "Tuxedo", neck: "slim", shoulders: "broad", garment: "blazer", tone: "solid", options: { shawl: true } },
  { id: "024", name: "Overcoat", neck: "broad", shoulders: "extra", garment: "coat", tone: "mid" },
  { id: "025", name: "Trench coat", neck: "average", shoulders: "extra", garment: "coat", tone: "mid", options: { double: true } },
  { id: "026", name: "Denim jacket", neck: "average", shoulders: "broad", garment: "shirt", tone: "mid", options: { pocket: true } },
  { id: "027", name: "Service tunic", neck: "muscular", shoulders: "extra", garment: "military", tone: "mid" },
  { id: "028", name: "Lab coat", neck: "average", shoulders: "broad", garment: "labcoat", tone: null },
  { id: "029", name: "Scarf", neck: "soft", shoulders: "medium", garment: "scarf", tone: "light" },
  { id: "030", name: "Tee · muscular", neck: "muscular", shoulders: "broad", garment: "tee", tone: "soft" },
];

mkdirSync(OUT_DIR, { recursive: true });
const summary = [];
for (const spec of BODIES) {
  const svg = body(spec);
  writeFileSync(join(OUT_DIR, `${spec.id}.svg`), svg, "utf8");
  summary.push(`${spec.id} ${spec.name.padEnd(22)} ${(svg.length / 1024).toFixed(1)}KB`);
}
console.log(summary.join("\n"));
console.log(`\nwrote ${BODIES.length} bodies to ${OUT_DIR}`);
