function hexToRgb(hex) {
  if (typeof hex !== "string") {
    return null;
  }

  let value = hex.trim();
  if (value.startsWith("#")) {
    value = value.slice(1);
  }

  if (value.length !== 6) {
    return null;
  }

  if (!/^[0-9a-fA-F]+$/.test(value)) {
    return null;
  }

  const r = parseInt(value.slice(0, 2), 16);
  const g = parseInt(value.slice(2, 4), 16);
  const b = parseInt(value.slice(4, 6), 16);

  return { r, g, b };
}

module.exports = hexToRgb;
