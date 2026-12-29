import React, { useState, useMemo } from 'react';
import { MapPin, Phone, Clock, Bell, Search, FileText, ArrowUpRight, Download } from 'lucide-react';
import { useA11y } from '../context/A11yContext';
import { CIRCLE_OFFICES, NOTICES, formatBytes } from '../data/brtaData';

export const DirectoryAndNotices = () => {
  const { lang } = useA11y();
  const [division, setDivision] = useState('all');
  const [officeQuery, setOfficeQuery] = useState('');
  const [noticeFilter, setNoticeFilter] = useState('all');

  const filteredOffices = useMemo(() => {
    return CIRCLE_OFFICES.filter((office) => {
      const matchesDiv = division === 'all' || office.division === division;
      const q = officeQuery.trim().toLowerCase();
      const matchesQ =
        !q ||
        office.nameBn.toLowerCase().includes(q) ||
        office.nameEn.toLowerCase().includes(q) ||
        office.jurisdictionBn.toLowerCase().includes(q) ||
        office.jurisdictionEn.toLowerCase().includes(q);
      return matchesDiv && matchesQ;
    });
  }, [division, officeQuery]);

  const filteredNotices = useMemo(() => {
    return NOTICES.filter((n) => noticeFilter === 'all' || n.category === noticeFilter);
  }, [noticeFilter]);

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Circle Office Directory (7 cols) */}
        <div id="directory" className="scroll-mt-32 lg:col-span-7">
          <div className="mb-5">
            <h2 className="text-2xl font-extrabold tracking-tight text-[var(--color-text)]">
              {lang === 'bn' ? 'সার্কেল অফিস ডিরেক্টরি' : 'Circle Office Directory'}
            </h2>
            <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
              {lang === 'bn'
                ? 'আপনার এলাকার বিআরটিএ অফিসের ঠিকানা, ফোন ও অধিক্ষেত্র খুঁজুন'
                : 'Find your nearest BRTA circle address, phone, and jurisdiction'}
            </p>
          </div>

          <div className="mb-4 flex flex-col gap-2.5 sm:flex-row">
            <div className="relative flex-1">
              <Search
                size={16}
                strokeWidth={1.75}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]"
                aria-hidden="true"
              />
              <label htmlFor="office-search" className="sr-only">
                {lang === 'bn' ? 'এলাকা বা সার্কেল দিয়ে খুঁজুন' : 'Search by area or circle'}
              </label>
              <input
                id="office-search"
                type="search"
                value={officeQuery}
                onChange={(e) => setOfficeQuery(e.target.value)}
                placeholder={lang === 'bn' ? 'এলাকা বা সার্কেল খুঁজুন (যেমন: মিরপুর, উত্তরা)' : 'Search area or circle (e.g. Mirpur, Uttara)'}
                className="min-h-[44px] w-full rounded-[8px] border border-[var(--color-border-strong)] bg-[var(--color-surface)] py-2 pl-9 pr-3 text-sm text-[var(--color-text)] focus:border-[var(--color-primary)] focus:outline-none"
              />
            </div>
            <select
              value={division}
              onChange={(e) => setDivision(e.target.value)}
              aria-label={lang === 'bn' ? 'বিভাগ নির্বাচন' : 'Filter by division'}
              className="min-h-[44px] rounded-[8px] border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-3 py-2 text-sm font-medium text-[var(--color-text)]"
            >
              <option value="all">{lang === 'bn' ? 'সকল বিভাগ' : 'All Divisions'}</option>
              <option value="dhaka">{lang === 'bn' ? 'ঢাকা' : 'Dhaka'}</option>
              <option value="chattogram">{lang === 'bn' ? 'চট্টগ্রাম' : 'Chattogram'}</option>
              <option value="rajshahi">{lang === 'bn' ? 'রাজশাহী' : 'Rajshahi'}</option>
              <option value="sylhet">{lang === 'bn' ? 'সিলেট' : 'Sylhet'}</option>
            </select>
          </div>

          {filteredOffices.length === 0 ? (
            <div className="rounded-[14px] border border-dashed border-[var(--color-border-strong)] p-8 text-center">
              <p className="text-sm font-semibold text-[var(--color-text)]">
                {lang === 'bn' ? 'এই এলাকার কোনো অফিস পাওয়া যায়নি' : 'No circle office found for this area'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setOfficeQuery('');
                  setDivision('all');
                }}
                className="mt-3 min-h-[44px] rounded-[8px] bg-[var(--color-primary)] px-4 py-2 text-xs font-bold text-white"
              >
                {lang === 'bn' ? 'সব অফিস দেখুন' : 'Show all offices'}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {filteredOffices.map((office) => (
                <article
                  key={office.id}
                  className="group flex flex-col justify-between rounded-[14px] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-card transition-editorial hover:-translate-y-0.5 hover:border-[var(--color-primary-soft)] hover:shadow-elevated"
                >
                  <div>
                    <h3 className="text-sm font-bold text-[var(--color-text)]">
                      {lang === 'bn' ? office.nameBn : office.nameEn}
                    </h3>
                    <p className="mt-1.5 flex items-start gap-1.5 text-xs text-[var(--color-text-secondary)]">
                      <MapPin size={14} strokeWidth={1.75} className="mt-0.5 shrink-0 text-[var(--color-primary)]" aria-hidden="true" />
                      <span>{lang === 'bn' ? office.addressBn : office.addressEn}</span>
                    </p>
                    <p className="mt-1 text-xs text-[var(--color-text-muted)]">
                      {lang === 'bn' ? `অধিক্ষেত্র: ${office.jurisdictionBn}` : `Coverage: ${office.jurisdictionEn}`}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-[var(--color-border)] pt-2.5 text-xs">
                    <a
                      href={`tel:${office.phone}`}
                      aria-label={lang === 'bn' ? `${office.nameBn} — ফোন ${office.phone}` : `${office.nameEn} — call ${office.phone}`}
                      className="inline-flex min-h-[44px] items-center gap-1 font-mono font-semibold text-[var(--color-primary)] hover:underline"
                    >
                      <Phone size={13} strokeWidth={1.75} aria-hidden="true" />
                      {office.phone}
                    </a>
                    <span className="inline-flex items-center gap-1 text-[var(--color-text-muted)]">
                      <Clock size={13} strokeWidth={1.75} aria-hidden="true" />
                      {lang === 'bn' ? '৯:০০–৫:০০' : '9AM–5PM'}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        {/* Right: Official Notices & Circulars (5 cols) */}
        <div id="notices" className="scroll-mt-32 lg:col-span-5">
          <div className="flex h-full flex-col rounded-[20px] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-card sm:p-6">
            <div className="mb-4 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Bell size={20} strokeWidth={1.75} className="text-[var(--color-primary)]" aria-hidden="true" />
                <h2 className="text-xl font-extrabold text-[var(--color-text)]">
                  {lang === 'bn' ? 'বিজ্ঞপ্তি ও প্রজ্ঞাপন' : 'Notices & Circulars'}
                </h2>
              </div>
            </div>

            <div role="group" aria-label={lang === 'bn' ? 'বিজ্ঞপ্তির ধরন' : 'Filter notices'} className="mb-4 flex flex-wrap gap-1.5">
              {[
                { id: 'all', bn: 'সব', en: 'All' },
                { id: 'circular', bn: 'প্রজ্ঞাপন', en: 'Circulars' },
                { id: 'exam', bn: 'পরীক্ষা', en: 'Exams' },
                { id: 'court', bn: 'মোবাইল কোর্ট', en: 'Mobile Court' },
              ].map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={noticeFilter === cat.id}
                  onClick={() => setNoticeFilter(cat.id)}
                  className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[8px] px-3 py-1 text-xs font-semibold transition-colors ${
                    noticeFilter === cat.id
                      ? 'hc-invert bg-[var(--color-primary)] text-white'
                      : 'bg-[var(--color-bg)] text-[var(--color-text-secondary)] hover:text-[var(--color-text)]'
                  }`}
                >
                  {lang === 'bn' ? cat.bn : cat.en}
                </button>
              ))}
            </div>

            <ul className="divide-y divide-[var(--color-border)]">
              {filteredNotices.map((notice) => (
                <li key={notice.id} className="py-3.5 first:pt-1 last:pb-0">
                  <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center rounded-[6px] px-2 py-0.5 text-[11px] font-bold ${
                        notice.urgent
                          ? 'bg-[var(--red-50)] text-[var(--red-600)]'
                          : 'bg-[var(--color-primary-bg)] text-[var(--color-primary)]'
                      }`}
                    >
                      {lang === 'bn' ? notice.tagBn : notice.tagEn}
                    </span>
                    <span className="text-xs text-[var(--color-text-muted)]">
                      {lang === 'bn' ? notice.dateBn : notice.dateEn}
                    </span>
                  </div>
                  <a
                    href={`#notice-${notice.id}`}
                    onClick={(e) => e.preventDefault()}
                    className="group flex min-h-[44px] items-start justify-between gap-2 rounded-[8px] py-1 text-[14.5px] font-semibold leading-[1.75] text-[var(--color-text)] underline-offset-2 transition-editorial hover:text-[var(--color-primary)] hover:underline"
                  >
                    <span>{lang === 'bn' ? notice.titleBn : notice.titleEn}</span>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] text-[var(--color-text-secondary)] group-hover:text-[var(--color-primary)]">
                      <Download size={16} strokeWidth={1.75} aria-hidden="true" />
                    </span>
                  </a>
                  <p className="text-[11px] text-[var(--color-text-secondary)]">
                    {formatBytes(notice.sizeKb)} · PDF
                  </p>
                </li>
              ))}
              {filteredNotices.length === 0 && (
                <li className="py-8 text-center text-sm text-[var(--color-text-secondary)]">
                  {lang === 'bn' ? 'এই ধরনের কোনো বিজ্ঞপ্তি নেই।' : 'No notices in this category.'}
                </li>
              )}
            </ul>

            <div className="mt-auto pt-5">
              <a
                href="https://brta.gov.bd/views/notice"
                target="_blank"
                rel="noreferrer"
                className="flex min-h-[44px] items-center justify-between rounded-[12px] border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-3 text-xs"
              >
                <span className="inline-flex items-center gap-2 font-semibold text-[var(--color-text)]">
                  <FileText size={16} strokeWidth={1.75} className="text-[var(--color-primary)]" aria-hidden="true" />
                  {lang === 'bn' ? 'সকল বিজ্ঞপ্তি দেখুন' : 'View all notices'}
                </span>
                <ArrowUpRight size={16} strokeWidth={1.75} className="text-[var(--color-primary)]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
