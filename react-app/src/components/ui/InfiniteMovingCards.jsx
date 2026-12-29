import React from 'react';
import { cn } from '../Primitives';

export const InfiniteMovingCards = ({
  items,
  speed = 'normal',
  pauseOnHover = true,
  className,
}) => {
  const durationMap = {
    fast: '26s',
    normal: '46s',
    slow: '68s',
  };

  return (
    <div
      className={cn(
        'relative z-10 w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_6%,white_94%,transparent)]',
        className
      )}
    >
      <ul
        style={{ '--marquee-duration': durationMap[speed] || '46s' }}
        className={cn(
          'flex w-max min-w-full shrink-0 flex-nowrap gap-4 py-2 animate-brta-marquee',
          pauseOnHover && 'hover:[animation-play-state:paused]'
        )}
      >
        {[...items, ...items].map((item, idx) => (
          <li
            key={`${item.title}-${idx}`}
            className="w-[300px] sm:w-[350px] shrink-0 rounded-[16px] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-card transition-editorial hover:-translate-y-0.5 hover:border-[var(--color-primary-soft)] hover:shadow-elevated"
          >
            <p className="text-[14.5px] leading-relaxed text-[var(--color-text)]">
              “{item.quote}”
            </p>
            <div className="mt-5 flex items-center justify-between border-t border-[var(--color-border)] pt-3.5">
              <div>
                <p className="text-[13px] font-semibold text-[var(--color-text)]">{item.name}</p>
                <p className="text-[11.5px] text-[var(--color-text-muted)]">{item.title}</p>
              </div>
              {item.tag && (
                <span className="rounded-full bg-[var(--color-primary-bg)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--color-primary)]">
                  {item.tag}
                </span>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};
