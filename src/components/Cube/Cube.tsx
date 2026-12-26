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
        <Piece position={[-1.05, 3.05, 1.05]} pieceId={1} />
        <Piece position={[0, 3.05, 1.05]} pieceId={2} />
        <Piece position={[1.05, 3.05, 1.05]} pieceId={3} />
        {/* Middle Row */}
        <Piece position={[-1.05, 2, 1.05]} pieceId={4} />
        <Piece position={[0, 2, 1.05]} pieceId={5} />
        <Piece position={[1.05, 2, 1.05]} pieceId={6} />
        {/* Bottom Row */}
        <Piece position={[-1.05, 0.95, 1.05]} pieceId={7} />
        <Piece position={[0, 0.95, 1.05]} pieceId={8} />
        <Piece position={[1.05, 0.95, 1.05]} pieceId={9} />

        {/* Middle Face */}
        {/* Top Row */}
        <Piece position={[-1.05, 3.05, 0]} pieceId={10} />
        <Piece position={[0, 3.05, 0]} pieceId={11} />
        <Piece position={[1.05, 3.05, 0]} pieceId={12} />
        {/* Middle Row */}
        <Piece position={[-1.05, 2, 0]} pieceId={13} />
        <Piece position={[0, 2, 0]} pieceId={14} />
        <Piece position={[1.05, 2, 0]} pieceId={15} />
        {/* Bottom Row */}
        <Piece position={[-1.05, 0.95, 0]} pieceId={16} />
        <Piece position={[0, 0.95, 0]} pieceId={17} />
        <Piece position={[1.05, 0.95, 0]} pieceId={18} />

        {/* Back Face */}
        {/* Top Row */}
        <Piece position={[-1.05, 3.05, -1.05]} pieceId={19} />
        <Piece position={[0, 3.05, -1.05]} pieceId={20} />
        <Piece position={[1.05, 3.05, -1.05]} pieceId={21} />
        {/* Middle Row */}
        <Piece position={[-1.05, 2, -1.05]} pieceId={22} />
        <Piece position={[0, 2, -1.05]} pieceId={23} />
        <Piece position={[1.05, 2, -1.05]} pieceId={24} />
        {/* Bottom Row */}
        <Piece position={[-1.05, 0.95, -1.05]} pieceId={25} />
        <Piece position={[0, 0.95, -1.05]} pieceId={26} />
        <Piece position={[1.05, 0.95, -1.05]} pieceId={27} />
      </group>
      <OrbitControls />
    </Canvas>
  );
};
