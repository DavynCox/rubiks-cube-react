import { ARRAY_NUMBER_COLOR } from "./constants";
import type { ArrayPanelProps } from "./types";

export const ArrayPanel = (props: ArrayPanelProps) => {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        backgroundColor: "#7d7e82",
        padding: "1rem",
      }}
    >
      <h5 style={{ marginBottom: "0.5rem" }}>Piece Array</h5>
      <div style={{ display: "flex", gap: "0.75rem", fontSize: "42px" }}>
        <span>{"["}</span>
        {props.array.map((item) => (
          <span key={item} style={{ color: ARRAY_NUMBER_COLOR[item] }}>
            {item}
          </span>
        ))}
        <span>{"]"}</span>
      </div>
    </div>
  );
};
