import { HOUSES, type HousePlacement } from "./layout";

interface Variant {
  wall: string;
  w: number;
  d: number;
  h: number;
  roofH: number;
}

const VARIANTS: Variant[] = [
  { wall: "#f4ece0", w: 4.2, d: 3.4, h: 2.6, roofH: 2.0 }, // whitewashed
  { wall: "#d8b48a", w: 4.6, d: 3.6, h: 2.8, roofH: 2.2 }, // laterite
  { wall: "#efe6d2", w: 5.2, d: 4.2, h: 3.0, roofH: 2.8 }, // larger
];

const ROOF = "#b9472f"; // terracotta tiles
const TRIM = "#6b4a2a"; // wood

/** A traditional Kerala house: plinth, walls, and a hipped terracotta roof. */
function House({ position, rotationY, variant }: HousePlacement) {
  const v = VARIANTS[variant];
  const roofRadius = ((Math.max(v.w, v.d) + 1.4) / Math.SQRT2) * 1.02;

  return (
    <group position={[position[0], 0, position[1]]} rotation={[0, rotationY, 0]}>
      {/* Plinth */}
      <mesh position={[0, 0.2, 0]} receiveShadow castShadow>
        <boxGeometry args={[v.w + 0.7, 0.4, v.d + 0.7]} />
        <meshStandardMaterial color="#9a8a72" roughness={1} />
      </mesh>

      {/* Walls */}
      <mesh position={[0, 0.4 + v.h / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[v.w, v.h, v.d]} />
        <meshStandardMaterial color={v.wall} roughness={0.95} />
      </mesh>

      {/* Hipped roof (square pyramid) with eaves overhang */}
      <mesh position={[0, 0.4 + v.h + v.roofH / 2, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[roofRadius, v.roofH, 4]} />
        <meshStandardMaterial color={ROOF} roughness={0.85} flatShading />
      </mesh>

      {/* Door */}
      <mesh position={[0, 0.4 + 0.9, v.d / 2 + 0.03]} castShadow>
        <boxGeometry args={[1, 1.8, 0.08]} />
        <meshStandardMaterial color={TRIM} roughness={1} />
      </mesh>

      {/* Windows */}
      {[-v.w / 2 + 0.9, v.w / 2 - 0.9].map((x, i) => (
        <mesh key={i} position={[x, 0.4 + v.h / 2 + 0.2, v.d / 2 + 0.03]} castShadow>
          <boxGeometry args={[0.7, 0.7, 0.08]} />
          <meshStandardMaterial color="#3a5a6a" roughness={0.8} />
        </mesh>
      ))}
    </group>
  );
}

/** All houses, from the shared layout. */
export function Houses() {
  return (
    <group>
      {HOUSES.map((h, i) => (
        <House key={i} {...h} />
      ))}
    </group>
  );
}
