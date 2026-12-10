/**
 * Effects the rocket-launch button hands to the 3D scene. The scene reads these every frame and eases them out,
 * so the button never needs a reference to the scene itself.
 */
export const launchFx = {
  /** Temporary extra spin of Mars. */
  boost: 0,
  /** Temporary camera rumble. */
  shake: 0,
};
