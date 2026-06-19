import { GROUND_SIZE } from "./layout";

/** A long tan dirt path quad laid just above the grass. */
function Path({
  position,
  size,
  rotationY = 0,
}: {
  position: [number, number, number];
  size: [number, number];
  rotationY?: number;
}) {
  return (
    <mesh
      position={position}
      rotation={[-Math.PI / 2, 0, rotationY]}
      receiveShadow
    >
      <planeGeometry args={size} />
      <meshStandardMaterial color="#cbb083" roughness={1} />
    </mesh>
  );
}

/** A flooded paddy-field patch (slightly wetter, more saturated green). */
function PaddyPatch({
  position,
  size,
}: {
  position: [number, number, number];
  size: [number, number];
}) {
  return (
    <mesh position={position} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={size} />
      <meshStandardMaterial color="#7fc24a" roughness={0.7} metalness={0.05} />
    </mesh>
  );
}

/**
 * The village ground: a large grass plane, a couple of paddy-field patches to
 * the south-west, and dirt paths the man can run along.
 */
export function Ground() {
  return (
    <group>
      {/* Grass base */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[GROUND_SIZE, GROUND_SIZE]} />
        <meshStandardMaterial color="#5aa83a" roughness={1} />
      </mesh>

      {/* Paddy fields (south-west) */}
      <PaddyPatch position={[-22, 0.01, 18]} size={[20, 16]} />
      <PaddyPatch position={[-24, 0.012, 0]} size={[16, 14]} />

      {/* Dirt paths */}
      <Path position={[0, 0.02, 6]} size={[5, 56]} />
      <Path position={[-2, 0.021, 6]} size={[40, 5]} rotationY={Math.PI / 2.6} />
      <Path position={[12, 0.022, -2]} size={[4.5, 30]} rotationY={0.3} />
    </group>
  );
}
