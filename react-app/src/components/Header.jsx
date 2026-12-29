import React, { useState } from 'react';
import { Car, LogIn, Menu, X, ArrowRight } from 'lucide-react';
import { useA11y } from '../context/A11yContext';
import { A11yToolbar } from './ui/A11yToolbar';
import { SignButton } from './ui/sign';

const NAV_ITEMS = [
  { id: 'services', en: 'Services', bn: 'সেবা সমূহ', target: 'services' },
  { id: 'fees', en: 'Fees & Fares', bn: 'ফি ও ভাড়া', target: 'tools' },
  { id: 'circles', en: 'Circle Offices', bn: 'সার্কেল অফিস', target: 'directory' },
  { id: 'notices', en: 'Notices', bn: 'বিজ্ঞপ্তি', target: 'notices' },
  { id: 'about', en: 'About BRTA', bn: 'বিআরটিএ সম্পর্কে', target: 'about' },
  { id: 'contact', en: 'Contact', bn: 'যোগাযোগ', target: 'contact' },
];

export const Header = ({ currentPage, onNavigate }) => {
  const { lang, setLang } = useA11y();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const go = (target) => {
    onNavigate('home', target);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-[var(--radius-md)] focus:border-2 focus:border-[var(--ink)] focus:bg-[var(--sign-yellow)] focus:px-4 focus:py-2.5 focus:text-[13px] focus:font-bold focus:uppercase focus:tracking-[0.08em] focus:text-[var(--ink)]"
      >
        {lang === 'bn' ? 'মূল কন্টেন্টে যান' : 'Skip to main content'}
      </a>

      {/* ===== IDENTITY BAR — black field, signage weight ===== */}
      <div className="border-b-2 border-[var(--ink)] bg-[var(--ink)] text-[var(--color-surface)]">
        <div className="mx-auto flex max-w-[1340px] items-center justify-between gap-3 px-4 py-1.5 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.08em] sm:text-[11.5px]">
            {/* Bangladesh flag chip, drawn not imported */}
            <span
              aria-hidden="true"
              className="relative inline-block h-3.5 w-5 shrink-0 overflow-hidden rounded-[1px] bg-[#006a4e]"
            >
              <span className="absolute left-1/2 top-1/2 block h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f42a41]" />
            </span>
            <span className="truncate">
              {lang === 'bn' ? 'গণপ্রজাতন্ত্রী বাংলাদেশ সরকার' : 'Govt. of Bangladesh'}
            </span>
            <a
              href="https://bangladesh.gov.bd/"
              target="_blank"
              rel="noreferrer"
              className="hidden min-h-[44px] items-center text-[var(--sign-yellow)] underline decoration-1 underline-offset-[3px] hover:text-white sm:inline-flex"
            >
              {lang === 'bn' ? 'জাতীয় তথ্য বাতায়ন' : 'National Portal'}
            </a>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <A11yToolbar />
            <span aria-hidden="true" className="h-4 w-0.5 bg-[var(--sign-yellow)]" />
            <div
              role="group"
              aria-label={lang === 'bn' ? 'ভাষা নির্বাচন' : 'Language switcher'}
              className="inline-flex items-stretch overflow-hidden rounded-[var(--radius-sm)] border border-[var(--sign-yellow)]"
            >
              {[
                { id: 'bn', label: 'বাংলা' },
                { id: 'en', label: 'EN' },
              ].map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => setLang(l.id)}
                  aria-pressed={lang === l.id}
                  className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-2 text-[11.5px] font-bold uppercase tracking-[0.06em] transition-colors ${
                    lang === l.id
                      ? 'bg-[var(--sign-yellow)] text-[var(--ink)]'
                      : 'text-[var(--sign-yellow)] hover:bg-[#2a2a2a]'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ===== BRAND + ROUTE DESTINATION LIST ===== */}
      <div className="border-b-2 border-[var(--ink)] bg-[var(--color-surface)]">
        <div className="mx-auto flex max-w-[1340px] items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="group flex min-h-[48px] items-center gap-2.5 text-left"
          >
            <span
              aria-hidden="true"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border-2 border-[var(--ink)] bg-[var(--sign-yellow)] text-[var(--ink)] transition-colors group-hover:bg-[var(--ink)] group-hover:text-[var(--sign-yellow)]"
            >
              <Car size={21} strokeWidth={2.4} />
            </span>
            <span className="leading-none">
              <span
                className="block text-[21px] font-extrabold uppercase leading-none tracking-[-0.01em] text-[var(--ink)]"
                style={{ fontVariationSettings: "'wdth' 85" }}
              >
                {lang === 'bn' ? 'বিআরটিএ' : 'BRTA'}
              </span>
              <span className="mt-1 hidden text-[10.5px] font-bold uppercase tracking-[0.14em] text-[var(--color-text-muted)] sm:block">
                {lang === 'bn' ? 'বাংলাদেশ সড়ক পরিবহন কর্তৃপক্ষ' : 'Bangladesh Road Transport Authority'}
              </span>
            </span>
          </button>

          <nav
            aria-label={lang === 'bn' ? 'প্রধান মেনু' : 'Primary Navigation'}
            className="hidden items-stretch lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const active = currentPage === 'driving-licence' && item.id === 'services';
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => go(item.target)}
                  aria-current={active ? 'page' : undefined}
                  className={`inline-flex min-h-[44px] items-center border-l-2 border-[var(--ink)] px-3.5 text-[13px] font-bold uppercase tracking-[0.05em] transition-colors first:border-l-0 ${
                    active
                      ? 'bg-[var(--sign-yellow)] text-[var(--ink)]'
                      : 'text-[var(--color-text)] hover:bg-[var(--sign-yellow)]'
                  }`}
                >
                  {lang === 'bn' ? item.bn : item.en}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <SignButton
              as="a"
              href="https://bsp.brta.gov.bd/"
              target="_blank"
              rel="noreferrer"
              variant="attention"
              size="sm"
              className="hidden sm:inline-flex"
            >
              <LogIn size={15} strokeWidth={2.4} aria-hidden="true" />
              <span>{lang === 'bn' ? 'পোর্টাল' : 'Portal'}</span>
            </SignButton>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={
                mobileMenuOpen
                  ? lang === 'bn'
                    ? 'মেনু বন্ধ করুন'
                    : 'Close menu'
                  : lang === 'bn'
                  ? 'মেনু খুলুন'
                  : 'Open menu'
              }
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav"
              className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-sm)] border-2 border-[var(--ink)] bg-[var(--color-surface)] text-[var(--ink)] transition-colors hover:bg-[var(--sign-yellow)] lg:hidden"
            >
              {mobileMenuOpen ? (
                <X size={20} strokeWidth={2.4} aria-hidden="true" />
              ) : (
                <Menu size={20} strokeWidth={2.4} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* ===== MOBILE MENU — numbered destination board ===== */}
      {mobileMenuOpen && (
        <div id="mobile-nav" className="border-b-2 border-[var(--ink)] bg-[var(--color-surface)] lg:hidden">
          <nav
            aria-label={lang === 'bn' ? 'মোবাইল মেনু' : 'Mobile menu'}
            className="divide-y-2 divide-dashed divide-[var(--color-border-soft)] px-4"
          >
            {NAV_ITEMS.map((item, i) => (
              <button
                key={item.id}
                type="button"
                onClick={() => go(item.target)}
                className="flex min-h-[52px] w-full items-center justify-between gap-3 text-left"
              >
                <span className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-6 w-6 items-center justify-center rounded-[var(--radius-sm)] border-2 border-[var(--ink)] bg-[var(--sign-yellow)] font-mono text-[11px] font-bold text-[var(--ink)]"
                  >
                    {i + 1}
                  </span>
                  <span className="text-[15px] font-bold text-[var(--color-text)]">
                    {lang === 'bn' ? item.bn : item.en}
                  </span>
                </span>
                <ArrowRight size={16} strokeWidth={2.4} className="text-[var(--color-text-muted)]" aria-hidden="true" />
              </button>
            ))}
          </nav>
          <div className="px-4 pb-4 pt-2">
            <SignButton
              as="a"
              href="https://bsp.brta.gov.bd/"
              target="_blank"
              rel="noreferrer"
              variant="primary"
              size="md"
              className="w-full"
            >
              <LogIn size={16} strokeWidth={2.4} aria-hidden="true" />
              <span>{lang === 'bn' ? 'সার্ভিস পোর্টালে যান' : 'Open service portal'}</span>
            </SignButton>
          </div>
        </div>
      )}
    </header>
  );
};