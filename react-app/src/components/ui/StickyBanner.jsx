import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { cn } from '../Primitives';

// Ported from Hermes-Skill Aceternity (assets/aceternity/sticky-banner)
export const StickyBanner = ({ className, children }) => {
  const [open, setOpen] = useState(true);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.25, ease: 'easeInOut' }}
          className={cn(
            'relative z-[60] flex w-full items-center justify-center overflow-hidden bg-[var(--color-primary-hover)] px-10 py-2 text-xs font-medium text-white',
            className
          )}
        >
          <div className="mx-auto flex max-w-6xl items-center justify-center gap-2 text-center">
            {children}
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Dismiss announcement"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-[6px] p-1 text-white/80 hover:bg-white/10 hover:text-white"
          >
            <X size={15} strokeWidth={2} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
