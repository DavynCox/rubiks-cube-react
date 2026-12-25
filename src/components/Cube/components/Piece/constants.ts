// We are mapping the colors assuming you have White facing towards you and Orange on the top, green to the left
// Starting right, left, top, bottom, front, back
// All rows are left to right
export const PIECE_COLORS: Record<number, string[]> = {
  // Front
  // Top row
  1: ["black", "green", "orange", "black", "white", "black"],
  2: ["black", "black", "orange", "black", "white", "black"],
  3: ["blue", "black", "orange", "black", "white", "black"],
  // Middle row
  4: ["black", "green", "black", "black", "white", "black"],
  5: ["black", "black", "black", "black", "white", "black"],
  6: ["blue", "black", "black", "black", "white", "black"],
  // Bottom row
  7: ["black", "green", "black", "red", "white", "black"],
  8: ["black", "black", "black", "red", "white", "black"],
  9: ["blue", "black", "black", "red", "white", "black"],

  // Middle
  // Top row
  10: ["black", "green", "orange", "black", "black", "black"],
  11: ["black", "black", "orange", "black", "black", "black"],
  12: ["blue", "black", "orange", "black", "black", "black"],
  // Middle row
  13: ["black", "green", "black", "black", "black", "black"],
  14: ["black", "black", "black", "black", "black", "black"],
  15: ["blue", "black", "black", "black", "black", "black"],
  // Bottom row
  16: ["black", "green", "black", "red", "black", "black"],
  17: ["black", "black", "black", "red", "black", "black"],
  18: ["blue", "black", "black", "red", "black", "black"],

  // Back
  // Top row
  19: ["black", "green", "orange", "black", "black", "yellow"],
  20: ["black", "black", "orange", "black", "black", "yellow"],
  21: ["blue", "black", "orange", "black", "black", "yellow"],
  // Middle row
  22: ["black", "green", "black", "black", "black", "yellow"],
  23: ["black", "black", "black", "black", "black", "yellow"],
  24: ["blue", "black", "black", "black", "black", "yellow"],
  // Bottom row
  25: ["black", "green", "black", "red", "black", "yellow"],
  26: ["black", "black", "black", "red", "black", "yellow"],
  27: ["blue", "black", "black", "red", "black", "yellow"],
};
