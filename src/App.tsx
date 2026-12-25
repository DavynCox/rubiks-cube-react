import { Canvas } from "@react-three/fiber";
import "./App.css";
import { OrbitControls } from "@react-three/drei";

const Piece = ({ position, size, color }) => {
  return (
    <mesh position={position}>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
};

function App() {
  return (
    <Canvas>
      <directionalLight position={[0, 0, 2]} intensity={0.5} />
      <ambientLight intensity={0.6} />
      <group position={[0, -1, 0]}>
        <Piece position={[-1, 2, 0]} color="green" size={[1, 1, 1]} />
        <Piece position={[1, 2, 0]} color="hotpink" size={[1, 1, 1]} />
        <Piece position={[-1, 0, 0]} color="orange" size={[1, 1, 1]} />
        <Piece position={[1, 0, 0]} color="red" size={[1, 1, 1]} />
        <OrbitControls />
      </group>
    </Canvas>
  );
}

export default App;
