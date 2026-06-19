import { useMemo } from "react";
import { Instances, Instance } from "@react-three/drei";
import { BOUNDS, COLLIDERS, type Vec2 } from "./layout";

const BANANA_SPOTS: Vec2[] = [
  [-9, -8],
  [3, -13],
  [8, 4],
  [-12, 1],
  [-17, -6],
  [15, -4],
];

/** A clump of banana plant — short trunk with big drooping leaves. */
function BananaPlant({ position }: { position: Vec2 }) {
  const leaves = Array.from({ length: 6 }, (_, i) => (i / 6) * Math.PI * 2);
  return (
    <group position={[position[0], 0, position[1]]}>
      <mesh position={[0, 1, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.18, 2, 6]} />
        <meshStandardMaterial color="#5f8a3a" roughness={1} />
      </mesh>
      {leaves.map((a, i) => (
        <group key={i} position={[0, 2, 0]} rotation={[0, a, 0]}>
          <mesh
            position={[0.9, 0.2, 0]}
            rotation={[0, 0, -0.5]}
            scale={[1, 1, 0.12]}
            castShadow
          >
            <boxGeometry args={[2.2, 0.9, 1]} />
            <meshStandardMaterial color="#4ea33f" roughness={1} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/** Deterministic PRNG (shared style with PalmGrove). */
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function scatter(count: number, seed: number, margin: number) {
  const rand = mulberry32(seed);
  const out: { x: number; z: number; s: number }[] = [];
  let guard = count * 8;
  while (out.length < count && guard-- > 0) {
    const x = BOUNDS.minX + margin + rand() * (BOUNDS.maxX - BOUNDS.minX - 2 * margin);
    const z = BOUNDS.minZ + margin + rand() * (BOUNDS.maxZ - BOUNDS.minZ - 2 * margin);
    const blocked = COLLIDERS.some(
      (c) => (x - c.x) ** 2 + (z - c.z) ** 2 < (c.radius + 1) ** 2,
    );
    if (!blocked) out.push({ x, z, s: 0.7 + rand() * 0.8 });
  }
  return out;
}

/** Scattered bushes and grass tufts plus a few banana clumps. */
export function Foliage() {
  const bushes = useMemo(() => scatter(38, 7, 2), []);
  const grass = useMemo(() => scatter(220, 21, 1), []);

  return (
    <group>
      {BANANA_SPOTS.map((p, i) => (
        <BananaPlant key={i} position={p} />
      ))}

      <Instances limit={bushes.length} castShadow receiveShadow>
        <icosahedronGeometry args={[0.7, 0]} />
        <meshStandardMaterial color="#3f8f33" roughness={1} flatShading />
        {bushes.map((b, i) => (
          <Instance key={i} position={[b.x, 0.45 * b.s, b.z]} scale={b.s} />
        ))}
      </Instances>

      <Instances limit={grass.length}>
        <coneGeometry args={[0.12, 0.6, 4]} />
        <meshStandardMaterial color="#6cbf3f" roughness={1} />
        {grass.map((g, i) => (
          <Instance key={i} position={[g.x, 0.3, g.z]} scale={[1, g.s, 1]} />
        ))}
      </Instances>
    </group>
  );
}
