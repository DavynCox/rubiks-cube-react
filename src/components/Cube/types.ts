import type { CubeAxis } from "../../types";

export interface CubeProps {
  rotate: (axis: CubeAxis, limit: number, multiplier: number) => void;
}
