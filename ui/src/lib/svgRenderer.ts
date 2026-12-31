import type { QRConfig, DotStyle, CornerSquareStyle, CornerDotStyle } from "@/types/index";

// Finder pattern occupies a 7×7 block at three corners.
// We also skip the 1-module separator row/col adjacent to each block.
function isInFinderZone(row: number, col: number, size: number): boolean {
  if (row < 7 && col < 7) return true;
  if (row < 7 && col >= size - 7) return true;
  if (row >= size - 7 && col < 7) return true;
  return false;
}

// Alignment pattern (the small squares inside larger QR versions)
// We leave these as regular data dots so they scale with dotStyle.

function f(n: number): string {
  return parseFloat(n.toFixed(3)).toString();
}

function renderDataDot(
  px: number,
  py: number,
  ms: number,
  style: DotStyle,
  fill: string,
): string {
  const gap = style === "square" ? 0 : 0.15;
  const s = ms * (1 - gap);
  const offset = (ms - s) / 2;
  const x = px + offset;
  const y = py + offset;
  const cx = px + ms / 2;
  const cy = py + ms / 2;

  switch (style) {
    case "dots":
      return `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(s / 2)}" fill="${fill}"/>`;
    case "rounded":
      return `<rect x="${f(x)}" y="${f(y)}" width="${f(s)}" height="${f(s)}" rx="${f(s * 0.18)}" fill="${fill}"/>`;
    case "extra-rounded":
      return `<rect x="${f(x)}" y="${f(y)}" width="${f(s)}" height="${f(s)}" rx="${f(s * 0.38)}" fill="${fill}"/>`;
    case "classy":
      return `<path d="M${f(cx)} ${f(py + offset)} L${f(x + s)} ${f(cy)} L${f(cx)} ${f(y + s)} L${f(x)} ${f(cy)} Z" fill="${fill}"/>`;

    default: // square
      return `<rect x="${f(px)}" y="${f(py)}" width="${f(ms)}" height="${f(ms)}" fill="${fill}"/>`;
  }
}

function renderFinderPattern(
  px: number,
  py: number,
  ms: number,
  squareStyle: CornerSquareStyle,
  dotStyle: CornerDotStyle,
  fg: string,
  bg: string,
): string {
  const outer = ms * 7;
  const mid = ms * 5;
  const inner = ms * 3;
  const midOff = ms;
  const innOff = ms * 2;

  let outerRect: string;
  let midRect: string;

  if (squareStyle === "extra-rounded") {
    const r = outer * 0.18;
    const rm = mid * 0.12;
    outerRect = `<rect x="${f(px)}" y="${f(py)}" width="${f(outer)}" height="${f(outer)}" rx="${f(r)}" fill="${fg}"/>`;
    midRect = `<rect x="${f(px + midOff)}" y="${f(py + midOff)}" width="${f(mid)}" height="${f(mid)}" rx="${f(rm)}" fill="${bg}"/>`;
  } else if (squareStyle === "dot") {
    outerRect = `<circle cx="${f(px + outer / 2)}" cy="${f(py + outer / 2)}" r="${f(outer / 2)}" fill="${fg}"/>`;
    midRect = `<circle cx="${f(px + outer / 2)}" cy="${f(py + outer / 2)}" r="${f(mid / 2)}" fill="${bg}"/>`;
  } else {
    outerRect = `<rect x="${f(px)}" y="${f(py)}" width="${f(outer)}" height="${f(outer)}" fill="${fg}"/>`;
    midRect = `<rect x="${f(px + midOff)}" y="${f(py + midOff)}" width="${f(mid)}" height="${f(mid)}" fill="${bg}"/>`;
  }

  let innerDot: string;
  const icx = px + innOff + inner / 2;
  const icy = py + innOff + inner / 2;

  if (dotStyle === "dot") {
    innerDot = `<circle cx="${f(icx)}" cy="${f(icy)}" r="${f(inner / 2)}" fill="${fg}"/>`;
  } else {
    innerDot = `<rect x="${f(px + innOff)}" y="${f(py + innOff)}" width="${f(inner)}" height="${f(inner)}" fill="${fg}"/>`;
  }

  return outerRect + midRect + innerDot;
}

export function buildSVG(matrix: number[][], opts: QRConfig): string {
  const n = matrix.length;
  const { size, margin, foreground, background, logo, logoSize, logoRadius } = opts;
  const gradient = opts.useGradient ? opts.gradient : undefined;

  const totalModules = n + margin * 2;
  const ms = size / totalModules; // module size in px

  // --- gradient defs ---
  let defs = "";
  const fillId = gradient ? "qrGrad" : null;
  const fill = fillId ? `url(#${fillId})` : foreground;

  if (gradient) {
    if (gradient.type === "radial") {
      defs = `<defs><radialGradient id="qrGrad" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="${gradient.colors[0]}"/>
        <stop offset="100%" stop-color="${gradient.colors[1]}"/>
      </radialGradient></defs>`;
    } else {
      const rot = gradient.rotation ?? 0;
      const rad = (rot * Math.PI) / 180;
      const x2 = 50 + 50 * Math.cos(rad);
      const y2 = 50 + 50 * Math.sin(rad);
      defs = `<defs><linearGradient id="qrGrad" x1="0%" y1="0%" x2="${f(x2)}%" y2="${f(y2)}%">
        <stop offset="0%" stop-color="${gradient.colors[0]}"/>
        <stop offset="100%" stop-color="${gradient.colors[1]}"/>
      </linearGradient></defs>`;
    }
  }

  // --- data modules ---
  let dataSvg = "";
  for (let row = 0; row < n; row++) {
    for (let col = 0; col < n; col++) {
      if (isInFinderZone(row, col, n)) continue;
      if (matrix[row]?.[col]) {
        const px = (col + margin) * ms;
        const py = (row + margin) * ms;
        dataSvg += renderDataDot(px, py, ms, opts.dotStyle, fill);
      }
    }
  }

  // --- finder patterns ---
  const finderOrigins = [
    { row: 0, col: 0 },
    { row: 0, col: n - 7 },
    { row: n - 7, col: 0 },
  ];

  let finderSvg = "";
  for (const { row, col } of finderOrigins) {
    const px = (col + margin) * ms;
    const py = (row + margin) * ms;
    finderSvg += renderFinderPattern(
      px, py, ms,
      opts.cornerSquareStyle,
      opts.cornerDotStyle,
      fill === `url(#qrGrad)` ? foreground : fill,
      background,
    );
  }

  // Use gradient for finder only when gradient type is linear (looks better)
  if (gradient && gradient.type === "linear") {
    finderSvg = "";
    for (const { row, col } of finderOrigins) {
      const px = (col + margin) * ms;
      const py = (row + margin) * ms;
      finderSvg += renderFinderPattern(px, py, ms, opts.cornerSquareStyle, opts.cornerDotStyle, fill, background);
    }
  }

  // --- logo ---
  let logoSvg = "";
  if (logo) {
    const lSize = size * (logoSize / 100);
    const padding = lSize * 0.18;
    const bgW = lSize + padding * 2;
    const bgX = (size - bgW) / 2;
    const bgY = (size - bgW) / 2;
    const lx = (size - lSize) / 2;
    const ly = (size - lSize) / 2;
    const rr = (bgW * logoRadius) / 100;

    logoSvg = `
    <rect x="${f(bgX)}" y="${f(bgY)}" width="${f(bgW)}" height="${f(bgW)}" rx="${f(rr)}" fill="${background}"/>
    <image href="${logo}" x="${f(lx)}" y="${f(ly)}" width="${f(lSize)}" height="${f(lSize)}" preserveAspectRatio="xMidYMid meet"/>`;
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" shape-rendering="crispEdges">
  ${defs}
  <rect width="${size}" height="${size}" fill="${background}"/>
  ${dataSvg}
  ${finderSvg}${logoSvg}
</svg>`;
}
