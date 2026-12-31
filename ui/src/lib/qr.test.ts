import { describe, it, expect } from "vitest";
import { generateQR } from "./qr";
import { DEFAULT_CONFIG, type QRConfig } from "@/types/index";

const qr = (config: Partial<QRConfig> = {}) => generateQR({ ...DEFAULT_CONFIG, text: "https://example.com", ...config });

describe("generateQR", () => {
  it("uses the size and colors", () => {
    const svg = qr({ size: 600, foreground: "#112233", background: "#ff0000" });
    expect(svg).toContain('width="600" height="600"');
    expect(svg).toContain('fill="#112233"');
    expect(svg).toContain('fill="#ff0000"');
  });

  it("changes with the text and ignores spaces around it", () => {
    expect(qr({ text: "a" })).not.toBe(qr({ text: "b" }));
    expect(qr({ text: " a " })).toBe(qr({ text: "a" }));
  });

  it("draws every dot and corner style differently", () => {
    const dots = (["square", "rounded", "dots", "extra-rounded", "classy"] as const).map((dotStyle) => qr({ dotStyle }));
    const corners = (["square", "extra-rounded", "dot"] as const).map((cornerSquareStyle) => qr({ cornerSquareStyle }));
    expect(new Set(dots).size).toBe(5);
    expect(new Set(corners).size).toBe(3);
  });

  it("adds the gradient only when it is turned on", () => {
    const gradient = { type: "radial", colors: ["#f093fb", "#f5576c"] } as const;
    expect(qr({ useGradient: true, gradient: { ...gradient, colors: [...gradient.colors] } })).toContain("radialGradient");
    expect(qr({ useGradient: false })).not.toContain("Gradient");
  });

  it("embeds the logo", () => {
    expect(qr({ logo: "data:image/png;base64,iVBORw0KGgo=" })).toContain('href="data:image/png;base64,iVBORw0KGgo="');
  });

  it("throws when the text does not fit", () => {
    expect(() => qr({ text: "x".repeat(1274), errorCorrection: "H" })).toThrow();
    expect(() => qr({ text: "x".repeat(1273), errorCorrection: "H" })).not.toThrow();
  });
});
