import { useCallback, useEffect, useRef, useState } from 'react';
import { showcaseSteps } from '../data/showcase.js';
import PhoneScreen from './PhoneScreen.jsx';
import Icon from './Icon.jsx';

const INTERVAL = 4000; // ms each feature stays active during auto-play

export default function FeatureShowcase() {
  const [active, setActive] = useState(showcaseSteps[0].id);
  const [paused, setPaused] = useState(false);

  const barRef = useRef(null); // progress fill inside the active step
  const rafRef = useRef(0);
  const startRef = useRef(0); // timestamp the current cycle (re)started
  const elapsedRef = useRef(0); // elapsed ms carried across pause/resume
  const reduceRef = useRef(false);

  const activeIndex = showcaseSteps.findIndex((s) => s.id === active);
  const activeStep = showcaseSteps[activeIndex];

  // Manual selection — reset the timer so this item gets a full cycle on resume.
  const goTo = useCallback((id) => {
    elapsedRef.current = 0;
    setActive(id);
  }, []);

  // Respect users who prefer reduced motion — no auto-advance for them.
  useEffect(() => {
    reduceRef.current =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  // Reset the progress fill whenever the active item changes.
  useEffect(() => {
    elapsedRef.current = 0;
    if (barRef.current) barRef.current.style.transform = 'scaleX(0)';
  }, [active]);

  // Auto-play loop — paused on hover/focus, resumes from where it froze.
  useEffect(() => {
    if (paused || reduceRef.current) {
      cancelAnimationFrame(rafRef.current);
      return undefined;
    }

    startRef.current = performance.now() - elapsedRef.current;

    const loop = (now) => {
      elapsedRef.current = now - startRef.current;
      const progress = Math.min(1, elapsedRef.current / INTERVAL);
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`;

      if (progress >= 1) {
        elapsedRef.current = 0;
        const next = showcaseSteps[(activeIndex + 1) % showcaseSteps.length].id;
        setActive(next);
      } else {
        rafRef.current = requestAnimationFrame(loop);
      }
    };

    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
  }, [paused, active, activeIndex]);

  return (
    <section className="section section-ice" id="showcase">
      <div className="container-c">
        <div className="section-head">
          <span className="eyebrow">
            <Icon name="bolt" size={14} /> Everything in one place
          </span>
          <h2 className="section-title">
            One platform to <span className="text-gradient">run your entire counter</span>
          </h2>
          <p className="section-sub">
            Hover or click a step to explore it instantly — or simply let it auto-play
            through all six.
          </p>
        </div>

        <div className="showcase__grid">
          {/* Left — numbered steps (hover/focus pauses auto-play) */}
          <div
            className="steps"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false);
            }}
          >
            {showcaseSteps.map((step) => {
              const isActive = step.id === active;
              return (
                <button
                  key={step.id}
                  className={`step ${isActive ? 'active' : ''}`}
                  onMouseEnter={() => goTo(step.id)}
                  onClick={() => goTo(step.id)}
                  onFocus={() => goTo(step.id)}
                  aria-pressed={isActive}
                >
                  <span className="step__bar" aria-hidden="true" />
                  <span className="step__num">{step.number}</span>
                  <span className="step__body">
                    <h3>
                      <Icon name={step.icon} size={20} className="ic" />
                      {step.title}
                    </h3>
                    <p>{step.subtitle}</p>
                  </span>
                  {isActive && (
                    <span className="step__progress" aria-hidden="true">
                      <i ref={barRef} />
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Right — sticky phone mockup that cross-fades per active step */}
          <div className="phone-wrap">
            <div className="phone">
              <div className="phone__screen">
                <span className="phone__glow" aria-hidden="true" />
                <PhoneScreen key={activeStep.screen} screen={activeStep.screen} />
              </div>
            </div>

            <div className="showcase__dots" role="tablist" aria-label="Feature navigation">
              {showcaseSteps.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={s.id === active}
                  aria-label={`Show ${s.title}`}
                  className={`dot ${s.id === active ? 'on' : ''}`}
                  onMouseEnter={() => setPaused(true)}
                  onMouseLeave={() => setPaused(false)}
                  onClick={() => goTo(s.id)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
