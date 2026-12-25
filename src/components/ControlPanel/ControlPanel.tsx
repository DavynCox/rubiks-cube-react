import { Control } from "./Control";

export const ControlPanel = () => {
  return (
    <div
      style={{
        backgroundColor: "white",
        width: "95%",
        borderRadius: "8px",
        padding: "1rem",
      }}
    >
      <h3>Control Panel</h3>
      <div
        style={{
          marginTop: "1rem",
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <Control
          color="White"
          onClick={(direction) => console.log(direction)}
        />
        <Control color="Blue" onClick={(direction) => console.log(direction)} />
        <Control
          color="Green"
          onClick={(direction) => console.log(direction)}
        />
        <Control
          color="Yellow"
          onClick={(direction) => console.log(direction)}
        />
        <Control color="Red" onClick={(direction) => console.log(direction)} />
        <Control
          color="Orange"
          onClick={(direction) => console.log(direction)}
        />
      </div>
    </div>
  );
};
