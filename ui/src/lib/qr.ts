import { create } from "qrcode";
import type { QRConfig } from "@/types/index";
import { buildSVG } from "./svgRenderer";

export function generateQR(config: QRConfig): string {
  const { size, data } = create(config.text.trim(), { errorCorrectionLevel: config.errorCorrection }).modules;
  const matrix = Array.from({ length: size }, (_, row) => Array.from(data.slice(row * size, (row + 1) * size)));
  return buildSVG(matrix, config);
}
