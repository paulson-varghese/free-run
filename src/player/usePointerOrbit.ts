import { useEffect } from "react";
import * as THREE from "three";
import { cameraState, CAM } from "./cameraState";

const PINCH_ZOOM = 0.03;

/**
 * Camera input that works with mouse and touch:
 *  - one pointer drag  -> orbit (yaw / pitch)
 *  - two-finger pinch  -> zoom
 *  - wheel             -> zoom
 *
 * Pointers that start on the on-screen joystick are ignored so the left thumb
 * never moves the camera. Mutates the shared cameraState singleton directly.
 */
export function usePointerOrbit() {
  useEffect(() => {
    const pointers = new Map<number, { x: number; y: number }>();
    const ignore = new Set<number>();
    let pinchDist = 0;
    let resync = false;

    const isJoystick = (t: EventTarget | null) =>
      t instanceof Element && t.closest(".joystick") !== null;

    const pinchDistance = () => {
      const [a, b] = [...pointers.values()];
      return Math.hypot(a.x - b.x, a.y - b.y);
    };

    const onDown = (e: PointerEvent) => {
      if (isJoystick(e.target)) {
        ignore.add(e.pointerId);
        return;
      }
      if (e.pointerType === "mouse" && e.button !== 0) return;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pointers.size === 2) pinchDist = pinchDistance();
    };

    const onMove = (e: PointerEvent) => {
      if (ignore.has(e.pointerId) || !pointers.has(e.pointerId)) return;

      // Two pointers: pinch to zoom.
      if (pointers.size >= 2) {
        pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        const d = pinchDistance();
        if (pinchDist > 0) {
          cameraState.distance = THREE.MathUtils.clamp(
            cameraState.distance + (pinchDist - d) * PINCH_ZOOM,
            CAM.minDistance,
            CAM.maxDistance,
          );
        }
        pinchDist = d;
        return;
      }

      const prev = pointers.get(e.pointerId)!;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      // Skip one frame after a finger lifts so the camera doesn't jump.
      if (resync) {
        resync = false;
        return;
      }

      cameraState.yaw -= (e.clientX - prev.x) * CAM.orbitSensitivity;
      cameraState.pitch = THREE.MathUtils.clamp(
        cameraState.pitch - (e.clientY - prev.y) * CAM.orbitSensitivity,
        CAM.minPitch,
        CAM.maxPitch,
      );
    };

    const onUp = (e: PointerEvent) => {
      ignore.delete(e.pointerId);
      pointers.delete(e.pointerId);
      pinchDist = 0;
      if (pointers.size === 1) resync = true; // pinch -> single transition
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      cameraState.distance = THREE.MathUtils.clamp(
        cameraState.distance + e.deltaY * CAM.zoomSensitivity,
        CAM.minDistance,
        CAM.maxDistance,
      );
    };

    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    window.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      window.removeEventListener("wheel", onWheel);
    };
  }, []);
}
