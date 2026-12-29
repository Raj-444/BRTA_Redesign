import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Loader2, Check } from 'lucide-react';
import { cn } from '../Primitives';

export const StatefulButton = ({
  children,
  onClick,
  className,
  type = 'button',
  ...props
}) => {
  const [status, setStatus] = useState('idle');

  const handleClick = async (e) => {
    if (status === 'loading') return;
    setStatus('loading');
    try {
      await new Promise((r) => setTimeout(r, 360));
      if (onClick) await onClick(e);
      setStatus('success');
      setTimeout(() => setStatus('idle'), 1500);
    } catch {
      setStatus('idle');
    }
  };

  return (
    <motion.button
      type={type}
      whileTap={{ scale: 0.98 }}
      onClick={handleClick}
      className={cn(
        'hc-invert inline-flex items-center justify-center gap-2 rounded-[10px] bg-[var(--color-primary)] px-5 py-2.5 text-[14px] font-semibold text-white shadow-card transition-editorial hover:-translate-y-[1px] hover:bg-[var(--color-primary-hover)] active:translate-y-0 disabled:opacity-60',
        className
      )}
      {...props}
    >
      {status === 'loading' && <Loader2 size={15} strokeWidth={2} className="animate-spin" />}
      {status === 'success' && <Check size={15} strokeWidth={2.25} />}
      <span>{children}</span>
    </motion.button>
  );
};
