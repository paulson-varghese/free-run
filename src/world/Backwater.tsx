import { MeshReflectorMaterial } from "@react-three/drei";
import { CANAL } from "./layout";

const W = CANAL.maxX - CANAL.minX;
const D = CANAL.maxZ - CANAL.minZ;
const CX = (CANAL.minX + CANAL.maxX) / 2;
const CZ = (CANAL.minZ + CANAL.maxZ) / 2;

/**
 * The backwater canal along the east edge — a reflective teal water plane with
 * a sandy bank between it and the grass. Reflections of the palms and sky give
 * the bright midday "sparkle".
 */
export function Backwater() {
  return (
    <group>
      {/* Sandy bank strip */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[CANAL.minX - 1.2, 0.015, CZ]}
        receiveShadow
      >
        <planeGeometry args={[4, D]} />
        <meshStandardMaterial color="#c8a877" roughness={1} />
      </mesh>

      {/* Water */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[CX, CANAL.y, CZ]}>
        <planeGeometry args={[W, D]} />
        <MeshReflectorMaterial
          resolution={512}
          mixBlur={1}
          mixStrength={4}
          blur={[200, 60]}
          mirror={0.5}
          depthScale={1}
          minDepthThreshold={0.8}
          maxDepthThreshold={1.2}
          color="#2f9fa6"
          metalness={0.5}
          roughness={0.35}
        />
      </mesh>
    </group>
  );
}
