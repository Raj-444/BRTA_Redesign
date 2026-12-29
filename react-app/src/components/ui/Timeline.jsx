import React, { useEffect, useRef, useState } from 'react';
import { useScroll, useTransform, motion } from 'framer-motion';

export const Timeline = ({ data, heading, subheading }) => {
  const ref = useRef(null);
  const containerRef = useRef(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const updateHeight = () => {
      if (ref.current) {
        setHeight(ref.current.getBoundingClientRect().height);
      }
    };
    updateHeight();
    window.addEventListener('resize', updateHeight);
    return () => window.removeEventListener('resize', updateHeight);
  }, [data]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 20%', 'end 65%'],
  });

  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  return (
    <div className="w-full" ref={containerRef}>
      {(heading || subheading) && (
        <div className="mb-8">
          {heading && (
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--color-text)]">
              {heading}
            </h2>
          )}
          {subheading && (
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-[var(--color-text-secondary)]">
              {subheading}
            </p>
          )}
        </div>
      )}

      <div ref={ref} className="relative pb-6">
        {data.map((item, index) => (
          <div
            key={index}
            className="flex justify-start pt-6 first:pt-2 md:gap-8 md:pt-10"
          >
            <div className="sticky top-28 z-20 flex max-w-xs items-start self-start md:w-56 md:shrink-0">
              <div className="absolute left-0 flex h-10 w-10 items-center justify-center rounded-full border-2 border-[var(--color-primary)] bg-[var(--color-surface)] text-sm font-bold text-[var(--color-primary)] shadow-card">
                {item.stepNumber}
              </div>
              <div className="hidden pl-14 pt-1.5 md:block">
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-primary)]">
                  {item.badge}
                </p>
                <h3 className="mt-0.5 text-lg font-bold text-[var(--color-text)]">
                  {item.title}
                </h3>
              </div>
            </div>

            <div className="relative w-full pl-14 md:pl-0">
              <div className="mb-2 md:hidden">
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-primary)]">
                  {item.badge}
                </span>
                <h3 className="text-lg font-bold text-[var(--color-text)]">
                  {item.title}
                </h3>
              </div>
              <div className="rounded-[20px] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:p-6 shadow-card">
                {item.content}
              </div>
            </div>
          </div>
        ))}

        {/* Scroll-linked BRTA Green -> Civic Gold progress beam */}
        <div
          style={{ height: `${height}px` }}
          className="absolute left-[19px] top-0 w-[2px] overflow-hidden bg-[var(--color-border)]"
        >
          <motion.div
            style={{ height: heightTransform, opacity: opacityTransform }}
            className="absolute inset-x-0 top-0 w-[2px] rounded-full bg-gradient-to-b from-[var(--color-primary)] via-[var(--color-primary)] to-[#C8A951]"
          />
        </div>
      </div>
    </div>
  );
};
