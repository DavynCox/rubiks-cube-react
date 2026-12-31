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

export function mutateArray(moveName: string, array: number[]) {
  switch (moveName) {
    case "greenCW":
      return array;
    case "greenCCW":
      return array;
    case "blueCW":
      return array;
    case "blueCCW":
      return array;
    case "redCW":
      return array;
    case "redCCW":
      return array;
    case "orangeCW":
      return array;
    case "orangeCCW":
      return array;
    case "yellowCW":
      return array;
    case "yellowCCW":
      return array;
    case "whiteCW":
      return array;
    case "whiteCCW":
      return array;
    default:
      return array;
  }
}
