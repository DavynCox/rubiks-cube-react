// The attach to rotation group works by filtering all the boxes from the main
// cubeGroup (cubeGroup holds the ref for the main rubiks group)
// ccubGroup.children give us all the react objects with their properties
// the limit and position values are used to get front or back positons, while
// axis is x or y or z based on required face.

import JEASINGS, { JEasing } from "jeasings";

// try changing the limits and axis to understand it better.
function attachToRotationGroup(cubeGroup, rotationGroup, axis, limit) {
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

// The resetCubeGroup function should just takes the boxes in rotation group and
// returns them back to the main group.

function resetCubeGroup(cubeGroup, rotationGroup) {
  rotationGroup.children
    .slice()
    .reverse()
    .forEach(function (c) {
      cubeGroup.attach(c);
    });
  rotationGroup.quaternion.set(0, 0, 0, 1);
}

// moveGroup just uses the animation library and rotates it by 90degress with a
// multiplier giving speed of rotation.

function moveGroup(rotationGroup, axis, multiplier) {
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

// This is the main function for controls when no animation is on it resets the
// rotation group, attaches new faces to the rotation group and calls
// move function.
export function rotate(
  cubeGroup: THREE.Group | null,
  rotationGroup,
  axis,
  limit,
  multiplier,
) {
  if (!JEASINGS.getLength()) {
    resetCubeGroup(cubeGroup, rotationGroup);
    attachToRotationGroup(cubeGroup, rotationGroup, axis, limit);
    moveGroup(rotationGroup, axis, multiplier);
  }
}
