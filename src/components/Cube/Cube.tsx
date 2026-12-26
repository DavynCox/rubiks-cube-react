import { OrbitControls } from "@react-three/drei";
import { Piece } from "./components/Piece/Piece";
import { Canvas } from "@react-three/fiber";

export const Cube = () => {
  return (
    <Canvas>
      <directionalLight position={[0, 0, 2]} intensity={0.5} />
      <ambientLight intensity={0.6} />
      <group position={[0, -2, 0]}>
        {/* Front Face */}
        {/* Top Row */}
        <Piece position={[-1.05, 3.05, 1.05]} pieceId={1} args={[1, 1, 1]} />
        <Piece position={[0, 3.05, 1.05]} pieceId={2} args={[1, 1, 1]} />
        <Piece position={[1.05, 3.05, 1.05]} pieceId={3} args={[1, 1, 1]} />
        {/* Middle Row */}
        <Piece position={[-1.05, 2, 1.05]} pieceId={4} args={[1, 1, 1]} />
        <Piece position={[0, 2, 1.05]} pieceId={5} args={[1, 1, 1]} />
        <Piece position={[1.05, 2, 1.05]} pieceId={6} args={[1, 1, 1]} />
        {/* Bottom Row */}
        <Piece position={[-1.05, 0.95, 1.05]} pieceId={7} args={[1, 1, 1]} />
        <Piece position={[0, 0.95, 1.05]} pieceId={8} args={[1, 1, 1]} />
        <Piece position={[1.05, 0.95, 1.05]} pieceId={9} args={[1, 1, 1]} />

        {/* Middle Face */}
        {/* Top Row */}
        <Piece position={[-1.05, 3.05, 0]} pieceId={10} args={[1, 1, 1]} />
        <Piece position={[0, 3.05, 0]} pieceId={11} args={[1, 1, 1]} />
        <Piece position={[1.05, 3.05, 0]} pieceId={12} args={[1, 1, 1]} />
        {/* Middle Row */}
        <Piece position={[-1.05, 2, 0]} pieceId={13} args={[1, 1, 1]} />
        <Piece position={[0, 2, 0]} pieceId={14} args={[1, 1, 1]} />
        <Piece position={[1.05, 2, 0]} pieceId={15} args={[1, 1, 1]} />
        {/* Bottom Row */}
        <Piece position={[-1.05, 0.95, 0]} pieceId={16} args={[1, 1, 1]} />
        <Piece position={[0, 0.95, 0]} pieceId={17} args={[1, 1, 1]} />
        <Piece position={[1.05, 0.95, 0]} pieceId={18} args={[1, 1, 1]} />

        {/* Back Face */}
        {/* Top Row */}
        <Piece position={[-1.05, 3.05, -1.05]} pieceId={19} args={[1, 1, 1]} />
        <Piece position={[0, 3.05, -1.05]} pieceId={20} args={[1, 1, 1]} />
        <Piece position={[1.05, 3.05, -1.05]} pieceId={21} args={[1, 1, 1]} />
        {/* Middle Row */}
        <Piece position={[-1.05, 2, -1.05]} pieceId={22} args={[1, 1, 1]} />
        <Piece position={[0, 2, -1.05]} pieceId={23} args={[1, 1, 1]} />
        <Piece position={[1.05, 2, -1.05]} pieceId={24} args={[1, 1, 1]} />
        {/* Bottom Row */}
        <Piece position={[-1.05, 0.95, -1.05]} pieceId={25} args={[1, 1, 1]} />
        <Piece position={[0, 0.95, -1.05]} pieceId={26} args={[1, 1, 1]} />
        <Piece position={[1.05, 0.95, -1.05]} pieceId={27} args={[1, 1, 1]} />
      </group>
      <OrbitControls />
    </Canvas>
  );
};
