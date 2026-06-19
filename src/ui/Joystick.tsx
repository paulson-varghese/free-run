import { useRef, useState } from "react";
import { moveInput } from "../player/inputState";

const RADIUS = 54; // max knob travel in px
const DEADZONE = 0.18;

/**
 * On-screen thumb joystick for touch devices. Writes the shared analog
 * moveInput; the className "joystick" tells the camera orbit hook to ignore
 * touches that start here.
 */
export function Joystick() {
  const baseRef = useRef<HTMLDivElement>(null);
  const active = useRef(false);
  const [knob, setKnob] = useState({ x: 0, y: 0 });

  const update = (clientX: number, clientY: number) => {
    const base = baseRef.current;
    if (!base) return;
    const r = base.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;

    let dx = clientX - cx;
    let dy = clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist > RADIUS) {
      dx = (dx / dist) * RADIUS;
      dy = (dy / dist) * RADIUS;
    }
    setKnob({ x: dx, y: dy });

    let nx = dx / RADIUS;
    let ny = dy / RADIUS;
    if (Math.hypot(nx, ny) < DEADZONE) {
      nx = 0;
      ny = 0;
    }
    moveInput.x = nx;
    moveInput.y = -ny; // screen up (negative dy) = run forward
  };

  const onDown = (e: React.PointerEvent) => {
    active.current = true;
    (e.target as Element).setPointerCapture(e.pointerId);
    update(e.clientX, e.clientY);
  };
  const onMove = (e: React.PointerEvent) => {
    if (active.current) update(e.clientX, e.clientY);
  };
  const onUp = () => {
    active.current = false;
    setKnob({ x: 0, y: 0 });
    moveInput.x = 0;
    moveInput.y = 0;
  };

  return (
    <div
      ref={baseRef}
      className="joystick"
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      role="presentation"
    >
      <div
        className="joystick-knob"
        style={{ transform: `translate(${knob.x}px, ${knob.y}px)` }}
      />
    </div>
  );
}
