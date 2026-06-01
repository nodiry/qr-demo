import type {
  QROptions,
  DotStyle,
  CornerSquareStyle,
  CornerDotStyle,
  ErrorCorrectionLevel,
  GradientOptions,
} from "../types/index.ts";

const DOT_STYLES: DotStyle[] = ["square", "rounded", "dots", "extra-rounded", "classy"];
const CORNER_SQUARE_STYLES: CornerSquareStyle[] = ["square", "extra-rounded", "dot"];
const CORNER_DOT_STYLES: CornerDotStyle[] = ["square", "dot"];
const ERROR_LEVELS: ErrorCorrectionLevel[] = ["L", "M", "Q", "H"];
const HEX_COLOR = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

function isHexColor(v: unknown): v is string {
  return typeof v === "string" && HEX_COLOR.test(v);
}

function isOneOf<T>(val: unknown, options: T[]): val is T {
  return options.includes(val as T);
}

function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}

export function parseQROptions(body: unknown): QROptions {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw new ValidationError("Request body must be a JSON object");
  }

  const b = body as Record<string, unknown>;

  if (typeof b["text"] !== "string" || b["text"].trim() === "") {
    throw new ValidationError("`text` is required and must be a non-empty string");
  }
  const text = b["text"].trim();
  if (text.length > 4296) {
    throw new ValidationError("`text` exceeds the maximum QR code capacity (4296 characters)");
  }

  const size = b["size"] !== undefined ? clamp(Number(b["size"]), 100, 2000) : 400;
  if (!Number.isFinite(size)) throw new ValidationError("`size` must be a number");

  const foreground = isHexColor(b["foreground"]) ? b["foreground"] : "#000000";
  const background = isHexColor(b["background"]) ? b["background"] : "#ffffff";

  const errorCorrection = isOneOf(b["errorCorrection"], ERROR_LEVELS)
    ? b["errorCorrection"]
    : "H";

  const dotStyle = isOneOf(b["dotStyle"], DOT_STYLES) ? b["dotStyle"] : "square";
  const cornerSquareStyle = isOneOf(b["cornerSquareStyle"], CORNER_SQUARE_STYLES)
    ? b["cornerSquareStyle"]
    : "square";
  const cornerDotStyle = isOneOf(b["cornerDotStyle"], CORNER_DOT_STYLES)
    ? b["cornerDotStyle"]
    : "square";

  const margin = b["margin"] !== undefined ? clamp(Number(b["margin"]), 0, 10) : 2;

  let logo: string | undefined;
  if (typeof b["logo"] === "string" && b["logo"].startsWith("data:image/")) {
    logo = b["logo"];
    if (logo.length > 2_000_000) {
      throw new ValidationError("Logo image must be smaller than 2 MB");
    }
  }

  const logoSize = b["logoSize"] !== undefined ? clamp(Number(b["logoSize"]), 5, 40) : 22;
  const logoRadius = b["logoRadius"] !== undefined ? clamp(Number(b["logoRadius"]), 0, 50) : 12;

  let gradient: GradientOptions | undefined;
  if (b["gradient"] && typeof b["gradient"] === "object" && !Array.isArray(b["gradient"])) {
    const g = b["gradient"] as Record<string, unknown>;
    if (
      (g["type"] === "linear" || g["type"] === "radial") &&
      Array.isArray(g["colors"]) &&
      g["colors"].length === 2 &&
      isHexColor(g["colors"][0]) &&
      isHexColor(g["colors"][1])
    ) {
      gradient = {
        type: g["type"],
        colors: [g["colors"][0] as string, g["colors"][1] as string],
        rotation: typeof g["rotation"] === "number" ? g["rotation"] : 0,
      };
    }
  }

  return {
    text,
    size,
    foreground,
    background,
    errorCorrection,
    dotStyle,
    cornerSquareStyle,
    cornerDotStyle,
    margin,
    logo,
    logoSize,
    logoRadius,
    gradient,
  };
}

export class ValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ValidationError";
  }
}
