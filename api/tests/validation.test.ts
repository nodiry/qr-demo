import { describe, it, expect } from "bun:test";
import { parseQROptions, ValidationError } from "../src/utils/validation.ts";

describe("parseQROptions", () => {
  it("accepts a minimal valid request", () => {
    const opts = parseQROptions({ text: "https://example.com" });
    expect(opts.text).toBe("https://example.com");
    expect(opts.size).toBe(400);
    expect(opts.foreground).toBe("#000000");
    expect(opts.background).toBe("#ffffff");
    expect(opts.errorCorrection).toBe("H");
  });

  it("throws ValidationError when text is missing", () => {
    expect(() => parseQROptions({})).toThrow(ValidationError);
  });

  it("throws ValidationError when text is empty", () => {
    expect(() => parseQROptions({ text: "   " })).toThrow(ValidationError);
  });

  it("throws ValidationError when text exceeds 4296 chars", () => {
    expect(() => parseQROptions({ text: "a".repeat(4297) })).toThrow(ValidationError);
  });

  it("throws ValidationError when body is not an object", () => {
    expect(() => parseQROptions("hello")).toThrow(ValidationError);
    expect(() => parseQROptions(null)).toThrow(ValidationError);
    expect(() => parseQROptions([1, 2])).toThrow(ValidationError);
  });

  it("applies defaults for unknown enum values", () => {
    const opts = parseQROptions({ text: "hi", dotStyle: "invalid", errorCorrection: "Z" });
    expect(opts.dotStyle).toBe("square");
    expect(opts.errorCorrection).toBe("H");
  });

  it("accepts valid hex colors", () => {
    const opts = parseQROptions({ text: "hi", foreground: "#1a2b3c", background: "#fff" });
    expect(opts.foreground).toBe("#1a2b3c");
    expect(opts.background).toBe("#fff");
  });

  it("falls back to default for invalid hex colors", () => {
    const opts = parseQROptions({ text: "hi", foreground: "red", background: "blue" });
    expect(opts.foreground).toBe("#000000");
    expect(opts.background).toBe("#ffffff");
  });

  it("clamps size to valid range", () => {
    const tooSmall = parseQROptions({ text: "hi", size: 10 });
    expect(tooSmall.size).toBe(100);

    const tooBig = parseQROptions({ text: "hi", size: 9999 });
    expect(tooBig.size).toBe(2000);
  });

  it("parses valid gradient options", () => {
    const opts = parseQROptions({
      text: "hi",
      gradient: { type: "linear", colors: ["#000", "#fff"], rotation: 90 },
    });
    expect(opts.gradient).toBeDefined();
    expect(opts.gradient?.type).toBe("linear");
    expect(opts.gradient?.colors).toEqual(["#000", "#fff"]);
  });

  it("ignores malformed gradient", () => {
    const opts = parseQROptions({
      text: "hi",
      gradient: { type: "linear", colors: ["notcolor", "#fff"] },
    });
    expect(opts.gradient).toBeUndefined();
  });

  it("rejects oversized logo", () => {
    const bigLogo = "data:image/png;base64," + "A".repeat(2_000_001);
    expect(() => parseQROptions({ text: "hi", logo: bigLogo })).toThrow(ValidationError);
  });
});
