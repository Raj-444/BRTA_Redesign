import React, { useEffect, useRef, useState } from 'react';

// Ported from Hermes-Skill OriginKit (assets/originkit/ui/hero-18/border-orbit.tsx)
const BAND_MASK = {
  maskImage: 'linear-gradient(#000 0 0), linear-gradient(#000 0 0)',
  maskClip: 'border-box, content-box',
  maskComposite: 'exclude',
  WebkitMaskImage: 'linear-gradient(#000 0 0), linear-gradient(#000 0 0)',
  WebkitMaskClip: 'border-box, content-box',
  WebkitMaskComposite: 'xor',
};

const SECONDS_AT_SPEED_1 = 10;

export function BorderOrbit({
  color = 'var(--color-primary)',
  bandWidth = 2,
  arcPercent = 24,
  speed = 2,
  direction = 'cw',
}) {
  const cometRef = useRef(null);
  const wrapperRef = useRef(null);
  const [side, setSide] = useState(0);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const measure = () =>
      setSide(Math.ceil(Math.hypot(el.offsetWidth, el.offsetHeight) * 1.04));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const loopSec = Math.max(0.5, SECONDS_AT_SPEED_1 / Math.max(1, speed));
    const degPerSec = (360 / loopSec) * (direction === 'cw' ? 1 : -1);
    let raf = 0;
    let last = 0;
    let angle = 0;

    const tick = (t) => {
      if (!last) last = t;
      angle = (angle + (degPerSec * (t - last)) / 1000) % 360;
      last = t;
      if (cometRef.current) {
        cometRef.current.style.transform = `rotate(${angle}deg)`;
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [speed, direction]);

  const arcDeg = (Math.max(0, Math.min(100, arcPercent)) / 100) * 360;
  const cometBackground =
    direction === 'cw'
      ? `conic-gradient(from 0deg, rgba(0,0,0,0) 0deg, rgba(0,0,0,0) calc(360deg - ${arcDeg}deg), ${color} 360deg)`
      : `conic-gradient(from 0deg, ${color} 0deg, rgba(0,0,0,0) ${arcDeg}deg, rgba(0,0,0,0) 360deg)`;

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 rounded-[inherit]"
      style={{ boxSizing: 'border-box', padding: bandWidth, ...BAND_MASK }}
    >
      <div
        ref={cometRef}
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          width: side,
          height: side,
          marginTop: -side / 2,
          marginLeft: -side / 2,
          transformOrigin: 'center',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: cometBackground,
            filter: 'blur(5px)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: cometBackground,
            opacity: 0.75,
          }}
        />
      </div>
    </div>
  );
}
