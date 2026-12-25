import { Canvas } from "@react-three/fiber";
import "./App.css";
import { OrbitControls } from "@react-three/drei";
import { Cube } from "./components/Cube/Cube";

function App() {
  return (
    <Canvas>
      <directionalLight position={[0, 0, 2]} intensity={0.5} />
      <ambientLight intensity={0.6} />
      <Cube />
      <OrbitControls />
    </Canvas>
  );
}

export default App;
