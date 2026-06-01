import { describe, it, expect } from "vitest";
import { svgToDataUrl, cn } from "./utils";

describe("cn", () => {
  it("merges class names", () => {
    expect(cn("a", "b")).toBe("a b");
  });

  it("resolves tailwind conflicts (last wins)", () => {
    expect(cn("px-2 px-4")).toBe("px-4");
  });

  it("handles conditional classes", () => {
    expect(cn("base", false && "never", "end")).toBe("base end");
  });
});

describe("svgToDataUrl", () => {
  it("produces a data URL string", () => {
    const url = svgToDataUrl("<svg></svg>");
    expect(url).toMatch(/^data:image\/svg\+xml;charset=utf-8,/);
  });

  it("encodes special characters", () => {
    const url = svgToDataUrl('<svg fill="#000"></svg>');
    expect(url).not.toContain("#");
  });
});
