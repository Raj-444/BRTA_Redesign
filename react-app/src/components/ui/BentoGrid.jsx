import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../Primitives';

export const BentoGrid = ({ className, children }) => {
  return (
    <div
      className={cn(
        'mx-auto grid max-w-6xl grid-cols-1 gap-4 sm:gap-5 md:grid-cols-6',
        className
      )}
    >
      {children}
    </div>
  );
};

export const BentoGridItem = ({
  className,
  title,
  description,
  header,
  icon,
  badge,
  onClick,
  actionLabel,
  delay = 0,
}) => {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'group/bento relative overflow-hidden text-left flex flex-col justify-between gap-4 rounded-[20px] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-7 shadow-card transition-editorial hover:-translate-y-1 hover:border-[var(--color-primary-soft)] hover:shadow-elevated active:translate-y-0 focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]',
        className
      )}
    >
      {/* Subtle top emerald hairline that glides in on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[var(--color-primary)] via-[var(--color-primary)] to-[#B5892F] transition-transform duration-300 ease-out group-hover/bento:scale-x-100"
      />

      {header && <div className="w-full">{header}</div>}

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-[var(--color-bg-subtle)] text-[var(--color-primary)] transition-editorial group-hover/bento:bg-[var(--color-primary)] group-hover/bento:text-white">
            {icon}
          </div>
          {badge && (
            <span className="rounded-full border border-[var(--color-border)] bg-[var(--color-bg)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--color-text-secondary)] transition-colors group-hover/bento:border-[var(--color-primary-soft)] group-hover/bento:bg-[var(--color-primary-bg)] group-hover/bento:text-[var(--color-primary)]">
              {badge}
            </span>
          )}
        </div>

        <h3 className="mt-2 text-[17px] sm:text-[18px] font-bold leading-snug text-[var(--color-text)] transition-colors group-hover/bento:text-[var(--color-primary)]">
          {title}
        </h3>

        <p className="text-[14px] leading-relaxed text-[var(--color-text-secondary)]">
          {description}
        </p>

        {actionLabel && (
          <span className="mt-2.5 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[var(--color-primary)] transition-transform duration-200 group-hover/bento:translate-x-1">
            {actionLabel}
          </span>
        )}
      </div>
    </motion.button>
  );
};
