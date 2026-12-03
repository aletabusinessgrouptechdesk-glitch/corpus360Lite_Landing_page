import { useRef } from 'react';
import HeroCollage from './HeroCollage.jsx';
import '../styles/heroMockup.css';

/**
 * Ultra-premium interactive hero mockup container.
 * - Smooth hover-lift (translateY) with an organic cubic-bezier ease.
 * - Dynamic box-shadow that deepens into a sky-blue ambient glow on hover.
 * - Cursor-reactive glow + a glass reflection sheen, on a frosted glass tray.
 * The hover-lift & glow are pure CSS; JS only nudges the ambient glow toward
 * the cursor for a living, dimensional feel. Devices stay perfectly crisp.
 */
export default function HeroMockup() {
  const stageRef = useRef(null);

  const handleMove = (e) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty('--glow-x', `${x}%`);
    el.style.setProperty('--glow-y', `${y}%`);
  };

  const resetGlow = () => {
    const el = stageRef.current;
    if (!el) return;
    el.style.setProperty('--glow-x', '50%');
    el.style.setProperty('--glow-y', '38%');
  };

  return (
    <div
      className="hero-stage"
      ref={stageRef}
      onMouseMove={handleMove}
      onMouseLeave={resetGlow}
    >
      <span className="hero-stage__glow" aria-hidden="true" />
      <div className="hero-stage__inner">
        <HeroCollage />
      </div>
      <span className="hero-stage__sheen" aria-hidden="true" />
    </div>
  );
}
