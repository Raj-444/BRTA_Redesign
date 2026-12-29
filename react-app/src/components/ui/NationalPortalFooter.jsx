import React, { useEffect, useState } from 'react';
import { ChevronUp, Phone, MessageSquareWarning } from 'lucide-react';
import { useA11y } from '../../context/A11yContext';
import { toBnDigits } from '../../data/brtaData';

/**
 * National Portal plumbing footer — the framework layer under the BRTA footer.
 *
 * Signage treatment: the original framework illustration is a pastoral scene;
 * here the same band is redrawn as *road*. A lane runs edge to edge with a
 * dashed centre marking, a kilometre post, a destination gantry carrying the
 * helpline and domain, and the national memorial / flag / sun as flat
 * silhouette signs on the horizon. Same information, signage grammar.
 *
 * Partner marks are placeholders — production must drop in the official
 * a2i / Cabinet Division / ICT Division / UNDP files from the National Portal
 * kit.
 */
export const NationalPortalFooter = () => {
  const { lang } = useA11y();
  const [showTop, setShowTop] = useState(false);
  const [stamp, setStamp] = useState('');

  useEffect(() => {
    try {
      const d = new Date();
      const date = d.toLocaleDateString(lang === 'bn' ? 'bn-BD' : 'en-GB', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      });
      const time = d.toLocaleTimeString(lang === 'bn' ? 'bn-BD' : 'en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      });
      setStamp(`${date}, ${time}`);
    } catch {
      setStamp('');
    }
  }, [lang]);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <div className="border-t-2 border-[var(--ink)] bg-[var(--ink)] text-[var(--color-surface)]">
      {/* ================= ROAD BAND ================= */}
      <div aria-hidden="true" className="relative overflow-hidden border-b-2 border-[var(--sign-yellow)]">
        <svg
          viewBox="0 0 1200 120"
          className="block h-[74px] w-full sm:h-[96px] lg:h-[116px]"
          preserveAspectRatio="xMidYMax slice"
          role="presentation"
        >
          {/* road bed + lane edges */}
          <rect x="0" y="86" width="1200" height="34" fill="#1c1c1c" />
          <rect x="0" y="86" width="1200" height="3" fill="#ffd400" />
          <rect x="0" y="117" width="1200" height="3" fill="#ffd400" />

          {/* dashed centre marking */}
          <g fill="#ffd400">
            {Array.from({ length: 25 }).map((_, i) => (
              <rect key={i} x={i * 48 + 8} y="101" width="26" height="4" />
            ))}
          </g>

          {/* kilometre post, left */}
          <g>
            <rect x="84" y="52" width="4" height="34" fill="#ffd400" />
            <rect x="70" y="38" width="32" height="18" fill="#ffd400" />
            <text x="86" y="51" textAnchor="middle" fill="#111111" fontSize="11" fontWeight="800" fontFamily="monospace">
              0
            </text>
          </g>

          {/* destination gantry, centre */}
          <g>
            <rect x="468" y="18" width="264" height="42" fill="#ffd400" />
            <rect x="478" y="18" width="4" height="28" fill="#ffd400" />
            <rect x="718" y="18" width="4" height="28" fill="#ffd400" />
            <text x="600" y="38" textAnchor="middle" fill="#111111" fontSize="13" fontWeight="800" fontFamily="monospace">
              ঢাকা · DHAKA
            </text>
            <text x="600" y="53" textAnchor="middle" fill="#111111" fontSize="10" fontWeight="700" fontFamily="monospace">
              16107 · brta.gov.bd
            </text>
          </g>

          {/* national memorial — flat silhouette signs */}
          <g fill="#ffd400">
            <polygon points="986,86 1003,58 1020,86" opacity="0.95" />
            <polygon points="1012,86 1032,30 1052,86" opacity="0.9" />
            <polygon points="1044,86 1064,12 1084,86" opacity="0.85" />
            <polygon points="1076,86 1092,48 1108,86" opacity="0.8" />
          </g>

          {/* flag */}
          <g>
            <rect x="932" y="24" width="3" height="62" fill="#ffd400" />
            <rect x="935" y="28" width="44" height="27" fill="#006a4e" />
            <circle cx="958" cy="41.5" r="9" fill="#f42a41" />
          </g>

          {/* sun disc */}
          <circle cx="1152" cy="32" r="24" fill="#b3261e" opacity="0.92" />
        </svg>
      </div>

      {/* ================= LEGAL + PARTNER PLATE ================= */}
      <div className="mx-auto flex max-w-[1340px] flex-col gap-6 px-4 py-7 sm:px-6 lg:flex-row lg:items-start lg:justify-between lg:px-8">
        <div className="max-w-xl">
          <p className="text-[13px] font-bold uppercase leading-snug tracking-[0.05em] text-[var(--color-surface)]">
            {lang === 'bn'
              ? `© ${toBnDigits(2026)} সর্বস্বত্ব সংরক্ষিত বাংলাদেশ.গব.বিডি (জাতীয় পোর্টাল)`
              : '© 2026 All rights reserved. Bangladesh.gov.bd (National Portal)'}
          </p>
          <p className="mt-1.5 text-[12px] text-[#b9b7b0]">
            {lang === 'bn' ? `সাইটটি শেষ হাল-নাগাদ করা হয়েছে: ${stamp}` : `Site last updated: ${stamp}`}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <a
              href="tel:16107"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[var(--radius-sm)] border-2 border-[var(--sign-yellow)] px-3 text-[12px] font-bold uppercase tracking-[0.06em] text-[var(--sign-yellow)] transition-colors hover:bg-[var(--sign-yellow)] hover:text-[var(--ink)]"
            >
              <Phone size={14} strokeWidth={2.4} aria-hidden="true" />
              ১৬১০৭
            </a>
            <a
              href="https://grs.gov.bd/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[var(--radius-sm)] border-2 border-[var(--color-surface)] px-3 text-[12px] font-bold uppercase tracking-[0.06em] text-[var(--color-surface)] transition-colors hover:bg-[var(--color-surface)] hover:text-[var(--ink)]"
            >
              <MessageSquareWarning size={14} strokeWidth={2.4} aria-hidden="true" />
              {lang === 'bn' ? 'অভিযোগ (GRS)' : 'Complaint (GRS)'}
            </a>
          </div>
        </div>

        <div className="lg:text-right">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--sign-yellow)]">
            {lang === 'bn' ? 'পরিকল্পনা এবং বাস্তবায়ন' : 'Planning and implementation'}
          </p>
          <ul className="mt-2.5 flex flex-wrap items-stretch gap-2 lg:justify-end">
            {[
              { top: 'a2i', sub: 'Innovate for all' },
              { top: 'Cabinet Division', sub: 'Govt. of Bangladesh' },
              { top: 'ICT Division', sub: 'Future is here' },
              { top: 'UNDP', sub: 'Bangladesh' },
            ].map((org) => (
              <li
                key={org.top}
                className="flex min-h-[48px] min-w-[128px] flex-col justify-center rounded-[var(--radius-sm)] border border-[#4a4a4a] px-3 py-1.5"
              >
                <span className="block text-[11.5px] font-bold uppercase leading-tight tracking-[0.04em] text-[var(--color-surface)]">
                  {org.top}
                </span>
                <span className="block text-[9.5px] uppercase leading-tight tracking-[0.1em] text-[#9c9a94]">
                  {org.sub}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ---------- Scroll-to-top ---------- */}
      {showTop && (
        <button
          type="button"
          onClick={scrollTop}
          aria-label={lang === 'bn' ? 'উপরে ফিরে যান' : 'Back to top'}
          className="fixed bottom-[124px] right-4 z-[60] flex h-12 w-12 items-center justify-center rounded-[var(--radius-sm)] border-2 border-[var(--ink)] bg-[var(--sign-yellow)] text-[var(--ink)] shadow-[var(--shadow-plate)] transition-[box-shadow,transform] hover:-translate-y-0.5 lg:bottom-8 lg:right-8 print:hidden"
        >
          <ChevronUp size={22} strokeWidth={2.6} aria-hidden="true" />
        </button>
      )}
    </div>
  );
};