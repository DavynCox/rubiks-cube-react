import { OrbitControls } from "@react-three/drei";
import { Piece } from "./components/Piece/Piece";
import { Canvas } from "@react-three/fiber";

export const Cube = () => {
  return (
    <Canvas>
      <directionalLight position={[0, 0, 2]} intensity={0.5} />
      <ambientLight intensity={0.6} />
      <group position={[0, -2, 0]}>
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
        <group position={[0, 0, 0]}>
          <group position={[0, 1.05, 0]}>
            <Piece position={[-1.05, 2, 0]} pieceId={10} args={[1, 1, 1]} />
            <Piece position={[0, 2, 0]} pieceId={11} args={[1, 1, 1]} />
            <Piece position={[1.05, 2, 0]} pieceId={12} args={[1, 1, 1]} />
          </group>
          <group position={[0, 0, 0]}>
            <Piece position={[-1.05, 2, 0]} pieceId={13} args={[1, 1, 1]} />
            <Piece position={[0, 2, 0]} pieceId={14} args={[1, 1, 1]} />
            <Piece position={[1.05, 2, 0]} pieceId={15} args={[1, 1, 1]} />
          </group>
          <group position={[0, -1.05, 0]}>
            <Piece position={[-1.05, 2, 0]} pieceId={16} args={[1, 1, 1]} />
            <Piece position={[0, 2, 0]} pieceId={17} args={[1, 1, 1]} />
            <Piece position={[1.05, 2, 0]} pieceId={18} args={[1, 1, 1]} />
          </group>
        </group>
        {/* Back */}
        <group position={[0, 0, -1.05]}>
          <group position={[0, 1.05, 0]}>
            <Piece position={[-1.05, 2, 0]} pieceId={19} args={[1, 1, 1]} />
            <Piece position={[0, 2, 0]} pieceId={20} args={[1, 1, 1]} />
            <Piece position={[1.05, 2, 0]} pieceId={21} args={[1, 1, 1]} />
          </group>
          <group position={[0, 0, 0]}>
            <Piece position={[-1.05, 2, 0]} pieceId={22} args={[1, 1, 1]} />
            <Piece position={[0, 2, 0]} pieceId={23} args={[1, 1, 1]} />
            <Piece position={[1.05, 2, 0]} pieceId={24} args={[1, 1, 1]} />
          </group>
          <group position={[0, -1.05, 0]}>
            <Piece position={[-1.05, 2, 0]} pieceId={25} args={[1, 1, 1]} />
            <Piece position={[0, 2, 0]} pieceId={26} args={[1, 1, 1]} />
            <Piece position={[1.05, 2, 0]} pieceId={27} args={[1, 1, 1]} />
          </group>
        </group>
      </group>
      <OrbitControls />
    </Canvas>
  );
};
