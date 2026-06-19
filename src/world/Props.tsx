import { useMemo } from "react";
import { Instances, Instance } from "@react-three/drei";
import { WELL, CANAL, type Vec2 } from "./layout";

const WOOD = "#6b4a2a";
const STONE = "#9a9387";

/** Village well: stone ring, posts and a little tiled roof. */
function Well() {
  return (
    <group position={[WELL[0], 0, WELL[1]]}>
      <mesh position={[0, 0.5, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.2, 1.3, 1, 16]} />
        <meshStandardMaterial color={STONE} roughness={1} />
      </mesh>
      <mesh position={[0, 0.55, 0]}>
        <cylinderGeometry args={[0.95, 0.95, 0.9, 16]} />
        <meshStandardMaterial color="#1f3a3a" roughness={0.4} metalness={0.2} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 0.9, 1.7, 0]} castShadow>
          <cylinderGeometry args={[0.09, 0.09, 2.4, 6]} />
          <meshStandardMaterial color={WOOD} roughness={1} />
        </mesh>
      ))}
      <mesh position={[0, 3.1, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[1.5, 0.9, 4]} />
        <meshStandardMaterial color="#b9472f" roughness={0.9} flatShading />
      </mesh>
    </group>
  );
}

/** A wooden country boat (vallam) floating in the canal. */
function Boat({ position, rotationY }: { position: Vec2; rotationY: number }) {
  return (
    <group position={[position[0], CANAL.y + 0.18, position[1]]} rotation={[0, rotationY, 0]}>
      <mesh castShadow>
        <boxGeometry args={[5.2, 0.5, 1.2]} />
        <meshStandardMaterial color={WOOD} roughness={1} />
      </mesh>
      {/* Tapered ends */}
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 2.9, 0.1, 0]} rotation={[0, 0, s * 0.3]} castShadow>
          <boxGeometry args={[1, 0.4, 0.9]} />
          <meshStandardMaterial color={WOOD} roughness={1} />
        </mesh>
      ))}
      <mesh position={[0, 0.3, 0]}>
        <boxGeometry args={[4.4, 0.15, 0.8]} />
        <meshStandardMaterial color="#3a2a18" roughness={1} />
      </mesh>
    </group>
  );
}

/** A simple wooden fence: a run of posts with two rails. */
function Fence({
  position,
  length,
  rotationY = 0,
}: {
  position: Vec2;
  length: number;
  rotationY?: number;
}) {
  const posts = Math.max(2, Math.round(length / 1.5));
  return (
    <group position={[position[0], 0, position[1]]} rotation={[0, rotationY, 0]}>
      {Array.from({ length: posts }, (_, i) => {
        const x = -length / 2 + (i / (posts - 1)) * length;
        return (
          <mesh key={i} position={[x, 0.6, 0]} castShadow>
            <boxGeometry args={[0.12, 1.2, 0.12]} />
            <meshStandardMaterial color={WOOD} roughness={1} />
          </mesh>
        );
      })}
      {[0.5, 0.95].map((y) => (
        <mesh key={y} position={[0, y, 0]} castShadow>
          <boxGeometry args={[length, 0.1, 0.08]} />
          <meshStandardMaterial color={WOOD} roughness={1} />
        </mesh>
      ))}
    </group>
  );
}

/** A stylized cow standing on the grass. */
function Cow({ position, rotationY }: { position: Vec2; rotationY: number }) {
  return (
    <group position={[position[0], 0, position[1]]} rotation={[0, rotationY, 0]}>
      <mesh position={[0, 1.1, 0]} castShadow>
        <boxGeometry args={[1.8, 0.9, 0.8]} />
        <meshStandardMaterial color="#d8c7b0" roughness={1} />
      </mesh>
      <mesh position={[1.1, 1.3, 0]} castShadow>
        <boxGeometry args={[0.6, 0.6, 0.55]} />
        <meshStandardMaterial color="#c7b69a" roughness={1} />
      </mesh>
      {[
        [0.7, 0.4],
        [0.7, -0.4],
        [-0.7, 0.4],
        [-0.7, -0.4],
      ].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.35, z]} castShadow>
          <cylinderGeometry args={[0.1, 0.1, 0.7, 6]} />
          <meshStandardMaterial color="#8a7a5e" roughness={1} />
        </mesh>
      ))}
    </group>
  );
}

/** Scattered low-poly rocks (instanced). */
function Rocks() {
  const rocks = useMemo(
    () => [
      { p: [6, -6] as Vec2, s: 0.6 },
      { p: [-14, 12] as Vec2, s: 0.9 },
      { p: [17, -18] as Vec2, s: 0.7 },
      { p: [-8, 20] as Vec2, s: 0.5 },
      { p: [10, 14] as Vec2, s: 0.8 },
      { p: [-20, -2] as Vec2, s: 0.6 },
    ],
    [],
  );
  return (
    <Instances limit={rocks.length} castShadow receiveShadow>
      <dodecahedronGeometry args={[0.6, 0]} />
      <meshStandardMaterial color={STONE} roughness={1} flatShading />
      {rocks.map((r, i) => (
        <Instance key={i} position={[r.p[0], 0.3 * r.s, r.p[1]]} scale={r.s} />
      ))}
    </Instances>
  );
}

/** All the little props that bring the village to life. */
export function Props() {
  return (
    <group>
      <Well />
      <Boat position={[30, -6]} rotationY={0.35} />
      <Boat position={[33, 12]} rotationY={-0.2} />
      <Fence position={[-22, 9]} length={12} rotationY={0.1} />
      <Fence position={[-14, 18]} length={9} rotationY={Math.PI / 2} />
      <Cow position={[-18, 14]} rotationY={0.6} />
      <Cow position={[-20, 16]} rotationY={1.4} />
      <Rocks />
    </group>
  );
}
