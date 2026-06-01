import { parseQROptions, ValidationError } from "../utils/validation.ts";
import { generateQRSVG } from "../services/qrService.ts";
import type { QRResponse, ErrorResponse } from "../types/index.ts";

export async function handleQRGenerate(req: Request): Promise<Response> {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return json<ErrorResponse>({ error: "Invalid JSON body" }, 400);
  }

  let opts;
  try {
    opts = parseQROptions(body);
  } catch (err) {
    if (err instanceof ValidationError) {
      return json<ErrorResponse>({ error: err.message }, 422);
    }
    return json<ErrorResponse>({ error: "Invalid request" }, 400);
  }

  try {
    const svg = await generateQRSVG(opts);
    return json<QRResponse>({ svg }, 200);
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Unknown error";
    return json<ErrorResponse>({ error: "QR generation failed", details: msg }, 500);
  }
}

function json<T>(data: T, status: number): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}
