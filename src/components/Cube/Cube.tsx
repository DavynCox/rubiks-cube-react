import { Piece } from "./components/Piece/Piece";
import { useFrame } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import JEASINGS from "jeasings";
import * as THREE from "three";
import { rotate } from "./utils";

export const Cube = () => {
  const ref = useRef<THREE.Group>(null);
  const rotationGroup = useRef<THREE.Group>(null);
  // Using useFrame to update the scene on screen using JEASINGS achieves animation.
  useFrame(() => {
    JEASINGS.update();
  });

  // useEffect hook is used for simple keyboard event on press of q
  // try to rotate the back face (x-axis) of the cube.
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      e.stopPropagation();
      // Forward rotation for back face
      if (e.key.toLowerCase() === "q") {
        rotate(ref.current, rotationGroup?.current, "x", -0.5, 1);
      }
      // Reverse rotation for back face
      if (e.key.toLowerCase() === "w") {
        rotate(ref.current, rotationGroup?.current, "x", -0.5, -1);
      }

      // Forward rotation for front face
      if (e.key.toLowerCase() === "e") {
        rotate(ref.current, rotationGroup?.current, "x", +0.5, 1);
      }
      // Reverse rotation for front face
      if (e.key.toLowerCase() === "r") {
        rotate(ref.current, rotationGroup?.current, "x", +0.5, -1);
      }
      // Forward rotation for left face
      if (e.key.toLowerCase() === "a") {
        rotate(ref.current, rotationGroup?.current, "y", -0.5, 1);
      }
      // Reverse rotation for left face
      if (e.key.toLowerCase() === "s") {
        rotate(ref.current, rotationGroup?.current, "y", -0.5, -1);
      }
      // Forward rotation for right face
      if (e.key.toLowerCase() === "d") {
        rotate(ref.current, rotationGroup?.current, "y", 0.5, 1);
      }
      if (e.key.toLowerCase() === "f") {
        rotate(ref.current, rotationGroup?.current, "y", 0.5, -1);
      }
      // Forward rotation for top face
      if (e.key.toLowerCase() === "z") {
        rotate(ref.current, rotationGroup?.current, "z", 0.5, 1);
      }
      if (e.key.toLowerCase() === "x") {
        rotate(ref.current, rotationGroup?.current, "z", 0.5, -1);
      }
      // Forward rotation for bottom face
      if (e.key.toLowerCase() === "c") {
        rotate(ref.current, rotationGroup?.current, "z", -0.5, 1);
      }
      if (e.key.toLowerCase() === "v") {
        rotate(ref.current, rotationGroup?.current, "z", -0.5, -1);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  return (
    <>
      <group position={[0, -2, 0]} ref={ref}>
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
      <group ref={rotationGroup} />
    </>
  );
};
