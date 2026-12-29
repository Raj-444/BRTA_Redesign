import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../Primitives';

export function PointerHighlight({
  children,
  rectangleClassName,
  pointerClassName,
  containerClassName,
}) {
  const containerRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const updateSize = () => {
      if (containerRef.current) {
        const { width, height } = containerRef.current.getBoundingClientRect();
        setDimensions({ width, height });
      }
    };

    updateSize();
    const resizeObserver = new ResizeObserver(updateSize);
    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    return () => resizeObserver.disconnect();
  }, [children]);

  return (
    <span
      className={cn('relative inline-block w-fit px-1.5 py-0.5', containerClassName)}
      ref={containerRef}
    >
      <span className="relative z-10">{children}</span>
      {dimensions.width > 0 && dimensions.height > 0 && (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          <motion.span
            className={cn(
              'absolute inset-0 block rounded-[8px] border-2 border-[var(--color-primary)] bg-[var(--color-primary)]/[0.06]',
              rectangleClassName
            )}
            initial={{ width: 0, height: 0 }}
            whileInView={{ width: dimensions.width, height: dimensions.height }}
            viewport={{ once: true }}
            transition={{ duration: 0.85, ease: 'easeInOut' }}
          />
          <motion.span
            className="pointer-events-none absolute block"
            initial={{ opacity: 0, x: 0, y: 0 }}
            whileInView={{
              opacity: 1,
              x: dimensions.width + 2,
              y: dimensions.height + 2,
            }}
            viewport={{ once: true }}
            style={{ rotate: -90 }}
            transition={{
              opacity: { duration: 0.15 },
              duration: 0.85,
              ease: 'easeInOut',
            }}
          >
            <svg
              stroke="currentColor"
              fill="currentColor"
              strokeWidth="1"
              viewBox="0 0 16 16"
              height="16"
              width="16"
              className={cn('text-[var(--color-primary)]', pointerClassName)}
            >
              <path d="M14.082 2.182a.5.5 0 0 1 .103.557L8.528 15.467a.5.5 0 0 1-.917-.007L5.57 10.694.803 8.652a.5.5 0 0 1-.006-.916l12.728-5.657a.5.5 0 0 1 .556.103z" />
            </svg>
          </motion.span>
        </motion.span>
      )}
    </span>
  );
}
