import { Canvas } from "@react-three/fiber";
import "./App.css";
import { ControlPanel } from "./components/ControlPanel/ControlPanel";
import { Cube } from "./components/Cube/Cube";
import { OrbitControls } from "@react-three/drei";

function App() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div style={{ height: "80vh", width: "100%" }}>
        <Canvas>
          <directionalLight position={[0, 0, 2]} intensity={0.5} />
          <ambientLight intensity={0.6} />
          <Cube />
          <OrbitControls />
        </Canvas>
      </div>
      <div
        style={{
          width: "100%",
          height: "20vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <ControlPanel />
      </div>
    </div>
  );
}

export default App;
