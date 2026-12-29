import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../Primitives';

export const AnimatedTabs = ({
  tabs,
  activeValue,
  onChange,
  layoutId = 'brta-active-tab',
  className,
}) => {
  return (
    <div
      role="tablist"
      className={cn(
        'inline-flex flex-wrap items-center gap-1 rounded-[12px] border border-[var(--color-border)] bg-[var(--color-bg-subtle)] p-1',
        className
      )}
    >
      {tabs.map((tab) => {
        const isActive = tab.value === activeValue;
        const Icon = tab.icon;
        return (
          <button
            key={tab.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.value)}
            className={cn(
              'relative inline-flex min-h-[44px] items-center gap-2 rounded-[8px] px-4 py-2 text-[13.5px] font-semibold transition-colors duration-200',
              isActive
                ? 'text-white'
                : 'text-[var(--color-text-secondary)] hover:bg-white/60 hover:text-[var(--color-text)]'
            )}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="hc-invert absolute inset-0 rounded-[8px] bg-[var(--color-primary)] shadow-card"
              />
            )}
            <span className="relative z-10 inline-flex items-center gap-2">
              {Icon && <Icon size={16} strokeWidth={1.75} />}
              {tab.label}
            </span>
          </button>
        );
      })}
    </div>
  );
};
