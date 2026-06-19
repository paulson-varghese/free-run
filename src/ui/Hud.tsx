import { useEffect, useState } from "react";

interface HudProps {
  isTouch: boolean;
}

/**
 * Minimal, non-intrusive HUD: a title chip and a controls hint that fades away
 * a few seconds after the first key/pointer interaction.
 */
export function Hud({ isTouch }: HudProps) {
  const [faded, setFaded] = useState(false);

  useEffect(() => {
    let timer: number | undefined;
    const startFade = () => {
      if (timer) return;
      timer = window.setTimeout(() => setFaded(true), 4500);
    };
    window.addEventListener("keydown", startFade, { once: true });
    window.addEventListener("pointerdown", startFade, { once: true });
    return () => {
      window.removeEventListener("keydown", startFade);
      window.removeEventListener("pointerdown", startFade);
      if (timer) window.clearTimeout(timer);
    };
  }, []);

  return (
    <div className="hud-top">
      <div className="hud-title panel">
        <h1>Kerala Village</h1>
        <span>Run wherever you like</span>
      </div>

      <div className={`hud-controls${faded ? " faded" : ""}`}>
        {isTouch ? (
          <>
            <span className="key">joystick&nbsp;— run</span>
            <span className="key">drag&nbsp;— look around</span>
            <span className="key">pinch&nbsp;— zoom</span>
          </>
        ) : (
          <>
            <span className="key">
              <kbd>W</kbd>
              <kbd>A</kbd>
              <kbd>S</kbd>
              <kbd>D</kbd>&nbsp;/&nbsp;<kbd>↑</kbd>
              <kbd>←</kbd>
              <kbd>↓</kbd>
              <kbd>→</kbd>&nbsp;run
            </span>
            <span className="key">drag&nbsp;— look around</span>
            <span className="key">scroll&nbsp;— zoom</span>
          </>
        )}
      </div>
    </div>
  );
}
