import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { motion } from 'framer-motion';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export const Button = ({ className, variant = 'primary', size = 'md', ...props }) => {
  const variants = {
    primary: 'bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-hover)] shadow-lg shadow-green-900/20',
    secondary: 'bg-white border border-[var(--color-border)] text-[#061b31] hover:bg-slate-50 shadow-sm',
    ghost: 'bg-transparent text-[var(--color-primary)] hover:bg-green-50',
    outline: 'border-2 border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-green-50'
  };

  const sizes = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-6 py-3 text-sm font-bold',
    lg: 'px-8 py-4 text-base font-black uppercase tracking-widest'
  };

  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      className={cn(
        'inline-flex items-center justify-center rounded-xl transition-all active:scale-95 disabled:opacity-50',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  );
};

export const Card = ({ className, children, ...props }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={cn(
        'bg-white rounded-[32px] p-8 border border-[var(--color-border)] shadow-sm hover:shadow-xl transition-all duration-300',
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export const Badge = ({ children, color = 'green' }) => {
  const colors = {
    green: 'bg-green-50 text-green-700',
    blue: 'bg-blue-50 text-blue-700',
    amber: 'bg-amber-50 text-amber-700',
    red: 'bg-red-50 text-red-700'
  };

  return (
    <span className={cn('px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest', colors[color])}>
      {children}
    </span>
  );
};
