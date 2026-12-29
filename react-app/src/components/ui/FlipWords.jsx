import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '../Primitives';

// Ported from Hermes-Skill Aceternity (assets/aceternity/flip-words)
// Word-level transition preserves Bangla conjunct clusters (যুক্তাক্ষর) cleanly.
export const FlipWords = ({ words, duration = 2800, className }) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    setIndex(0);
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, duration);
    return () => clearInterval(id);
  }, [words, duration]);

  return (
    <span className={cn('relative inline-flex overflow-hidden align-bottom', className)}>
      <AnimatePresence mode="wait">
        <motion.span
          key={words[index]}
          initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -12, filter: 'blur(4px)' }}
          transition={{ type: 'spring', stiffness: 180, damping: 18 }}
          className="inline-block font-extrabold text-[var(--color-primary)]"
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};
