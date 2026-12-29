import React, { useEffect, useRef, useState } from 'react';

/**
 * Motion primitives — CSS-transition based on purpose.
 *
 * Why not animate with a JS group: an entrance animation that can stall
 * (throttled rAF, an interrupted variant timeline) leaves content stuck at
 * partial opacity — real content invisible. Here the *final* state is set by a
 * class, so the browser always lands on visible content; the transition is only
 * the polish on the way there. A timer fallback forces the class in case
 * IntersectionObserver never fires.
 *
 * Contract for every primitive below:
 *  • final state is visible regardless of animation
 *  • one-shot (never re-hides after scrolling back)
 *  • `prefers-reduced-motion` drops movement, keeps the opacity change
 *  • transforms/opacity only
 */

const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

const useRevealed = ({ delay = 0, timeout = 1200 } = {}) => {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    // No IntersectionObserver (very old engine) → show immediately.
    if (typeof IntersectionObserver === 'undefined') {
      setShown(true);
      return undefined;
    }

    let done = false;
    const reveal = () => {
      if (done) return;
      done = true;
      // transition-delay is applied in CSS, not here
      setShown(true);
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            reveal();
            io.disconnect();
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.01 }
    );

    io.observe(el);

    // Safety net: if IO never reports (throttled tab, exotic browser),
    // content must still be visible.
    const t = setTimeout(reveal, timeout);

    return () => {
      io.disconnect();
      clearTimeout(t);
    };
  }, [timeout]);

  return { ref, shown };
};

/** Fade + short rise on first view. */
export const Reveal = ({
  children,
  delay = 0,
  y = 16,
  className = '',
  as: Tag = 'div',
  ...rest
}) => {
  const { ref, shown } = useRevealed();
  const reduce =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  return (
    <Tag
      ref={ref}
      className={className}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown || reduce ? 'none' : `translate3d(0, ${y}px, 0)`,
        transition: reduce
          ? 'opacity 1ms linear'
          : `opacity 550ms ${EASE} ${delay}ms, transform 550ms ${EASE} ${delay}ms`,
        willChange: shown ? 'auto' : 'opacity, transform',
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
};

/**
 * Staggered reveal for a group of children.
 * Children opt in with <StaggerItem>. Delay is computed by index in CSS
 * custom property so no JS timeline is needed.
 */
export const Stagger = ({ children, className = '', stagger = 0.06, delay = 0 }) => {
  const { ref, shown } = useRevealed();

  return (
    <div
      ref={ref}
      className={className}
      data-stagger-shown={shown ? 'true' : 'false'}
      style={{ '--stagger-step': `${stagger}s`, '--stagger-base': `${delay}s` }}
    >
      {React.Children.map(children, (child, i) => {
        if (!React.isValidElement(child)) return child;
        return React.cloneElement(child, { __index: i, __shown: shown });
      })}
    </div>
  );
};

export const StaggerItem = ({ children, className = '', y = 14, __index = 0, __shown = false }) => {
  const reduce =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  return (
    <div
      className={className}
      style={{
        opacity: __shown ? 1 : 0,
        transform: __shown || reduce ? 'none' : `translate3d(0, ${y}px, 0)`,
        transition: reduce
          ? 'opacity 1ms linear'
          : `opacity 450ms ${EASE} ${`calc(var(--stagger-base, 0s) + var(--stagger-step, 0.06s) * ${__index})`}, transform 450ms ${EASE} ${`calc(var(--stagger-base, 0s) + var(--stagger-step, 0.06s) * ${__index})`}`,
      }}
    >
      {children}
    </div>
  );
};

/** Count-up on first view. Always ends exactly on `value`. */
export const CountUp = ({
  value,
  duration = 1100,
  format = (n) => String(Math.round(n)),
  className = '',
}) => {
  const { ref, shown } = useRevealed();
  const [display, setDisplay] = useState(0);
  const reduce =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (!shown) return undefined;
    if (reduce) {
      setDisplay(value);
      return undefined;
    }

    let raf = 0;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(value * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
      else setDisplay(value); // guarantee the exact final figure
    };
    raf = requestAnimationFrame(tick);

    // If rAF is throttled the value must still land
    const guard = setTimeout(() => setDisplay(value), duration + 400);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(guard);
    };
  }, [shown, value, duration, reduce]);

  return (
    <span ref={ref} className={className}>
      {format(display)}
    </span>
  );
};

/**
 * Number that eases to a new value. Uses rAF (not a spring) and always lands
 * on the exact target, with a timeout guard.
 */
export const SpringNumber = ({ value, format = (n) => String(Math.round(n)), className = '' }) => {
  const [display, setDisplay] = useState(value);
  const fromRef = useRef(value);
  const targetRef = useRef(value);

  useEffect(() => {
    if (value === targetRef.current) return undefined;
    const from = fromRef.current;
    targetRef.current = value;

    let raf = 0;
    const start = performance.now();
    const dur = 380;

    const tick = (now) => {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      const next = from + (value - from) * eased;
      setDisplay(next);
      fromRef.current = next;
      if (p < 1) raf = requestAnimationFrame(tick);
      else {
        setDisplay(value);
        fromRef.current = value;
      }
    };
    raf = requestAnimationFrame(tick);
    const guard = setTimeout(() => {
      setDisplay(value);
      fromRef.current = value;
    }, dur + 300);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(guard);
    };
  }, [value]);

  return <span className={className}>{format(display)}</span>;
};

/** Hover/press lift. Pure CSS — cannot stall. */
export const HoverLift = ({ children, className = '', lift = 3, disabled = false }) => {
  if (disabled) return <div className={className}>{children}</div>;
  return (
    <div
      className={`motion-lift ${className}`}
      style={{ '--lift': `${lift}px` }}
    >
      {children}
    </div>
  );
};

/**
 * Panel swap cross-fade, keyed by `panelKey`. Uses a CSS animation with a
 * forwards fill so the panel always ends visible.
 */
export const PanelSwap = ({ children, panelKey, className = '' }) => (
  <div key={panelKey} className={`motion-panel ${className}`}>
    {children}
  </div>
);