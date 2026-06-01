export type DotStyle = "square" | "rounded" | "dots" | "extra-rounded" | "classy";
export type CornerSquareStyle = "square" | "extra-rounded" | "dot";
export type CornerDotStyle = "square" | "dot";
export type ErrorCorrectionLevel = "L" | "M" | "Q" | "H";
export type GradientType = "linear" | "radial";

export interface GradientOptions {
  type: GradientType;
  colors: [string, string];
  rotation?: number;
}

export interface QROptions {
  text: string;
  size: number;
  foreground: string;
  background: string;
  errorCorrection: ErrorCorrectionLevel;
  dotStyle: DotStyle;
  cornerSquareStyle: CornerSquareStyle;
  cornerDotStyle: CornerDotStyle;
  margin: number;
  logo?: string | undefined;
  logoSize: number;
  logoRadius: number;
  gradient?: GradientOptions | undefined;
}

export interface QRResponse {
  svg: string;
}

export interface ErrorResponse {
  error: string;
  details?: string;
}

export interface HealthResponse {
  status: "ok";
  version: string;
  timestamp: string;
}
