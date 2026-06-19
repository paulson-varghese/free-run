import { useEffect, useRef } from "react";

export interface MoveState {
  forward: boolean;
  backward: boolean;
  left: boolean;
  right: boolean;
}

const KEY_MAP: Record<string, keyof MoveState> = {
  KeyW: "forward",
  ArrowUp: "forward",
  KeyS: "backward",
  ArrowDown: "backward",
  KeyA: "left",
  ArrowLeft: "left",
  KeyD: "right",
  ArrowRight: "right",
};

const EMPTY: MoveState = {
  forward: false,
  backward: false,
  left: false,
  right: false,
};

/**
 * Tracks movement keys in a mutable ref so the render loop can read them
 * each frame without triggering React re-renders.
 */
export function useMovementKeys() {
  const move = useRef<MoveState>({ ...EMPTY });

  useEffect(() => {
    const setKey = (code: string, value: boolean) => {
      const dir = KEY_MAP[code];
      if (dir) move.current[dir] = value;
    };
    const onDown = (e: KeyboardEvent) => setKey(e.code, true);
    const onUp = (e: KeyboardEvent) => setKey(e.code, false);
    const onBlur = () => Object.assign(move.current, EMPTY);

    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);
    window.addEventListener("blur", onBlur);
    return () => {
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup", onUp);
      window.removeEventListener("blur", onBlur);
    };
  }, []);

  return move;
}
