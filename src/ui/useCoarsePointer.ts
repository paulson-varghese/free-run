import { useEffect, useState } from "react";

/** True on touch devices (phones/tablets), where the on-screen joystick shows. */
function detect(): boolean {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(pointer: coarse)").matches ||
    (navigator.maxTouchPoints ?? 0) > 0
  );
}

export function useCoarsePointer(): boolean {
  const [coarse, setCoarse] = useState(detect);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: coarse)");
    const onChange = () => setCoarse(detect());
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return coarse;
}
