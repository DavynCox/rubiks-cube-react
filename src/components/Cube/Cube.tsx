import { Piece } from "./components/Piece/Piece";
import { useFrame } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import JEASINGS from "jeasings";
import * as THREE from "three";
import { awaitJEasing, getRandomInt, rotate } from "./utils";
import type { CubeProps } from "./types";
import type { CubeAxis } from "../../types";

export const Cube = (props: CubeProps) => {
  const ref = useRef<THREE.Group>(null);
  const rotationGroup = useRef<THREE.Group>(null);
  // Using useFrame to update the scene on screen using JEASINGS achieves animation.
  useFrame(() => {
    JEASINGS.update();
  });

  const [isScrambling, setIsScrambling] = useState(false);

  function rotateFace(axis: CubeAxis, limit: number, multiplier: number) {
    if (!ref.current || !rotationGroup?.current || JEASINGS.getLength()) return;
    rotate(ref.current, rotationGroup?.current, axis, limit, multiplier);
    props.rotate(axis, limit, multiplier);
  }

  // Exremely basic scrambling function, does between 5 and 15 moves
  // Does not currently ensure each subsequent move is not a copy of a prior move
  async function scrambleCube() {
    setIsScrambling(true);
    const moves = getRandomInt(5, 15);
    for (let i = 0; i < moves; i++) {
      const r1 = getRandomInt(0, 1);
      const r2 = getRandomInt(0, 1);
      const r3 = getRandomInt(0, 2);
      const limit = r1 ? +0.5 : -0.5;
      const multiplier = r2 ? 1 : -1;
      const axis = r3 === 2 ? "x" : r3 === 1 ? "y" : "z";
      await awaitJEasing();
      rotateFace(axis, limit, multiplier);
    }
    setIsScrambling(false);
  }

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      e.stopPropagation();
      if (isScrambling) return;
      // Forward rotation for back face
      if (e.key.toLowerCase() === "q") {
        rotateFace("x", -0.5, 1);
      }
      // Reverse rotation for back face
      if (e.key.toLowerCase() === "w") {
        rotateFace("x", -0.5, -1);
      }
      // Forward rotation for front face
      if (e.key.toLowerCase() === "e") {
        rotateFace("x", +0.5, 1);
      }
      // Reverse rotation for front face
      if (e.key.toLowerCase() === "r") {
        rotateFace("x", +0.5, -1);
      }
      // Forward rotation for left face
      if (e.key.toLowerCase() === "a") {
        rotateFace("y", -0.5, 1);
      }
      // Reverse rotation for left face
      if (e.key.toLowerCase() === "s") {
        rotateFace("y", -0.5, -1);
      }
      // Forward rotation for right face
      if (e.key.toLowerCase() === "d") {
        rotateFace("y", 0.5, 1);
      }
      if (e.key.toLowerCase() === "f") {
        rotateFace("y", 0.5, -1);
      }
      // Forward rotation for top face
      if (e.key.toLowerCase() === "z") {
        rotateFace("z", 0.5, 1);
      }
      if (e.key.toLowerCase() === "x") {
        rotateFace("z", 0.5, -1);
      }
      // Forward rotation for bottom face
      if (e.key.toLowerCase() === "c") {
        rotateFace("z", -0.5, 1);
      }
      if (e.key.toLowerCase() === "v") {
        rotateFace("z", -0.5, -1);
      }
      if (e.metaKey && e.key.toLowerCase() === "k") {
        e.preventDefault(); // Prevents default browser behavior (e.g., focusing the search bar)
        scrambleCube();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  return (
    <>
      <group ref={ref}>
        {/* Front Face */}
        {/* Top Row */}
        <Piece position={[-1.05, 1.05, 1.05]} pieceId={1} />
        <Piece position={[0, 1.05, 1.05]} pieceId={2} />
        <Piece position={[1.05, 1.05, 1.05]} pieceId={3} />
        {/* Middle Row */}
        <Piece position={[-1.05, 0, 1.05]} pieceId={4} />
        <Piece position={[0, 0, 1.05]} pieceId={5} />
        <Piece position={[1.05, 0, 1.05]} pieceId={6} />
        {/* Bottom Row */}
        <Piece position={[-1.05, -1.05, 1.05]} pieceId={7} />
        <Piece position={[0, -1.05, 1.05]} pieceId={8} />
        <Piece position={[1.05, -1.05, 1.05]} pieceId={9} />

        {/* Middle Face */}
        {/* Top Row */}
        <Piece position={[-1.05, 1.05, 0]} pieceId={10} />
        <Piece position={[0, 1.05, 0]} pieceId={11} />
        <Piece position={[1.05, 1.05, 0]} pieceId={12} />
        {/* Middle Row */}
        <Piece position={[-1.05, 0, 0]} pieceId={13} />
        <Piece position={[0, 0, 0]} pieceId={14} />
        <Piece position={[1.05, 0, 0]} pieceId={15} />
        {/* Bottom Row */}
        <Piece position={[-1.05, -1.05, 0]} pieceId={16} />
        <Piece position={[0, -1.05, 0]} pieceId={17} />
        <Piece position={[1.05, -1.05, 0]} pieceId={18} />

        {/* Back Face */}
        {/* Top Row */}
        <Piece position={[-1.05, 1.05, -1.05]} pieceId={19} />
        <Piece position={[0, 1.05, -1.05]} pieceId={20} />
        <Piece position={[1.05, 1.05, -1.05]} pieceId={21} />
        {/* Middle Row */}
        <Piece position={[-1.05, 0, -1.05]} pieceId={22} />
        <Piece position={[0, 0, -1.05]} pieceId={23} />
        <Piece position={[1.05, 0, -1.05]} pieceId={24} />
        {/* Bottom Row */}
        <Piece position={[-1.05, -1.05, -1.05]} pieceId={25} />
        <Piece position={[0, -1.05, -1.05]} pieceId={26} />
        <Piece position={[1.05, -1.05, -1.05]} pieceId={27} />
      </group>
      <group ref={rotationGroup} />
    </>
  );
};
