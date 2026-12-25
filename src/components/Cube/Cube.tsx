import { Piece } from "./components/Piece/Piece";

export const Cube = () => {
  return (
    <group>
      {/* Front */}
      <group position={[0, 0, 1.05]}>
        <group position={[0, 1.05, 0]}>
          <Piece position={[-1.05, 2, 0]} pieceId={1} args={[1, 1, 1]} />
          <Piece position={[0, 2, 0]} pieceId={2} args={[1, 1, 1]} />
          <Piece position={[1.05, 2, 0]} pieceId={3} args={[1, 1, 1]} />
        </group>
        <group position={[0, 0, 0]}>
          <Piece position={[-1.05, 2, 0]} pieceId={4} args={[1, 1, 1]} />
          <Piece position={[0, 2, 0]} pieceId={5} args={[1, 1, 1]} />
          <Piece position={[1.05, 2, 0]} pieceId={6} args={[1, 1, 1]} />
        </group>
        <group position={[0, -1.05, 0]}>
          <Piece position={[-1.05, 2, 0]} pieceId={7} args={[1, 1, 1]} />
          <Piece position={[0, 2, 0]} pieceId={8} args={[1, 1, 1]} />
          <Piece position={[1.05, 2, 0]} pieceId={9} args={[1, 1, 1]} />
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
