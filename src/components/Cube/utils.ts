import JEASINGS, { JEasing } from "jeasings";
import * as THREE from "three";
import type { CubeAxis } from "./types";

function filterCubePieces(
  piece: THREE.Object3D,
  limit: number,
  axis: CubeAxis,
) {
  return limit < 0
    ? piece.position[axis] < limit
    : piece.position[axis] > limit;
}

function attachToRotationGroup(
  cubeGroup: THREE.Group,
  rotationGroup: THREE.Group,
  axis: CubeAxis,
  limit: number,
) {
  cubeGroup.children
    .slice()
    .reverse()
    .filter((piece) => filterCubePieces(piece, limit, axis))
    .forEach(function (piece) {
      rotationGroup.attach(piece);
    });
}

function resetCubeGroup(cubeGroup: THREE.Group, rotationGroup: THREE.Group) {
  rotationGroup.children
    .slice()
    .reverse()
    .forEach(function (piece) {
      cubeGroup.attach(piece);
    });
  rotationGroup.quaternion.set(0, 0, 0, 1);
}

function moveGroup(
  rotationGroup: THREE.Group,
  axis: CubeAxis,
  multiplier: number,
) {
  new JEasing(rotationGroup.rotation)
    .to(
      {
        [axis]: rotationGroup.rotation[axis] + (Math.PI / 2) * multiplier,
      },
      250,
    )
    .easing(JEASINGS.Cubic.InOut)
    .start();
}

export function rotate(
  cubeGroup: THREE.Group,
  rotationGroup: THREE.Group,
  axis: CubeAxis,
  limit: number,
  multiplier: number,
) {
  // Ensures no current rotations happening
  if (!JEASINGS.getLength()) {
    resetCubeGroup(cubeGroup, rotationGroup);
    attachToRotationGroup(cubeGroup, rotationGroup, axis, limit);
    moveGroup(rotationGroup, axis, multiplier);
  }
}
