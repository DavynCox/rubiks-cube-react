// right, left, top, bottom, front, back
export const RUBIKS_COLORS: Record<string, string> = {
  blue: "#0407ba",
  green: "#018511",
  orange: "#db6104",
  red: "#9e0702",
  white: "white",
  yellow: "#ba9c04",
  black: "black",
};

export const JEASING_DELAY = 250;

export const YELLOW_CENTER = 23;
export const RED_CENTER = 17;
export const GREEN_CENTER = 13;
export const ORANGE_CENTER = 11;
export const WHITE_CENTER = 5;
export const BLUE_CENTER = 15;

export const MOVE_KEY_TO_NAME: Record<string, string> = {
  // X
  ["x,-0.5,1"]: "greenCW",
  ["x,-0.5,-1"]: "greenCCW",
  ["x,0.5,1"]: "blueCCW",
  ["x,0.5,-1"]: "blueCW",
  // Y
  ["y,-0.5,1"]: "redCW",
  ["y,-0.5,-1"]: "redCCW",
  ["y,0.5,1"]: "orangeCCW",
  ["y,0.5,-1"]: "orangeCW",
  // Z
  ["z,-0.5,1"]: "yellowCW",
  ["z,-0.5,-1"]: "yellowCCW",
  ["z,0.5,1"]: "whiteCCW",
  ["z,0.5,-1"]: "whiteCW",
};
