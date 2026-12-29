import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../Primitives';

export const FloatingDock = ({ items, className }) => {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  return (
    <div
      className={cn(
        'fixed bottom-5 left-1/2 z-40 -translate-x-1/2 print:hidden',
        className
      )}
    >
      <nav
        aria-label="Quick Citizen Dock"
        className="flex items-center gap-1 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-2 py-1.5 shadow-elevated backdrop-blur-md"
      >
        {items.map((item, idx) => {
          const Icon = item.icon;
          const isHovered = hoveredIdx === idx;
          return (
            <button
              key={item.id}
              type="button"
              onClick={item.onClick}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              aria-label={item.label}
              className="relative flex flex-col items-center"
            >
              <AnimatePresence>
                {isHovered && (
                  <motion.span
                    initial={{ opacity: 0, y: 4, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 2, scale: 0.96 }}
                    transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                    className="pointer-events-none absolute -top-9 whitespace-nowrap rounded-[8px] bg-[var(--color-text)] px-2.5 py-1 text-[11px] font-medium text-[var(--color-bg)] shadow-card"
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>

              <motion.span
                animate={{
                  scale: isHovered ? 1.08 : 1,
                  y: isHovered ? -1.5 : 0,
                }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className={cn(
                  'flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-200',
                  item.active
                    ? 'hc-invert bg-[var(--color-primary)] text-white'
                    : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-primary-bg)] hover:text-[var(--color-primary)]'
                )}
              >
                <Icon size={18} strokeWidth={1.75} />
              </motion.span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};
