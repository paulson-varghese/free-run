import { useProgress } from "@react-three/drei";

/**
 * Full-screen loading state shown while the character model and textures stream
 * in. Reads drei's global loading-manager progress.
 */
export function Loader() {
  const { active, progress } = useProgress();
  if (!active && progress >= 100) return null;

  return (
    <div className="fullscreen">
      <div className="loader-inner">
        <span className="eyebrow">Kerala Village</span>
        <h1>Loading…</h1>
        <div className="loader-bar">
          <span style={{ width: `${progress}%` }} />
        </div>
        <div className="loader-pct">{Math.floor(progress)}%</div>
      </div>
    </div>
  );
}
