/**
 * Shared, mutable third-person camera orbit state.
 *
 * Kept as a plain singleton (not React state) because it updates every
 * pointer-move / frame — routing that through React would thrash renders.
 * The pointer hook writes it; the camera and player read it each frame.
 */
export const cameraState = {
  yaw: Math.PI, // azimuth around the player (radians) — start looking south
  pitch: 0.5, // elevation angle (radians)
  distance: 8.5, // camera distance from the player
};

export const CAM = {
  minPitch: 0.12,
  maxPitch: 1.15,
  minDistance: 5,
  maxDistance: 20,
  lookHeight: 1.5,
  orbitSensitivity: 0.005,
  zoomSensitivity: 0.012,
} as const;
