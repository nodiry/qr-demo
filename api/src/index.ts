import { handleQRGenerate } from "./routes/qr.ts";
import type { HealthResponse, ErrorResponse } from "./types/index.ts";

const PORT = Number(process.env["PORT"] ?? 3001);
const HOST = process.env["HOST"] ?? "0.0.0.0";
const ALLOWED_ORIGINS = (process.env["ALLOWED_ORIGINS"] ?? "http://localhost:5173")
  .split(",")
  .map((s: string) => s.trim());

function corsHeaders(origin: string | null): Record<string, string> {
  const allowed =
    origin && ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0] ?? "*";
  return {
    "Access-Control-Allow-Origin": allowed,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
  };
}

function json<T>(data: T, status: number, origin: string | null): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
      ...corsHeaders(origin),
    },
  });
}

Bun.serve({
  port: PORT,
  hostname: HOST,

  async fetch(req) {
    const origin = req.headers.get("origin");
    const url = new URL(req.url);
    const method = req.method.toUpperCase();

    // Preflight
    if (method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }

    // Health check
    if (url.pathname === "/api/health" && method === "GET") {
      return json<HealthResponse>(
        { status: "ok", version: "1.0.0", timestamp: new Date().toISOString() },
        200,
        origin,
      );
    }

    // QR generation
    if (url.pathname === "/api/qr" && method === "POST") {
      const res = await handleQRGenerate(req);
      // Attach CORS headers to the route response
      const body = await res.text();
      return new Response(body, {
        status: res.status,
        headers: {
          "Content-Type": res.headers.get("Content-Type") ?? "application/json",
          ...corsHeaders(origin),
        },
      });
    }

    return json<ErrorResponse>({ error: "Not found" }, 404, origin);
  },

  error(err: Error) {
    console.error("[server error]", err);
    return new Response(JSON.stringify({ error: "Internal server error" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  },
});

console.log(`✓ QR Studio API running at http://${HOST}:${PORT}`);
