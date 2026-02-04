const hexToRgb = require("../hexToRgb");

describe("hexToRgb", () => {
  test("converts a valid hex string", () => {
    const result = hexToRgb("#2626ab");
    expect(result).toEqual({ r: 38, g: 38, b: 171 });
  });

  test("returns null for invalid hex", () => {
    const result = hexToRgb("xxx");
    expect(result).toBeNull();
  });
});
