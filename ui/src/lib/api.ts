import type { QRConfig } from "@/types";

const BASE_URL = import.meta.env["VITE_API_URL"] ?? "http://localhost:3001";

export interface GenerateResult {
  svg: string;
}

export interface ApiError {
  error: string;
  details?: string;
}

export async function generateQR(config: QRConfig): Promise<GenerateResult> {
  const body = {
    text: config.text,
    size: config.size,
    foreground: config.foreground,
    background: config.background,
    errorCorrection: config.errorCorrection,
    dotStyle: config.dotStyle,
    cornerSquareStyle: config.cornerSquareStyle,
    cornerDotStyle: config.cornerDotStyle,
    margin: config.margin,
    logoSize: config.logoSize,
    logoRadius: config.logoRadius,
    ...(config.logo ? { logo: config.logo } : {}),
    ...(config.useGradient && config.gradient ? { gradient: config.gradient } : {}),
  };

  const res = await fetch(`${BASE_URL}/api/qr`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const data = await res.json();

  if (!res.ok) {
    const err = data as ApiError;
    throw new Error(err.error ?? `HTTP ${res.status}`);
  }

  return data as GenerateResult;
}

export async function checkHealth(): Promise<boolean> {
  try {
    const res = await fetch(`${BASE_URL}/api/health`);
    return res.ok;
  } catch {
    return false;
  }
}
