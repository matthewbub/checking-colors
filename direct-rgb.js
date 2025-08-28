function hexToRGB(hex) {
  return [
    parseInt(hex.slice(1, 3), 16),
    parseInt(hex.slice(3, 5), 16),
    parseInt(hex.slice(5, 7), 16),
  ];
}

function rgbToHex(r, g, b) {
  return (
    "#" +
    [r, g, b]
      .map((x) => x.toString(16).padStart(2, "0"))
      .join("")
      .toUpperCase()
  );
}

function lightenRGB(hex, factor) {
  let [r, g, b] = hexToRGB(hex);
  r = Math.round(r + (255 - r) * factor);
  g = Math.round(g + (255 - g) * factor);
  b = Math.round(b + (255 - b) * factor);
  return rgbToHex(r, g, b);
}

function darkenRGB(hex, factor) {
  let [r, g, b] = hexToRGB(hex);
  r = Math.round(r * (1 - factor));
  g = Math.round(g * (1 - factor));
  b = Math.round(b * (1 - factor));
  return rgbToHex(r, g, b);
}

// Example (factor = 0.2 means 20%)
console.log(lightenRGB("#3498db", 0.2)); // lighter blue
console.log(darkenRGB("#3498db", 0.2)); // darker blue
