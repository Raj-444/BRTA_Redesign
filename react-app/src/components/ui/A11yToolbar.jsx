import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { Minus, Plus, Contrast, ScanLine, RotateCcw, Accessibility, X } from 'lucide-react';
import { useA11y } from '../../context/A11yContext';
import { cn } from '../Primitives';

/**
 * Persistent, compact accessibility toolbar.
 *
 * Desktop: inline in the black government identity bar → controls inherit
 * currentColor and hover on translucent white, because a dark text colour
 * would be invisible there. Mobile: floating yellow plate that opens a light
 * sheet (tone="light").
 */
export const A11yToolbar = () => {
  const {
    lang,
    contrast,
    toggleContrast,
    increaseFont,
    decreaseFont,
    resetFont,
    canIncreaseFont,
    canDecreaseFont,
    fontSize,
    readingGuide,
    toggleReadingGuide,
  } = useA11y();
  const [open, setOpen] = useState(false);

  const label = (bn, en) => (lang === 'bn' ? bn : en);

  const controls = (tone) => {
    const idle =
      tone === 'dark'
        ? 'text-[var(--color-surface)] hover:bg-white/15'
        : 'text-[var(--color-text)] hover:bg-[var(--color-bg-subtle)]';
    const pressed = 'bg-[var(--sign-yellow)] text-[var(--ink)]';

    return (
      <>
        <div role="group" aria-label={label('লেখার আকার', 'Text size')} className="flex items-center gap-0.5">
          <button
            type="button"
            onClick={decreaseFont}
            disabled={!canDecreaseFont}
            aria-label={label('লেখার আকার ছোট করুন', 'Decrease text size')}
            className={cn(
              'flex h-11 w-11 items-center justify-center rounded-[var(--radius-sm)] transition-colors disabled:opacity-40',
              idle
            )}
          >
            <Minus size={14} strokeWidth={2.4} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={resetFont}
            aria-label={label('স্বাভাবিক আকারে ফেরান', 'Reset text size')}
            title={`${Math.round(fontSize * 100)}%`}
            className={cn(
              'flex h-11 min-w-[44px] items-center justify-center rounded-[var(--radius-sm)] px-1 text-[13px] font-bold transition-colors',
              idle
            )}
          >
            {label('অ', 'A')}
          </button>
          <button
            type="button"
            onClick={increaseFont}
            disabled={!canIncreaseFont}
            aria-label={label('লেখার আকার বড় করুন', 'Increase text size')}
            className={cn(
              'flex h-11 w-11 items-center justify-center rounded-[var(--radius-sm)] transition-colors disabled:opacity-40',
              idle
            )}
          >
            <Plus size={14} strokeWidth={2.4} aria-hidden="true" />
          </button>
        </div>

        <span aria-hidden="true" className="h-5 w-px bg-current opacity-30" />

        <button
          type="button"
          onClick={toggleContrast}
          aria-pressed={contrast}
          aria-label={label('উচ্চ কনট্রাস্ট মোড', 'High contrast mode')}
          className={cn(
            'inline-flex h-11 min-w-[44px] items-center justify-center gap-1.5 rounded-[var(--radius-sm)] px-2.5 text-[12px] font-bold uppercase tracking-[0.06em] transition-colors',
            contrast ? pressed : idle
          )}
        >
          <Contrast size={15} strokeWidth={2.4} aria-hidden="true" />
          <span className="hidden lg:inline">{label('কনট্রাস্ট', 'Contrast')}</span>
        </button>

        <button
          type="button"
          onClick={toggleReadingGuide}
          aria-pressed={readingGuide}
          aria-label={label('পড়ার গাইড চালু করুন', 'Reading guide ruler')}
          className={cn(
            'inline-flex h-11 min-w-[44px] items-center justify-center gap-1.5 rounded-[var(--radius-sm)] px-2.5 text-[12px] font-bold uppercase tracking-[0.06em] transition-colors',
            readingGuide ? pressed : idle
          )}
        >
          <ScanLine size={15} strokeWidth={2.4} aria-hidden="true" />
          <span className="hidden lg:inline">{label('পড়ার গাইড', 'Reading guide')}</span>
        </button>

        <button
          type="button"
          onClick={resetFont}
          aria-label={label('সব সেটিংস রিসেট করুন', 'Reset all display settings')}
          title={label('রিসেট', 'Reset')}
          className={cn(
            'flex h-11 w-11 items-center justify-center rounded-[var(--radius-sm)] transition-colors',
            idle
          )}
        >
          <RotateCcw size={14} strokeWidth={2.4} aria-hidden="true" />
        </button>
      </>
    );
  };

  return (
    <>
      <div
        role="toolbar"
        aria-label={label('অ্যাক্সেসিবিলিটি টুলবার', 'Accessibility toolbar')}
        className="hidden items-center gap-0.5 text-[var(--color-surface)] sm:flex"
      >
        <Accessibility size={15} strokeWidth={2.4} className="mr-1 shrink-0" aria-hidden="true" />
        {controls('dark')}
      </div>

      {typeof document !== 'undefined' &&
        createPortal(
          <>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label={label('অ্যাক্সেসিবিলিটি সেটিংস খুলুন', 'Open accessibility settings')}
              aria-haspopup="dialog"
              className="fixed bottom-[76px] left-3 z-[70] flex h-11 w-11 items-center justify-center rounded-[var(--radius-sm)] border-2 border-[var(--ink)] bg-[var(--sign-yellow)] text-[var(--ink)] shadow-[var(--shadow-plate-sm)] sm:hidden print:hidden"
            >
              <Accessibility size={20} strokeWidth={2.4} aria-hidden="true" />
            </button>

            {open && (
              <div
                role="dialog"
                aria-modal="true"
                aria-label={label('অ্যাক্সেসিবিলিটি সেটিংস', 'Accessibility settings')}
                className="fixed inset-0 z-[110] flex items-end justify-center bg-black/60 p-0 sm:hidden"
                onClick={(e) => {
                  if (e.target === e.currentTarget) setOpen(false);
                }}
              >
                <div className="w-full border-t-2 border-[var(--ink)] bg-[var(--color-surface)] p-4 pb-8">
                  <div className="mb-3 flex items-center justify-between">
                    <p className="text-[14px] font-extrabold uppercase tracking-[0.06em] text-[var(--color-text)]">
                      {label('অ্যাক্সেসিবিলিটি সেটিংস', 'Accessibility settings')}
                    </p>
                    <button
                      type="button"
                      onClick={() => setOpen(false)}
                      aria-label={label('বন্ধ করুন', 'Close')}
                      className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-sm)] border-2 border-[var(--ink)] text-[var(--color-text)]"
                    >
                      <X size={20} strokeWidth={2.4} aria-hidden="true" />
                    </button>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">{controls('light')}</div>
                </div>
              </div>
            )}
          </>,
          document.body
        )}
    </>
  );
};