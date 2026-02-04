const express = require("express");
const hexToRgb = require("./hexToRgb");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "This is hex-to-rgb API. The correct endpoint is /api/hex-to-rgb" });
});

app.post("/api/hex-to-rgb", (req, res) => {
  const hex = req.body && req.body.hex;
  const rgb = hexToRgb(hex);

  if (!rgb) {
    return res.status(400).json({ error: "Invalid hex value" });
  }

  res.json(rgb);
});

module.exports = app;
