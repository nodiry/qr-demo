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

export interface QRConfig {
  text: string;
  size: number;
  foreground: string;
  background: string;
  errorCorrection: ErrorCorrectionLevel;
  dotStyle: DotStyle;
  cornerSquareStyle: CornerSquareStyle;
  cornerDotStyle: CornerDotStyle;
  margin: number;
  logo?: string;
  logoSize: number;
  logoRadius: number;
  gradient?: GradientOptions;
  useGradient: boolean;
}

export const DEFAULT_CONFIG: QRConfig = {
  text: "",
  size: 400,
  foreground: "#000000",
  background: "#ffffff",
  errorCorrection: "H",
  dotStyle: "rounded",
  cornerSquareStyle: "extra-rounded",
  cornerDotStyle: "dot",
  margin: 2,
  logoSize: 22,
  logoRadius: 14,
  useGradient: false,
  gradient: {
    type: "linear",
    colors: ["#818cf8", "#c084fc"],
    rotation: 135,
  },
};
