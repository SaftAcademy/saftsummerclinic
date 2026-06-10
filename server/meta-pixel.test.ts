import { describe, expect, it } from "vitest";

describe("Meta Pixel Configuration", () => {
  it("should have VITE_META_PIXEL_ID environment variable set", () => {
    const pixelId = process.env.VITE_META_PIXEL_ID;
    expect(pixelId).toBeDefined();
    expect(pixelId).toBe("1011792451805859");
    expect(pixelId).toMatch(/^\d+$/); // Debe ser solo números
  });

  it("should have valid Meta Pixel ID format", () => {
    const pixelId = process.env.VITE_META_PIXEL_ID;
    expect(pixelId).toMatch(/^\d{13,16}$/); // Meta Pixel IDs tienen 13-16 dígitos
  });
});
