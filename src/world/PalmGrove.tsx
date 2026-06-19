import { useMemo } from "react";
import { Instances, Instance } from "@react-three/drei";
import { HERO_PALMS, BOUNDS, type PalmPlacement } from "./layout";

const FROND_COUNT = 9;
const TRUNK_BROWN = "#8a6a3f";
const LEAF = "#2f7d33";
const LEAF_LIGHT = "#46a23c";

/** A single hero coconut palm built from primitives. */
export function PalmTree({ position, scale, tilt, rotationY }: PalmPlacement) {
  const fronds = useMemo(
    () =>
      Array.from({ length: FROND_COUNT }, (_, i) => {
        const angle = (i / FROND_COUNT) * Math.PI * 2;
        const droop = 0.55 + (i % 2) * 0.12;
        return { angle, droop };
      }),
    [],
  );

  return (
    <group position={[position[0], 0, position[1]]} scale={scale}>
      <group rotation={[tilt, rotationY, tilt * 0.5]}>
        {/* Trunk */}
        <mesh position={[0, 3, 0]} castShadow>
          <cylinderGeometry args={[0.16, 0.3, 6, 7]} />
          <meshStandardMaterial color={TRUNK_BROWN} roughness={1} />
        </mesh>

        {/* Crown hub */}
        <mesh position={[0, 6, 0]} castShadow>
          <icosahedronGeometry args={[0.35, 0]} />
          <meshStandardMaterial color={LEAF} roughness={1} />
        </mesh>

        {/* Coconuts */}
        {[-0.3, 0.3].map((x, i) => (
          <mesh key={i} position={[x, 5.7, 0.2]} castShadow>
            <sphereGeometry args={[0.16, 8, 8]} />
            <meshStandardMaterial color="#5a3b1e" roughness={1} />
          </mesh>
        ))}

        {/* Fronds */}
        {fronds.map(({ angle, droop }, i) => (
          <group key={i} position={[0, 6, 0]} rotation={[0, angle, 0]}>
            <mesh
              position={[1.5, -0.3, 0]}
              rotation={[0, 0, -Math.PI / 2 - droop]}
              castShadow
            >
              <coneGeometry args={[0.34, 3.4, 4]} />
              <meshStandardMaterial
                color={i % 2 ? LEAF : LEAF_LIGHT}
                roughness={1}
              />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

/** Deterministic small PRNG so the tree line is stable across reloads. */
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A dense ring of simple background trees framing the village (instanced). */
function TreeLine() {
  const trees = useMemo(() => {
    const rand = mulberry32(1337);
    const out: { x: number; z: number; s: number }[] = [];
    const cx = (BOUNDS.minX + BOUNDS.maxX) / 2;
    for (let i = 0; i < 90; i++) {
      const a = rand() * Math.PI * 2;
      const r = 40 + rand() * 16;
      const x = cx + Math.cos(a) * r;
      const z = Math.sin(a) * r;
      // Keep the tree line off the open canal water.
      if (x > 24 && Math.abs(z) < 30) continue;
      out.push({ x, z, s: 0.8 + rand() * 0.7 });
    }
    return out;
  }, []);

  return (
    <group>
      <Instances limit={trees.length} castShadow>
        <cylinderGeometry args={[0.18, 0.34, 5, 6]} />
        <meshStandardMaterial color={TRUNK_BROWN} roughness={1} />
        {trees.map((t, i) => (
          <Instance key={i} position={[t.x, 2.5 * t.s, t.z]} scale={t.s} />
        ))}
      </Instances>
      <Instances limit={trees.length} castShadow>
        <coneGeometry args={[2.2, 4.2, 6]} />
        <meshStandardMaterial color={LEAF} roughness={1} />
        {trees.map((t, i) => (
          <Instance key={i} position={[t.x, 5.6 * t.s, t.z]} scale={t.s} />
        ))}
      </Instances>
    </group>
  );
}

/** All palms: hand-placed hero coconut palms plus the background tree line. */
export function PalmGrove() {
  return (
    <group>
      {HERO_PALMS.map((p, i) => (
        <PalmTree key={i} {...p} />
      ))}
      <TreeLine />
    </group>
  );
}
