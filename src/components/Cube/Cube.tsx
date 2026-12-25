import { Piece } from "./components/Piece";

export const Cube = () => {
  return (
    <group position={[0, -1, 0]}>
      <Piece position={[-1, 2, 0]} color="green" size={[1, 1, 1]} />
      <Piece position={[1, 2, 0]} color="hotpink" size={[1, 1, 1]} />
      <Piece position={[-1, 0, 0]} color="orange" size={[1, 1, 1]} />
      <Piece position={[1, 0, 0]} color="red" size={[1, 1, 1]} />
    </group>
  );
};
