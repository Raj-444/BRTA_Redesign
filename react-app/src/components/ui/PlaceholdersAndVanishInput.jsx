import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, ArrowRight, X } from 'lucide-react';
import { cn } from '../Primitives';

export function PlaceholdersAndVanishInput({
  placeholders,
  value,
  onChange,
  onSubmit,
  onClear,
  className,
  ariaLabel = 'Search BRTA services',
}) {
  const [currentPlaceholder, setCurrentPlaceholder] = useState(0);
  const intervalRef = useRef(null);

  useEffect(() => {
    setCurrentPlaceholder(0);
    intervalRef.current = setInterval(() => {
      setCurrentPlaceholder((prev) => (prev + 1) % placeholders.length);
    }, 3600);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [placeholders]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) onSubmit(e);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        'relative flex w-full items-center rounded-[14px] border border-[var(--color-border-strong)] bg-[var(--color-surface)] p-1.5 shadow-card transition-editorial hover:border-[var(--color-primary-soft)] focus-within:border-[var(--color-primary)] focus-within:shadow-focus',
        className
      )}
    >
      <div className="flex items-center pl-3.5 text-[var(--color-text-muted)]">
        <Search size={19} strokeWidth={1.75} />
      </div>

      <div className="relative flex-1">
        <input
          type="text"
          value={value}
          onChange={onChange}
          aria-label={ariaLabel}
          className="w-full bg-transparent px-3 py-2.5 text-[15px] text-[var(--color-text)] focus:outline-none"
        />

        {!value && (
          <div className="pointer-events-none absolute inset-0 flex items-center overflow-hidden px-3">
            <AnimatePresence mode="wait">
              <motion.p
                key={`placeholder-${currentPlaceholder}`}
                initial={{ y: 6, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -6, opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="truncate text-[14.5px] text-[var(--color-text-muted)]"
              >
                {placeholders[currentPlaceholder]}
              </motion.p>
            </AnimatePresence>
          </div>
        )}
      </div>

      {value && onClear && (
        <button
          type="button"
          onClick={onClear}
          aria-label="Clear search"
          className="mr-1.5 flex h-8 w-8 items-center justify-center rounded-[8px] text-[var(--color-text-muted)] transition-colors hover:bg-[var(--color-bg-subtle)] hover:text-[var(--color-text)]"
        >
          <X size={17} strokeWidth={1.75} />
        </button>
      )}

      <button
        type="submit"
        aria-label="Submit search"
        className="hc-invert group flex h-10 items-center justify-center gap-1.5 rounded-[10px] bg-[var(--color-primary)] px-4 text-sm font-semibold text-white transition-editorial hover:bg-[var(--color-primary-hover)] active:scale-[0.98]"
      >
        <ArrowRight
          size={17}
          strokeWidth={2}
          className="transition-transform duration-200 group-hover:translate-x-0.5"
        />
      </button>
    </form>
  );
}
