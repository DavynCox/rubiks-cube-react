import { PIECE_COLORS } from "./constants";
import type { PieceProps } from "./types";

export const Piece = ({ position, args, pieceId }: PieceProps) => {
  const colors = PIECE_COLORS[pieceId];
  return (
    <mesh position={position}>
      <boxGeometry args={args} />
      <meshBasicMaterial attach="material-0" color={colors[0]} />
      <meshBasicMaterial attach="material-1" color={colors[1]} />
      <meshBasicMaterial attach="material-2" color={colors[2]} />
      <meshBasicMaterial attach="material-3" color={colors[3]} />
      <meshBasicMaterial attach="material-4" color={colors[4]} />
      <meshBasicMaterial attach="material-5" color={colors[5]} />
    </mesh>
  );
};
