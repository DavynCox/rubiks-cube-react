import "./App.css";
import { ControlPanel } from "./components/ControlPanel/ControlPanel";
import { Cube } from "./components/Cube/Cube";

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
        <Cube />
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
