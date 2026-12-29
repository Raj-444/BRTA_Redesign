import React from 'react';
import { cn } from '../Primitives';

/* ==========================================================================
   SIGN PLATE — the one surface primitive.
   Rectilinear, 2px ink edge, optional hard offset shadow. Nothing else.
   ========================================================================== */
export const SignPlate = ({
  children,
  className,
  tone = 'white',       // white | yellow | ink | green | flat
  shadow = 'md',        // none | sm | md
  edge = true,
  as: Tag = 'div',
  ...rest
}) => {
  const tones = {
    white: 'bg-[var(--color-surface)] text-[var(--color-text)]',
    yellow: 'bg-[var(--sign-yellow)] text-[var(--ink)]',
    ink: 'bg-[var(--ink)] text-[var(--color-surface)]',
    green: 'bg-[var(--sign-green)] text-white',
    flat: 'bg-transparent text-[var(--color-text)]',
  };
  const shadows = {
    none: '',
    sm: 'shadow-[var(--shadow-plate-sm)]',
    md: 'shadow-[var(--shadow-plate)]',
  };

  return (
    <Tag
      className={cn(
        'rounded-[var(--radius-md)]',
        edge && 'border-2 border-[var(--color-border)]',
        tones[tone],
        shadows[shadow],
        className
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
};

/* ==========================================================================
   SIGN ICON — round = mandatory, triangle = caution, square = information.
   The frame is the semantic; the glyph inside is decorative.
   ========================================================================== */
export const SignIcon = ({ frame = 'square', children, size = 44, className }) => {
  const box = { width: size, height: size };

  if (frame === 'circle') {
    // Blue disc = mandatory instruction (Vienna Convention). A red ring would
    // read as prohibition, which is the opposite meaning.
    return (
      <span
        aria-hidden="true"
        style={box}
        className={cn(
          'inline-flex shrink-0 items-center justify-center rounded-full border-2 border-[var(--ink)] bg-[var(--sign-blue)] text-white',
          className
        )}
      >
        {children}
      </span>
    );
  }

  if (frame === 'triangle') {
    // Warning triangle: yellow field, red border, black glyph.
    return (
      <span aria-hidden="true" style={box} className={cn('relative inline-block shrink-0', className)}>
        <svg viewBox="0 0 44 44" className="absolute inset-0 h-full w-full">
          <path
            d="M22 4 L40.5 37 L3.5 37 Z"
            fill="var(--sign-yellow)"
            stroke="var(--sign-red)"
            strokeWidth="3"
            strokeLinejoin="round"
          />
        </svg>
        <span className="absolute inset-0 flex items-end justify-center pb-[7px] text-[var(--ink)]">
          {children}
        </span>
      </span>
    );
  }

  // Blue square = information / direction (Vienna Convention).
  return (
    <span
      aria-hidden="true"
      style={box}
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-[var(--radius-sm)] border-2 border-[var(--ink)] bg-[var(--sign-blue)] text-white',
        className
      )}
    >
      {children}
    </span>
  );
};

/* ==========================================================================
   LANE RULE — dashed road marking between bands.
   ========================================================================== */
export const LaneRule = ({ className, weight = 2 }) => (
  <div
    aria-hidden="true"
    className={cn('w-full', className)}
    style={{
      height: 0,
      borderTop: `${weight}px dashed var(--color-border)`,
    }}
  />
);

/* ==========================================================================
   NUMBER PLATE — vehicle / licence / reference numbers.
   White field, blue left rail, condensed mono, plate tracking.
   ========================================================================== */
export const NumberPlate = ({ value, caption, size = 'md', className, tone = 'white' }) => {
  const sizes = {
    sm: { text: 'text-[15px]', rail: 'w-[14px]', pad: 'px-3 py-1.5' },
    md: { text: 'text-[19px]', rail: 'w-[18px]', pad: 'px-4 py-2' },
    lg: { text: 'text-[26px]', rail: 'w-[22px]', pad: 'px-5 py-2.5' },
  };
  const s = sizes[size] || sizes.md;
  const plateTone =
    tone === 'ink'
      ? 'bg-[var(--ink)] text-[var(--color-surface)]'
      : 'bg-[var(--color-surface)] text-[var(--ink)]';

  return (
    <span className={cn('inline-flex flex-col gap-1', className)}>
      <span
        className={cn(
          'inline-flex items-stretch overflow-hidden rounded-[var(--radius-sm)] border-2 border-[var(--ink)]',
          plateTone
        )}
      >
        <span aria-hidden="true" className={cn('block shrink-0', s.rail, 'bg-[var(--sign-blue)]')} />
        <span
          className={cn(
            'block font-mono font-bold uppercase leading-none',
            s.text,
            s.pad,
            'tracking-[0.06em]'
          )}
          style={{ paddingTop: size === 'lg' ? 10 : 8, paddingBottom: size === 'lg' ? 10 : 8 }}
        >
          {value}
        </span>
      </span>
      {caption && (
        <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
          {caption}
        </span>
      )}
    </span>
  );
};

/* ==========================================================================
   SIGN BUTTON — two variants only: black plate (primary), yellow plate
   (attention / next step). Hard edge, offset shadow, press = shadow collapse.
   ========================================================================== */
export const SignButton = ({
  children,
  variant = 'primary',  // primary | attention | outline | ghost | danger
  size = 'md',
  className,
  as: Tag = 'button',
  ...rest
}) => {
  const variants = {
    primary:
      'bg-[var(--ink)] text-[var(--color-surface)] border-[var(--ink)] shadow-[var(--shadow-plate-sm)] hover:shadow-[var(--shadow-plate)]',
    attention:
      'bg-[var(--sign-yellow)] text-[var(--ink)] border-[var(--ink)] shadow-[var(--shadow-plate-sm)] hover:bg-[var(--sign-yellow-deep)] hover:shadow-[var(--shadow-plate)]',
    outline:
      'bg-[var(--color-surface)] text-[var(--ink)] border-[var(--ink)] shadow-none hover:bg-[var(--sign-yellow)]',
    ghost: 'bg-transparent text-[var(--ink)] border-transparent shadow-none hover:bg-[var(--color-bg-subtle)]',
    danger:
      'bg-[var(--sign-red)] text-white border-[var(--ink)] shadow-[var(--shadow-plate-sm)] hover:shadow-[var(--shadow-plate)]',
  };
  const sizes = {
    sm: 'min-h-[44px] px-3 py-1.5 text-[13px]',
    md: 'min-h-[44px] px-4 py-2.5 text-[14px]',
    lg: 'min-h-[52px] px-6 py-3 text-[16px]',
  };

  return (
    <Tag
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-[var(--radius-md)] border-2 font-bold uppercase tracking-[var(--tracking-plate)]',
        'transition-[box-shadow,background-color,transform] duration-150 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none',
        'focus-visible:outline-none focus-visible:shadow-[var(--shadow-focus)]',
        'disabled:cursor-not-allowed disabled:opacity-45 disabled:shadow-none',
        variants[variant],
        sizes[size],
        className
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
};

/* ==========================================================================
   SIGN FIELD — input/select/textarea with a plate edge and plate label.
   ========================================================================== */
export const SignField = ({
  label,
  hint,
  error,
  id,
  children,
  className,
  required,
}) => {
  const describedBy = [hint ? `${id}-hint` : null, error ? `${id}-error` : null]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      {label && (
        <label
          htmlFor={id}
          className="text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--color-text)]"
        >
          {label}
          {required && <span className="ml-1 text-[var(--sign-red)]">*</span>}
        </label>
      )}
      {React.isValidElement(children)
        ? React.cloneElement(children, {
            id,
            'aria-describedby': describedBy || undefined,
            'aria-invalid': error ? 'true' : undefined,
          })
        : children}
      {hint && !error && (
        <p id={`${id}-hint`} className="text-[12px] text-[var(--color-text-muted)]">
          {hint}
        </p>
      )}
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="flex items-start gap-1.5 text-[12px] font-bold text-[var(--sign-red)]"
        >
          {error}
        </p>
      )}
    </div>
  );
};

export const signInputClass = (hasError) =>
  cn(
    'w-full rounded-[var(--radius-md)] border-2 bg-[var(--color-surface)] px-3.5 py-2.5',
    'text-[15px] text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]',
    'transition-colors duration-150 focus:outline-none',
    hasError
      ? 'border-[var(--sign-red)]'
      : 'border-[var(--color-border)] focus:border-[var(--ink)] focus:bg-[var(--sign-yellow)]/0 focus:shadow-[var(--shadow-focus)]'
  );

/* ==========================================================================
   SIGN TAB — segmented tabs drawn as one plate with a sliding black cell.
   ========================================================================== */
export const SignTabs = ({ tabs, value, onChange, ariaLabel, className }) => (
  <div
    role="tablist"
    aria-label={ariaLabel}
    className={cn(
      'inline-flex flex-wrap items-stretch overflow-hidden rounded-[var(--radius-md)] border-2 border-[var(--ink)] bg-[var(--color-surface)]',
      className
    )}
  >
    {tabs.map((tab) => {
      const active = tab.value === value;
      return (
        <button
          key={tab.value}
          type="button"
          role="tab"
          aria-selected={active}
          onClick={() => onChange(tab.value)}
          className={cn(
            'inline-flex min-h-[44px] items-center gap-2 px-3.5 py-2 text-[13px] font-bold uppercase tracking-[0.06em] transition-colors duration-150',
            'focus-visible:outline-none focus-visible:shadow-[var(--shadow-focus)]',
            active
              ? 'bg-[var(--ink)] text-[var(--color-surface)]'
              : 'text-[var(--color-text-secondary)] hover:bg-[var(--sign-yellow)] hover:text-[var(--ink)]',
            tab.value !== tabs[0].value && 'border-l-2 border-[var(--ink)]'
          )}
        >
          {tab.icon ? <tab.icon size={15} strokeWidth={2.2} aria-hidden="true" /> : null}
          <span>{tab.label}</span>
        </button>
      );
    })}
  </div>
);

/* ==========================================================================
   ROUTE STRIP — the wayfinding device: a destination list with distances,
   used for "next steps" and for the service journey.
   ========================================================================== */
export const RouteStrip = ({ items, className }) => (
  <ol className={cn('divide-y-2 divide-dashed divide-[var(--color-border-soft)]', className)}>
    {items.map((item, i) => (
      <li key={item.key || i} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
        <span
          aria-hidden="true"
          className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border-2 border-[var(--ink)] bg-[var(--sign-yellow)] font-mono text-[12px] font-bold text-[var(--ink)]"
        >
          {item.step}
        </span>
        <span className="min-w-0">
          <span className="block text-[14.5px] font-bold leading-snug text-[var(--color-text)]">
            {item.title}
          </span>
          {item.note && (
            <span className="block text-[12.5px] text-[var(--color-text-secondary)]">{item.note}</span>
          )}
        </span>
      </li>
    ))}
  </ol>
);