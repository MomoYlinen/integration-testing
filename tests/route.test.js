const request = require("supertest");
const app = require("../app");

describe("POST /api/hex-to-rgb", () => {
  test("returns rgb for a valid hex", async () => {
    const res = await request(app)
      .post("/api/hex-to-rgb")
      .send({ hex: "#2626ab" });

    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ r: 38, g: 38, b: 171 });
  });

  test("returns 400 for invalid hex", async () => {
    const res = await request(app)
      .post("/api/hex-to-rgb")
      .send({ hex: "xxx" });

    expect(res.statusCode).toBe(400);
    expect(res.body).toEqual({ error: "Invalid hex value" });
  });
});
