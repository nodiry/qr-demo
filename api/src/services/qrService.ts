import QRCode from "qrcode";
import type { QROptions } from "../types/index.ts";
import { buildSVG } from "../utils/svgRenderer.ts";

export async function generateQRSVG(opts: QROptions): Promise<string> {
  const qr = QRCode.create(opts.text, {
    errorCorrectionLevel: opts.errorCorrection,
  });

  const n = qr.modules.size;
  const data = qr.modules.data;

  // Build 2D matrix (1 = dark, 0 = light)
  const matrix: number[][] = [];
  for (let row = 0; row < n; row++) {
    const rowData: number[] = [];
    for (let col = 0; col < n; col++) {
      rowData.push(data[row * n + col] ? 1 : 0);
    }
    matrix.push(rowData);
  }

  return buildSVG(matrix, opts);
}
