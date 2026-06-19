import { useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { cameraState, CAM } from "./cameraState";
import { usePointerOrbit } from "./usePointerOrbit";
import { clearCameraDistance } from "./colliders";

interface Props {
  targetRef: RefObject<THREE.Vector3>;
}

/**
 * Smooth third-person camera. The user orbits it (drag) and zooms (wheel) via
 * usePointerOrbit, which writes the shared cameraState; here we just place the
 * camera on that orbit around the player each frame.
 */
export function ThirdPersonCamera({ targetRef }: Props) {
  usePointerOrbit();
  const desired = useRef(new THREE.Vector3());
  const look = useRef(new THREE.Vector3());
  const curLook = useRef(new THREE.Vector3(0, CAM.lookHeight, 0));

  useFrame((state, delta) => {
    const t = targetRef.current;
    const { yaw, pitch, distance } = cameraState;
    const cp = Math.cos(pitch);
    const sp = Math.sin(pitch);

    // Pull the camera in if a house/palm sits between it and the player.
    const dist = clearCameraDistance(
      t.x,
      t.z,
      Math.sin(yaw),
      Math.cos(yaw),
      distance,
      CAM.minDistance,
    );

    desired.current.set(
      t.x + Math.sin(yaw) * cp * dist,
      Math.max(t.y + 1.0, t.y + sp * dist),
      t.z + Math.cos(yaw) * cp * dist,
    );
    state.camera.position.lerp(desired.current, Math.min(1, 6 * delta));

    look.current.set(t.x, t.y + CAM.lookHeight, t.z);
    curLook.current.lerp(look.current, Math.min(1, 10 * delta));
    state.camera.lookAt(curLook.current);
  });

  return null;
}
