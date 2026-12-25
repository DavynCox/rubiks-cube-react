import { Piece } from "./components/Piece/Piece";

export const Cube = () => {
  return (
    <group>
      {/* Front */}
      <group position={[0, 0, 1.05]}>
        <group position={[0, 1.05, 0]}>
          <Piece position={[-1.05, 2, 0]} pieceId={1} args={[1, 1, 1]} />
          <Piece position={[0, 2, 0]} pieceId={1} args={[1, 1, 1]} />
          <Piece position={[1.05, 2, 0]} pieceId={1} args={[1, 1, 1]} />
        </group>
        <group position={[0, 0, 0]}>
          <Piece position={[-1.05, 2, 0]} pieceId={1} args={[1, 1, 1]} />
          <Piece position={[0, 2, 0]} pieceId={1} args={[1, 1, 1]} />
          <Piece position={[1.05, 2, 0]} pieceId={1} args={[1, 1, 1]} />
        </group>
        <group position={[0, -1.05, 0]}>
          <Piece position={[-1.05, 2, 0]} pieceId={1} args={[1, 1, 1]} />
          <Piece position={[0, 2, 0]} pieceId={1} args={[1, 1, 1]} />
          <Piece position={[1.05, 2, 0]} pieceId={1} args={[1, 1, 1]} />
        </group>
      </group>
      {/* Middle */}
      <group>
        <group position={[0, 1.05, 0]}>
          <Piece position={[-1.05, 2, 0]} pieceId={1} args={[1, 1, 1]} />
          <Piece position={[0, 2, 0]} pieceId={1} args={[1, 1, 1]} />
          <Piece position={[1.05, 2, 0]} pieceId={1} args={[1, 1, 1]} />
        </group>
        <group position={[0, 0, 0]}>
          <Piece position={[-1.05, 2, 0]} pieceId={1} args={[1, 1, 1]} />
          <Piece position={[0, 2, 0]} pieceId={1} args={[1, 1, 1]} />
          <Piece position={[1.05, 2, 0]} pieceId={1} args={[1, 1, 1]} />
        </group>
        <group position={[0, -1.05, 0]}>
          <Piece position={[-1.05, 2, 0]} pieceId={1} args={[1, 1, 1]} />
          <Piece position={[0, 2, 0]} pieceId={1} args={[1, 1, 1]} />
          <Piece position={[1.05, 2, 0]} pieceId={1} args={[1, 1, 1]} />
        </group>
      </group>
      {/* Back */}
      <group position={[0, 0, -1.05]}>
        <group position={[0, 1.05, 0]}>
          <Piece position={[-1.05, 2, 0]} pieceId={1} args={[1, 1, 1]} />
          <Piece position={[0, 2, 0]} pieceId={1} args={[1, 1, 1]} />
          <Piece position={[1.05, 2, 0]} pieceId={1} args={[1, 1, 1]} />
        </group>
        <group position={[0, 0, 0]}>
          <Piece position={[-1.05, 2, 0]} pieceId={1} args={[1, 1, 1]} />
          <Piece position={[0, 2, 0]} pieceId={1} args={[1, 1, 1]} />
          <Piece position={[1.05, 2, 0]} pieceId={1} args={[1, 1, 1]} />
        </group>
        <group position={[0, -1.05, 0]}>
          <Piece position={[-1.05, 2, 0]} pieceId={1} args={[1, 1, 1]} />
          <Piece position={[0, 2, 0]} pieceId={1} args={[1, 1, 1]} />
          <Piece position={[1.05, 2, 0]} pieceId={1} args={[1, 1, 1]} />
        </group>
      </group>
    </group>
  );
};
