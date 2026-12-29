import React from 'react';
import { Home, Grid, Calculator, Phone } from 'lucide-react';
import { useA11y } from '../context/A11yContext';

/**
 * Mobile-only bottom bar — signage grammar: a four-cell plate with black
 * dividers, the active cell filled black with a yellow top edge (like a
 * selected lane on a gantry sign).
 */
export const MobileBottomBar = ({ currentPage, onNavigate }) => {
  const { lang } = useA11y();

  const items = [
    { id: 'home', bn: 'হোম', en: 'Home', icon: Home, active: currentPage === 'home', action: () => onNavigate('home') },
    { id: 'services', bn: 'সেবা', en: 'Services', icon: Grid, active: currentPage === 'driving-licence', action: () => onNavigate('home', 'services') },
    { id: 'fee', bn: 'ফি', en: 'Fees', icon: Calculator, active: false, action: () => onNavigate('home', 'tools') },
    { id: 'contact', bn: 'যোগাযোগ', en: 'Contact', icon: Phone, active: false, action: () => onNavigate('home', 'contact') },
  ];

  return (
    <nav
      aria-label={lang === 'bn' ? 'মোবাইল দ্রুত মেনু' : 'Mobile quick navigation'}
      className="fixed inset-x-0 bottom-0 z-50 border-t-2 border-[var(--ink)] bg-[var(--color-surface)] lg:hidden print:hidden"
    >
      <div className="grid grid-cols-4 divide-x-2 divide-[var(--ink)]">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={item.action}
              aria-current={item.active ? 'page' : undefined}
              className={`flex min-h-[58px] flex-col items-center justify-center gap-1 py-2 text-[11.5px] font-bold uppercase tracking-[0.04em] transition-colors focus-visible:outline-none focus-visible:shadow-[var(--shadow-focus)] ${
                item.active
                  ? 'bg-[var(--ink)] text-[var(--sign-yellow)]'
                  : 'text-[var(--color-text-secondary)] hover:bg-[var(--sign-yellow)] hover:text-[var(--ink)]'
              }`}
            >
              <Icon size={19} strokeWidth={item.active ? 2.4 : 2.1} aria-hidden="true" />
              <span>{lang === 'bn' ? item.bn : item.en}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};