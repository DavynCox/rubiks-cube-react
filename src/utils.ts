import { MOVE_KEY_TO_NAME } from "./constants";
import type { CubeAxis } from "./types";

/* Returns a 1-based array of 27 pieces */
export const buildInitialArray = () => {
  return Array.from({ length: 27 }, (_, i) => i + 1);
};

export const getMoveName = (
  axis: CubeAxis,
  limit: number,
  multiplier: number,
) => {
  const moveKey = `${axis},${limit},${multiplier}`;
  return MOVE_KEY_TO_NAME[moveKey];
};
