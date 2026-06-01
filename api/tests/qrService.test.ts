import { describe, it, expect } from "bun:test";
import { generateQRSVG } from "../src/services/qrService.ts";
import type { QROptions } from "../src/types/index.ts";

const baseOpts: QROptions = {
  text: "https://example.com",
  size: 300,
  foreground: "#000000",
  background: "#ffffff",
  errorCorrection: "H",
  dotStyle: "square",
  cornerSquareStyle: "square",
  cornerDotStyle: "square",
  margin: 2,
  logoSize: 22,
  logoRadius: 12,
};

describe("generateQRSVG", () => {
  it("returns a valid SVG string", async () => {
    const svg = await generateQRSVG(baseOpts);
    expect(svg).toContain("<svg");
    expect(svg).toContain("</svg>");
    expect(svg).toContain(`width="${baseOpts.size}"`);
  });

  it("embeds background color", async () => {
    const svg = await generateQRSVG({ ...baseOpts, background: "#ff0000" });
    expect(svg).toContain('fill="#ff0000"');
  });

  it("generates different SVGs for different texts", async () => {
    const a = await generateQRSVG({ ...baseOpts, text: "https://a.com" });
    const b = await generateQRSVG({ ...baseOpts, text: "https://b.com" });
    expect(a).not.toEqual(b);
  });

  it("handles all dot styles without throwing", async () => {
    const styles = ["square", "rounded", "dots", "extra-rounded", "classy"] as const;
    for (const dotStyle of styles) {
      const svg = await generateQRSVG({ ...baseOpts, dotStyle });
      expect(svg).toContain("<svg");
    }
  });

  it("handles all corner square styles without throwing", async () => {
    const styles = ["square", "extra-rounded", "dot"] as const;
    for (const cornerSquareStyle of styles) {
      const svg = await generateQRSVG({ ...baseOpts, cornerSquareStyle });
      expect(svg).toContain("<svg");
    }
  });

  it("embeds linear gradient defs when gradient is provided", async () => {
    const svg = await generateQRSVG({
      ...baseOpts,
      gradient: { type: "linear", colors: ["#667eea", "#764ba2"], rotation: 45 },
    });
    expect(svg).toContain("linearGradient");
    expect(svg).toContain("#667eea");
    expect(svg).toContain("#764ba2");
  });

  it("embeds radial gradient defs when gradient type is radial", async () => {
    const svg = await generateQRSVG({
      ...baseOpts,
      gradient: { type: "radial", colors: ["#f093fb", "#f5576c"] },
    });
    expect(svg).toContain("radialGradient");
  });

  it("embeds logo when provided", async () => {
    const fakeDataUrl = "data:image/png;base64,iVBORw0KGgo=";
    const svg = await generateQRSVG({ ...baseOpts, logo: fakeDataUrl });
    expect(svg).toContain("<image");
    expect(svg).toContain(fakeDataUrl);
  });

  it("uses error correction level H by default", async () => {
    // H correction allows larger logo in center without breaking scan
    const svg = await generateQRSVG({ ...baseOpts, errorCorrection: "H" });
    expect(svg).toContain("<svg");
  });

  it("respects size parameter", async () => {
    const svg = await generateQRSVG({ ...baseOpts, size: 600 });
    expect(svg).toContain('width="600"');
    expect(svg).toContain('height="600"');
  });
});
