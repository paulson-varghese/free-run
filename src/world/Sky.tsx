import { Sky as DreiSky, Cloud, Clouds } from "@react-three/drei";
import * as THREE from "three";

const SUN: [number, number, number] = [28, 34, 16];

/**
 * Bright tropical midday: blue sky, a high warm sun casting crisp shadows,
 * soft fill light, a few drifting clouds, and gentle haze fog for depth.
 */
export function Sky() {
  return (
    <>
      <color attach="background" args={["#bfe3fb"]} />
      <fog attach="fog" args={["#cfe9fb", 55, 105]} />

      <DreiSky
        sunPosition={SUN}
        turbidity={6}
        rayleigh={0.6}
        mieCoefficient={0.004}
        mieDirectionalG={0.85}
      />

      <hemisphereLight args={["#bfe3fb", "#3f6b2e", 0.7]} />
      <ambientLight intensity={0.35} />
      <directionalLight
        position={SUN}
        intensity={2.1}
        color="#fff4e0"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-near={1}
        shadow-camera-far={140}
        shadow-camera-left={-55}
        shadow-camera-right={55}
        shadow-camera-top={55}
        shadow-camera-bottom={-55}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
      />

      <Clouds material={THREE.MeshBasicMaterial} limit={40}>
        <Cloud
          seed={1}
          segments={28}
          bounds={[40, 4, 40]}
          volume={9}
          position={[0, 30, -10]}
          opacity={0.55}
          color="#ffffff"
        />
        <Cloud
          seed={4}
          segments={22}
          bounds={[34, 3, 34]}
          volume={7}
          position={[20, 34, 24]}
          opacity={0.4}
          color="#ffffff"
        />
      </Clouds>
    </>
  );
}
