import JEASINGS, { JEasing } from "jeasings";
import * as THREE from "three";
import type { CubeAxis } from "./types";

function attachToRotationGroup(
  cubeGroup: THREE.Group,
  rotationGroup: THREE.Group,
  axis: CubeAxis,
  limit: number,
) {
  cubeGroup.children
    .slice()
    .reverse()
    .filter(function (c) {
      return limit < 0 ? c.position[axis] < limit : c.position[axis] > limit;
    })
    .forEach(function (c) {
      rotationGroup.attach(c);
    });
}

function resetCubeGroup(cubeGroup: THREE.Group, rotationGroup: THREE.Group) {
  rotationGroup.children
    .slice()
    .reverse()
    .forEach(function (c) {
      cubeGroup.attach(c);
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
  if (!JEASINGS.getLength()) {
    resetCubeGroup(cubeGroup, rotationGroup);
    attachToRotationGroup(cubeGroup, rotationGroup, axis, limit);
    moveGroup(rotationGroup, axis, multiplier);
  }
}
