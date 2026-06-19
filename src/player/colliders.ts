import { COLLIDERS, BOUNDS } from "../world/layout";

const PLAYER_RADIUS = 0.5;
const CAMERA_MARGIN = 1.0;
const CAMERA_STEP = 0.4;

/**
 * Push the player out of any overlapping circular collider, then clamp to the
 * playable bounds. Cheap O(n) over a small, static collider list.
 */
export function resolvePlayer(x: number, z: number): [number, number] {
  let px = x;
  let pz = z;

  for (const c of COLLIDERS) {
    const dx = px - c.x;
    const dz = pz - c.z;
    const min = c.radius + PLAYER_RADIUS;
    const d2 = dx * dx + dz * dz;
    if (d2 < min * min) {
      const d = Math.sqrt(d2) || 0.0001;
      const push = (min - d) / d;
      px += dx * push;
      pz += dz * push;
    }
  }

  px = Math.min(BOUNDS.maxX, Math.max(BOUNDS.minX, px));
  pz = Math.min(BOUNDS.maxZ, Math.max(BOUNDS.minZ, pz));
  return [px, pz];
}

/**
 * Largest camera distance (along the horizontal orbit direction from the
 * player) that keeps the camera out of any collider, so it never clips into a
 * house or palm. Cheap stepped ray-vs-circle check.
 */
export function clearCameraDistance(
  px: number,
  pz: number,
  dirX: number,
  dirZ: number,
  desired: number,
  minDistance: number,
): number {
  for (let t = desired; t > minDistance; t -= CAMERA_STEP) {
    const x = px + dirX * t;
    const z = pz + dirZ * t;
    let blocked = false;
    for (const c of COLLIDERS) {
      const r = c.radius + CAMERA_MARGIN;
      if ((x - c.x) ** 2 + (z - c.z) ** 2 < r * r) {
        blocked = true;
        break;
      }
    }
    if (!blocked) return t;
  }
  return minDistance;
}
