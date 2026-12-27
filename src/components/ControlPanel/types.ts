export interface ControlProps {
  color: string;
  onClick: (direction: "clockwise" | "counter-clockwise") => void;
}
