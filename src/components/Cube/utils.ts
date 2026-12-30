import JEASINGS, { JEasing } from "jeasings";
import * as THREE from "three";
import type { CubeAxis } from "../../types";
import { JEASING_DELAY } from "../../constants";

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
      JEASING_DELAY,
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
  resetCubeGroup(cubeGroup, rotationGroup);
  attachToRotationGroup(cubeGroup, rotationGroup, axis, limit);
  moveGroup(rotationGroup, axis, multiplier);
}

/**
 * Returns a random integer between min (inclusive) and max (inclusive).
 * The value is no lower than min (or the next integer greater than min
 * if min isn't an integer) and no greater than max (or the next integer
 * lower than max if max isn't an integer).
 * Using Math.round() will give you a non-uniform distribution!
 */
export function getRandomInt(min: number, max: number) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Awaits JEasing delay + 100ms
 */
export const awaitJEasing = () =>
  new Promise((resolve) => setTimeout(resolve, JEASING_DELAY + 100));
