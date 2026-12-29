import React from 'react';
import { Home, Grid, Calculator, Phone } from 'lucide-react';
import { useA11y } from '../context/A11yContext';
import { cn } from './Primitives';

export const MobileBottomBar = ({ currentPage, onNavigate }) => {
  const { lang } = useA11y();

  // Every target here must exist as a section id on the homepage.
  const items = [
    {
      id: 'home',
      bn: 'হোম',
      en: 'Home',
      icon: Home,
      active: currentPage === 'home',
      action: () => onNavigate('home'),
    },
    {
      id: 'services',
      bn: 'সেবা',
      en: 'Services',
      icon: Grid,
      active: currentPage === 'driving-licence',
      action: () => onNavigate('home', 'services'),
    },
    {
      id: 'fee',
      bn: 'ফি',
      en: 'Fees',
      icon: Calculator,
      active: false,
      action: () => onNavigate('home', 'tools'),
    },
    {
      id: 'contact',
      bn: 'যোগাযোগ',
      en: 'Contact',
      icon: Phone,
      active: false,
      action: () => onNavigate('home', 'contact'),
    },
  ];

  return (
    <nav
      aria-label={lang === 'bn' ? 'মোবাইল দ্রুত মেনু' : 'Mobile quick navigation'}
      className="fixed inset-x-0 bottom-0 z-50 border-t border-[var(--color-border)] bg-[var(--color-surface)] backdrop-blur-md lg:hidden print:hidden"
    >
      <div className="grid grid-cols-4">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={item.action}
              aria-current={item.active ? 'page' : undefined}
              className={cn(
                'flex min-h-[56px] flex-col items-center justify-center gap-1 py-2 text-[12px] font-medium transition-colors',
                'focus-visible:outline-none focus-visible:shadow-focus',
                item.active
                  ? 'font-semibold text-[var(--color-primary)]'
                  : 'text-[var(--color-text-muted)] hover:text-[var(--color-primary)]'
              )}
            >
              <Icon size={20} strokeWidth={item.active ? 2.1 : 1.75} aria-hidden="true" />
              <span>{lang === 'bn' ? item.bn : item.en}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
