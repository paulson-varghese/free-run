import { Suspense, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import { KeralaVillage } from "./world/KeralaVillage";
import { Player } from "./player/Player";
import { ThirdPersonCamera } from "./player/ThirdPersonCamera";
import { Hud } from "./ui/Hud";
import { Loader } from "./ui/Loader";
import { Joystick } from "./ui/Joystick";
import { useCoarsePointer } from "./ui/useCoarsePointer";
import "./ui/ui.css";

export default function App() {
  // Shared player position, written by Player and read by the camera.
  const playerPos = useRef(new THREE.Vector3(0, 0, 0));
  const isTouch = useCoarsePointer();

  return (
    <>
      <div className="scene-root">
        <Canvas
          shadows
          dpr={[1, 1.8]}
          camera={{ position: [0, 6, 12], fov: 55, near: 0.1, far: 220 }}
          gl={{ antialias: true, powerPreference: "high-performance" }}
        >
          <Suspense fallback={null}>
            <KeralaVillage />
            <Player positionRef={playerPos} />
          </Suspense>
          <ThirdPersonCamera targetRef={playerPos} />

          {/* Light, natural postprocessing — gentle sparkle + edge falloff. */}
          <EffectComposer>
            <Bloom
              intensity={0.35}
              luminanceThreshold={0.75}
              luminanceSmoothing={0.9}
              mipmapBlur
            />
            <Vignette eskil={false} offset={0.45} darkness={0.32} />
          </EffectComposer>
        </Canvas>
      </div>

      <div className="ui-layer">
        <Loader />
        <Hud isTouch={isTouch} />
        {isTouch && <Joystick />}
      </div>
    </>
  );
}
