// We are mapping the colors assuming you have White facing towards you and Orange on the top, green to the left
// Starting right, left, top, bottom, front, back
// All rows are left to right
export const PIECE_COLORS: Record<number, string[]> = {
  // White side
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
};
