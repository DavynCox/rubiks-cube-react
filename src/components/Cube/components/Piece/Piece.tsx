import { PIECE_COLORS } from "./constants";
import type { PieceProps } from "./types";
import { Text } from "@react-three/drei";

export const Piece = ({ position, pieceId }: PieceProps) => {
  const colors = PIECE_COLORS[pieceId];
  return (
    <mesh position={position}>
      <boxGeometry args={[1, 1, 1]} />
      <meshBasicMaterial attach="material-0" color={colors[0]} />
      <meshBasicMaterial attach="material-1" color={colors[1]} />
      <meshBasicMaterial attach="material-2" color={colors[2]} />
      <meshBasicMaterial attach="material-3" color={colors[3]} />
      <meshBasicMaterial attach="material-4" color={colors[4]} />
      <meshBasicMaterial attach="material-5" color={colors[5]} />
      {/* Text that shows the cube numbers, we should consider a flag or deleting. */}
      {/* Front Face (+Z) */}
      <Text
        position={[0, 0, 0.501]}
        fontSize={0.2}
        color="black"
        anchorX="center"
        anchorY="middle"
      >
        {pieceId}
      </Text>
      {/* Back Face (-Z) */}
      <Text
        position={[0, 0, -0.51]}
        fontSize={0.2}
        color="black"
        anchorX="center"
        anchorY="middle"
        rotation={[0, Math.PI, 0]}
      >
        {pieceId}
      </Text>
      {/* Top Face (+Y) */}
      <Text
        position={[0, 0.51, 0]}
        fontSize={0.2}
        color="black"
        anchorX="center"
        anchorY="middle"
        rotation={[300, 0, 0]}
      >
        {pieceId}
      </Text>
      {/* Bottom Face (-Y) */}
      <Text
        position={[0, -0.51, 0]}
        fontSize={0.2}
        color="black"
        anchorX="center"
        anchorY="middle"
        rotation={[300, Math.PI, Math.PI]}
      >
        {pieceId}
      </Text>
      {/* Right Face (+X) */}
      <Text
        position={[0.51, 0, 0]}
        fontSize={0.2}
        color="black"
        anchorX="center"
        anchorY="middle"
        rotation={[0, -300, 0]}
      >
        {pieceId}
      </Text>
      {/* Left Face (-X) */}
      <Text
        position={[-0.51, 0, 0]}
        fontSize={0.2}
        color="black"
        anchorX="center"
        anchorY="middle"
        rotation={[0, 300, 0]}
      >
        {pieceId}
      </Text>
    </mesh>
  );
};
