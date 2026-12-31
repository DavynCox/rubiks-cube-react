import { Canvas } from "@react-three/fiber";
import "./App.css";
import { Cube } from "./components/Cube/Cube";
import { OrbitControls } from "@react-three/drei";
import { HistoryPanel } from "./components/History/HistoryPanel";
import { ArrayPanel } from "./components/Array/ArrayPanel";
import type { CubeAxis } from "./types";
import { buildInitialArray, getMoveName, mutateArray } from "./utils";
import { useState } from "react";

function App() {
  const [pieceArray, setPieceArray] = useState(buildInitialArray());

  const onRotate = (axis: CubeAxis, limit: number, multiplier: number) => {
    const moveName = getMoveName(axis, limit, multiplier);
    const mutatedPieceAray = mutateArray(moveName, [...pieceArray]);
    setPieceArray(mutatedPieceAray);
    console.log(mutatedPieceAray);
  };

  return (
    <div className="mainContainer">
      <div className="historyAndCubeContainer">
        <div className="historyContainer">
          <HistoryPanel />
        </div>
        <div className="cubeContainer">
          <Canvas>
            <directionalLight position={[0, 0, 2]} intensity={0.5} />
            <ambientLight intensity={0.6} />
            <Cube rotate={onRotate} />
            <OrbitControls />
          </Canvas>
        </div>
      </div>
      <div className="arrayContainer">
        <ArrayPanel array={pieceArray} />
      </div>
    </div>
  );
}

export default App;
