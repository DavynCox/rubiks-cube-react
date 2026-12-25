export const Control = ({ color, onClick }) => {
  return (
    <div>
      <span>{color}</span>
      <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
        <button onClick={() => onClick("clockwise")}>Clockwise</button>
        <button onClick={() => onClick("counter-clockwise")}>
          Counter-clockwise
        </button>
      </div>
    </div>
  );
};
