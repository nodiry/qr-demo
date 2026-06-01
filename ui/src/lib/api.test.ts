import { describe, it, expect, vi, afterEach } from "vitest";
import { generateQR, checkHealth } from "./api";
import { DEFAULT_CONFIG } from "@/types/index";

afterEach(() => vi.restoreAllMocks());

describe("generateQR", () => {
  it("calls POST /api/qr and returns svg", async () => {
    const mockSvg = "<svg>...</svg>";
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ svg: mockSvg }),
      }),
    );

    const result = await generateQR({ ...DEFAULT_CONFIG, text: "https://example.com" });
    expect(result.svg).toBe(mockSvg);
    expect(vi.mocked(fetch)).toHaveBeenCalledWith(
      expect.stringContaining("/api/qr"),
      expect.objectContaining({ method: "POST" }),
    );
  });

  it("throws when response is not ok", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
        status: 422,
        json: async () => ({ error: "Invalid text" }),
      }),
    );

    await expect(
      generateQR({ ...DEFAULT_CONFIG, text: "x" }),
    ).rejects.toThrow("Invalid text");
  });

  it("omits gradient when useGradient is false", async () => {
    let capturedBody: string | null = null;
    vi.stubGlobal(
      "fetch",
      vi.fn().mockImplementation((_url: string, opts: RequestInit) => {
        capturedBody = opts.body as string;
        return Promise.resolve({ ok: true, json: async () => ({ svg: "" }) });
      }),
    );

    await generateQR({ ...DEFAULT_CONFIG, text: "hi", useGradient: false });
    const parsed = JSON.parse(capturedBody!);
    expect(parsed.gradient).toBeUndefined();
  });

  it("includes gradient when useGradient is true", async () => {
    let capturedBody: string | null = null;
    vi.stubGlobal(
      "fetch",
      vi.fn().mockImplementation((_url: string, opts: RequestInit) => {
        capturedBody = opts.body as string;
        return Promise.resolve({ ok: true, json: async () => ({ svg: "" }) });
      }),
    );

    await generateQR({
      ...DEFAULT_CONFIG,
      text: "hi",
      useGradient: true,
      gradient: { type: "linear", colors: ["#000", "#fff"], rotation: 45 },
    });
    const parsed = JSON.parse(capturedBody!);
    expect(parsed.gradient).toBeDefined();
    expect(parsed.gradient.colors).toEqual(["#000", "#fff"]);
  });
});

describe("checkHealth", () => {
  it("returns true when API is healthy", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true }));
    expect(await checkHealth()).toBe(true);
  });

  it("returns false when fetch throws", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("Network error")));
    expect(await checkHealth()).toBe(false);
  });
});
