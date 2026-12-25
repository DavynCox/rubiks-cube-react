import type { ThreeElements } from "@react-three/fiber";

export interface PieceProps {
  pieceId: number;
  position: ThreeElements["mesh"]["position"];
  args: ThreeElements["boxGeometry"]["args"];
}
