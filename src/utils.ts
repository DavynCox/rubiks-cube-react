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

function mutateArrayGreenCW(array: number[]) {
  const tempArray = [...array];
  array[0] = tempArray[18];
  array[3] = tempArray[9];
  array[6] = tempArray[0];
  array[9] = tempArray[21];
  array[15] = tempArray[3];
  array[18] = tempArray[24];
  array[21] = tempArray[15];
  array[24] = tempArray[6];
  return array;
}

function mutateArrayGreenCCW(array: number[]) {
  const tempArray = [...array];
  array[0] = tempArray[6];
  array[3] = tempArray[15];
  array[6] = tempArray[24];
  array[9] = tempArray[3];
  array[15] = tempArray[21];
  array[18] = tempArray[0];
  array[21] = tempArray[9];
  array[24] = tempArray[18];
  return array;
}

function mutateArrayBlueCW(array: number[]) {
  const tempArray = [...array];
  array[2] = tempArray[8];
  array[5] = tempArray[17];
  array[8] = tempArray[26];
  array[11] = tempArray[5];
  array[17] = tempArray[23];
  array[20] = tempArray[2];
  array[23] = tempArray[11];
  array[26] = tempArray[20];
  return array;
}

function mutateArrayBlueCCW(array: number[]) {
  const tempArray = [...array];
  array[2] = tempArray[20];
  array[5] = tempArray[11];
  array[8] = tempArray[2];
  array[11] = tempArray[23];
  array[17] = tempArray[5];
  array[20] = tempArray[26];
  array[23] = tempArray[17];
  array[26] = tempArray[8];
  return array;
}

function mutateArrayOrangeCW(array: number[]) {
  const tempArray = [...array];
  array[0] = tempArray[2];
  array[1] = tempArray[11];
  array[2] = tempArray[20];
  array[9] = tempArray[1];
  array[11] = tempArray[19];
  array[18] = tempArray[0];
  array[19] = tempArray[9];
  array[20] = tempArray[18];
  return array;
}

function mutateArrayOrangeCCW(array: number[]) {
  const tempArray = [...array];
  array[0] = tempArray[18];
  array[1] = tempArray[9];
  array[2] = tempArray[0];
  array[9] = tempArray[19];
  array[11] = tempArray[1];
  array[18] = tempArray[20];
  array[19] = tempArray[11];
  array[20] = tempArray[2];
  return array;
}

function mutateArrayRedCW(array: number[]) {
  const tempArray = [...array];
  array[6] = tempArray[24];
  array[7] = tempArray[15];
  array[8] = tempArray[6];
  array[15] = tempArray[25];
  array[17] = tempArray[7];
  array[24] = tempArray[26];
  array[25] = tempArray[17];
  array[26] = tempArray[8];
  return array;
}

function mutateArrayRedCCW(array: number[]) {
  const tempArray = [...array];
  array[24] = tempArray[6];
  array[15] = tempArray[7];
  array[6] = tempArray[8];
  array[25] = tempArray[15];
  array[7] = tempArray[17];
  array[26] = tempArray[24];
  array[17] = tempArray[25];
  array[8] = tempArray[26];
  return array;
}

function mutateArrayWhiteCW(array: number[]) {
  const tempArray = [...array];
  array[0] = tempArray[6];
  array[1] = tempArray[3];
  array[2] = tempArray[0];
  array[3] = tempArray[7];
  array[5] = tempArray[1];
  array[6] = tempArray[8];
  array[7] = tempArray[5];
  array[8] = tempArray[2];
  return array;
}

function mutateArrayWhiteCCW(array: number[]) {
  const tempArray = [...array];
  array[6] = tempArray[0];
  array[3] = tempArray[1];
  array[0] = tempArray[2];
  array[7] = tempArray[3];
  array[1] = tempArray[5];
  array[8] = tempArray[6];
  array[5] = tempArray[7];
  array[2] = tempArray[8];
  return array;
}

function mutateArrayYellowCW(array: number[]) {
  const tempArray = [...array];
  array[18] = tempArray[20];
  array[19] = tempArray[23];
  array[20] = tempArray[26];
  array[21] = tempArray[19];
  array[23] = tempArray[25];
  array[24] = tempArray[18];
  array[25] = tempArray[21];
  array[26] = tempArray[24];
  return array;
}

function mutateArrayYellowCCW(array: number[]) {
  const tempArray = [...array];
  array[20] = tempArray[18];
  array[23] = tempArray[19];
  array[26] = tempArray[20];
  array[19] = tempArray[21];
  array[25] = tempArray[23];
  array[18] = tempArray[24];
  array[21] = tempArray[25];
  array[24] = tempArray[26];
  return array;
}

export function mutateArray(moveName: string, array: number[]) {
  switch (moveName) {
    case "greenCW":
      return mutateArrayGreenCW(array);
    case "greenCCW":
      return mutateArrayGreenCCW(array);
    case "blueCW":
      return mutateArrayBlueCW(array);
    case "blueCCW":
      return mutateArrayBlueCCW(array);
    case "redCW":
      return mutateArrayRedCW(array);
    case "redCCW":
      return mutateArrayRedCCW(array);
    case "orangeCW":
      return mutateArrayOrangeCW(array);
    case "orangeCCW":
      return mutateArrayOrangeCCW(array);
    case "yellowCW":
      return mutateArrayYellowCW(array);
    case "yellowCCW":
      return mutateArrayYellowCCW(array);
    case "whiteCW":
      return mutateArrayWhiteCW(array);
    case "whiteCCW":
      return mutateArrayWhiteCCW(array);
    default:
      return array;
  }
}
