import { useEffect, useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF, useAnimations } from "@react-three/drei";
import * as THREE from "three";
import { useMovementKeys } from "./useKeyboard";
import { resolvePlayer } from "./colliders";
import { cameraState } from "./cameraState";
import { moveInput } from "./inputState";

const MODEL_URL = "/models/Xbot.glb";
const MODEL_SCALE = 1.4;
const SPEED = 7; // world units / second
const ROT_LERP = 12; // how fast the man turns to face travel direction
const FACING_OFFSET = 0; // Xbot's forward is +Z; aligns with travel direction

/** Find the first clip whose name contains any of the keywords (case-insensitive). */
function findClip(clips: THREE.AnimationClip[], keywords: string[]): string | undefined {
  for (const kw of keywords) {
    const hit = clips.find((c) => c.name.toLowerCase().includes(kw));
    if (hit) return hit.name;
  }
  return clips[0]?.name;
}

interface PlayerProps {
  /** Shared vector the camera reads each frame. */
  positionRef: RefObject<THREE.Vector3>;
}

/**
 * The running man. Movement is camera-relative (W = away from the camera), so
 * he runs wherever the player is looking. Plays a run cycle while moving and
 * idles when still. The character model is resolved by fuzzy clip name, so
 * swapping MODEL_URL for any rigged GLB just works.
 */
export function Player({ positionRef }: PlayerProps) {
  const group = useRef<THREE.Group>(null);
  const { scene, animations } = useGLTF(MODEL_URL);
  const { actions } = useAnimations(animations, group);
  const move = useMovementKeys();

  const clips = useMemo(
    () => ({
      idle: findClip(animations, ["idle", "stand"]),
      run: findClip(animations, ["run", "sprint", "jog"]),
    }),
    [animations],
  );

  const targetAngle = useRef(FACING_OFFSET);
  const isRunning = useRef(false);

  // Enable shadows on the model meshes once.
  useEffect(() => {
    scene.traverse((o) => {
      if ((o as THREE.Mesh).isMesh) {
        o.castShadow = true;
        o.receiveShadow = true;
      }
    });
  }, [scene]);

  // Start idle.
  useEffect(() => {
    const idle = clips.idle ? actions[clips.idle] : undefined;
    idle?.reset().fadeIn(0.25).play();
    return () => void idle?.fadeOut(0.2);
  }, [actions, clips]);

  useFrame((_state, delta) => {
    const g = group.current;
    if (!g) return;

    // Combine keyboard (digital) and joystick (analog) input.
    const k = move.current;
    const inputZ = THREE.MathUtils.clamp(
      (k.forward ? 1 : 0) - (k.backward ? 1 : 0) + moveInput.y,
      -1,
      1,
    );
    const inputX = THREE.MathUtils.clamp(
      (k.right ? 1 : 0) - (k.left ? 1 : 0) + moveInput.x,
      -1,
      1,
    );

    // Camera-relative basis on the XZ plane.
    const yaw = cameraState.yaw;
    const fwdX = -Math.sin(yaw);
    const fwdZ = -Math.cos(yaw);
    const rgtX = Math.cos(yaw);
    const rgtZ = -Math.sin(yaw);

    let mx = fwdX * inputZ + rgtX * inputX;
    let mz = fwdZ * inputZ + rgtZ * inputX;
    const len = Math.hypot(mx, mz);
    const moving = len > 0.08; // deadzone for analog joystick

    if (moving) {
      mx /= len;
      mz /= len;
      const [rx, rz] = resolvePlayer(
        g.position.x + mx * SPEED * delta,
        g.position.z + mz * SPEED * delta,
      );
      g.position.x = rx;
      g.position.z = rz;
      targetAngle.current = Math.atan2(mx, mz) + FACING_OFFSET;
    }

    // Smoothly rotate toward travel direction (shortest path).
    const cur = g.rotation.y;
    let diff = targetAngle.current - cur;
    diff = Math.atan2(Math.sin(diff), Math.cos(diff));
    g.rotation.y = cur + diff * Math.min(1, ROT_LERP * delta);

    // Crossfade idle <-> run.
    if (moving !== isRunning.current) {
      isRunning.current = moving;
      const idle = clips.idle ? actions[clips.idle] : undefined;
      const run = clips.run ? actions[clips.run] : undefined;
      const from = moving ? idle : run;
      const to = moving ? run : idle;
      from?.fadeOut(0.18);
      to?.reset().fadeIn(0.18).play();
    }

    positionRef.current.copy(g.position);
  });

  return (
    <group ref={group} dispose={null}>
      <primitive object={scene} scale={MODEL_SCALE} />
    </group>
  );
}

useGLTF.preload(MODEL_URL);
