/**
 * Single source of truth for where things stand in the village, so the
 * rendered props and the player's collision data never drift apart.
 * All positions are on the XZ ground plane (Y is up).
 */

export type Vec2 = [number, number];

export interface HousePlacement {
  position: Vec2;
  rotationY: number;
  variant: 0 | 1 | 2;
}

export interface PalmPlacement {
  position: Vec2;
  scale: number;
  tilt: number;
  rotationY: number;
}

export interface Collider {
  x: number;
  z: number;
  radius: number;
}

/** Land the player may roam (clamped each frame). Canal sits beyond +X. */
export const BOUNDS = { minX: -34, maxX: 21, minZ: -34, maxZ: 34 } as const;

/** Backwater canal running north–south along the east edge. */
export const CANAL = {
  minX: 23,
  maxX: 44,
  minZ: -44,
  maxZ: 44,
  y: -0.12,
} as const;

export const GROUND_SIZE = 110;

export const HOUSES: HousePlacement[] = [
  { position: [-5, -3], rotationY: 0.25, variant: 0 },
  { position: [-15, 6], rotationY: -0.5, variant: 1 },
  { position: [5, 9], rotationY: 0.9, variant: 2 },
  { position: [11, -9], rotationY: -0.35, variant: 0 },
  { position: [-3, -17], rotationY: 0.1, variant: 1 },
  { position: [-19, -11], rotationY: 0.6, variant: 2 },
  { position: [13, 5], rotationY: -1.1, variant: 1 },
];

/** Hero palms placed by hand — many line the canal bank. */
export const HERO_PALMS: PalmPlacement[] = [
  { position: [20, -2], scale: 1.15, tilt: 0.08, rotationY: 0.0 },
  { position: [19, 8], scale: 1.0, tilt: 0.12, rotationY: 1.2 },
  { position: [21, -14], scale: 1.2, tilt: 0.06, rotationY: 2.0 },
  { position: [18, 20], scale: 1.05, tilt: 0.1, rotationY: 0.6 },
  { position: [20, -24], scale: 1.1, tilt: 0.09, rotationY: 3.1 },
  { position: [-10, 14], scale: 0.95, tilt: 0.14, rotationY: 0.3 },
  { position: [2, 18], scale: 1.1, tilt: 0.07, rotationY: 1.7 },
  { position: [-24, 2], scale: 1.0, tilt: 0.11, rotationY: 2.4 },
  { position: [-12, -22], scale: 1.05, tilt: 0.1, rotationY: 0.9 },
  { position: [8, -22], scale: 0.9, tilt: 0.13, rotationY: 2.8 },
  { position: [-28, -18], scale: 1.15, tilt: 0.08, rotationY: 1.1 },
  { position: [16, 14], scale: 0.95, tilt: 0.12, rotationY: 0.2 },
];

/** A water well, central landmark. */
export const WELL: Vec2 = [-1, 2];

/** Colliders derived from placements so visuals and physics stay in sync. */
export const COLLIDERS: Collider[] = [
  ...HOUSES.map<Collider>((h) => ({
    x: h.position[0],
    z: h.position[1],
    radius: 3.2,
  })),
  ...HERO_PALMS.map<Collider>((p) => ({
    x: p.position[0],
    z: p.position[1],
    radius: 0.6 * p.scale,
  })),
  { x: WELL[0], z: WELL[1], radius: 1.6 },
];
