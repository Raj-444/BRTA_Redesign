import React, { useState, useMemo } from 'react';
import { MapPin, Phone, Clock, Bell, Search, FileText, ArrowUpRight, Download } from 'lucide-react';
import { useA11y } from '../context/A11yContext';
import { CIRCLE_OFFICES, NOTICES, formatBytes } from '../data/brtaData';
import { SignPlate, SignButton, signInputClass, LaneRule } from './ui/sign';

/**
 * Circle office directory + notices — signage grammar.
 *
 * Directory entries are ruled plates (no drop shadow); the notices panel is a
 * headed board with a black title bar, filter cells, dashed row rules and a
 * footer link.
 */
export const DirectoryAndNotices = () => {
  const { lang } = useA11y();
  const [division, setDivision] = useState('all');
  const [officeQuery, setOfficeQuery] = useState('');
  const [noticeFilter, setNoticeFilter] = useState('all');

  const t = (bn, en) => (lang === 'bn' ? bn : en);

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

  const noticeCats = [
    { id: 'all', bn: 'সব', en: 'All' },
    { id: 'circular', bn: 'প্রজ্ঞাপন', en: 'Circulars' },
    { id: 'exam', bn: 'পরীক্ষা', en: 'Exams' },
    { id: 'court', bn: 'মোবাইল কোর্ট', en: 'Mobile court' },
  ];

  return (
    <section className="mx-auto max-w-[1340px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
        {/* ============ CIRCLE OFFICE DIRECTORY (7 cols) ============ */}
        <div id="directory" className="scroll-mt-[10rem] lg:col-span-7">
          <div className="mb-4">
            <h2 className="text-[22px] font-extrabold uppercase leading-none tracking-[-0.01em] text-[var(--color-text)] sm:text-[28px]">
              {t('সার্কেল অফিস ডিরেক্টরি', 'Circle office directory')}
            </h2>
            <p className="mt-1.5 text-[13px] text-[var(--color-text-secondary)]">
              {t(
                'আপনার এলাকার বিআরটিএ অফিসের ঠিকানা, ফোন ও অধিক্ষেত্র খুঁজুন',
                'Find your nearest BRTA circle address, phone and jurisdiction'
              )}
            </p>
          </div>

          <div className="mb-3 flex flex-col gap-2.5 sm:flex-row">
            <div className="relative flex-1">
              <label htmlFor="office-search" className="sr-only">
                {t('এলাকা বা সার্কেল দিয়ে খুঁজুন', 'Search by area or circle')}
              </label>
              <Search
                size={16}
                strokeWidth={2.2}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]"
                aria-hidden="true"
              />
              <input
                id="office-search"
                type="search"
                value={officeQuery}
                onChange={(e) => setOfficeQuery(e.target.value)}
                placeholder={t('এলাকা বা সার্কেল (মিরপুর, উত্তরা)', 'Area or circle (Mirpur, Uttara)')}
                className={`${signInputClass(false)} min-h-[44px] py-2 pl-9 pr-3 text-[14px]`}
              />
            </div>
            <select
              value={division}
              onChange={(e) => setDivision(e.target.value)}
              aria-label={t('বিভাগ নির্বাচন', 'Filter by division')}
              className={`${signInputClass(false)} min-h-[44px] py-2 text-[14px] sm:w-44`}
            >
              <option value="all">{t('সকল বিভাগ', 'All divisions')}</option>
              <option value="dhaka">{t('ঢাকা', 'Dhaka')}</option>
              <option value="chattogram">{t('চট্টগ্রাম', 'Chattogram')}</option>
              <option value="rajshahi">{t('রাজশাহী', 'Rajshahi')}</option>
              <option value="sylhet">{t('সিলেট', 'Sylhet')}</option>
            </select>
          </div>

          {filteredOffices.length === 0 ? (
            <div className="border-2 border-dashed border-[var(--color-border-strong)] p-8 text-center">
              <p className="text-[14px] font-bold text-[var(--color-text)]">
                {t('এই এলাকার কোনো অফিস পাওয়া যায়নি', 'No circle office found for this area')}
              </p>
              <SignButton
                type="button"
                variant="primary"
                size="sm"
                className="mt-3"
                onClick={() => {
                  setOfficeQuery('');
                  setDivision('all');
                }}
              >
                {t('সব অফিস দেখুন', 'Show all offices')}
              </SignButton>
            </div>
          ) : (
            <ul className="divide-y-2 divide-dashed divide-[var(--color-border-soft)] border-y-2 border-[var(--ink)]">
              {filteredOffices.map((office) => (
                <li key={office.id} className="flex flex-col gap-2 py-3.5 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                  <div className="min-w-0">
                    <h3 className="text-[14.5px] font-extrabold leading-tight text-[var(--color-text)]">
                      {lang === 'bn' ? office.nameBn : office.nameEn}
                    </h3>
                    <p className="mt-1 flex items-start gap-1.5 text-[12.5px] leading-snug text-[var(--color-text-secondary)]">
                      <MapPin size={13} strokeWidth={2.2} className="mt-0.5 shrink-0 text-[var(--color-text-muted)]" aria-hidden="true" />
                      <span>{lang === 'bn' ? office.addressBn : office.addressEn}</span>
                    </p>
                    <p className="mt-0.5 text-[11.5px] text-[var(--color-text-muted)]">
                      {t(`অধিক্ষেত্র: ${office.jurisdictionBn}`, `Coverage: ${office.jurisdictionEn}`)}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-3 text-[12px]">
                    <a
                      href={`tel:${office.phone}`}
                      aria-label={t(`${office.nameBn} — ফোন ${office.phone}`, `${office.nameEn} — call ${office.phone}`)}
                      className="inline-flex min-h-[44px] items-center gap-1.5 border-2 border-[var(--ink)] px-2.5 font-mono font-bold text-[var(--color-text)] transition-colors hover:bg-[var(--sign-yellow)]"
                    >
                      <Phone size={13} strokeWidth={2.4} aria-hidden="true" />
                      {office.phone}
                    </a>
                    <span className="inline-flex items-center gap-1 text-[11.5px] text-[var(--color-text-muted)]">
                      <Clock size={13} strokeWidth={2.2} aria-hidden="true" />
                      {t('৯:০০–৫:০০', '9AM–5PM')}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* ============ NOTICES BOARD (5 cols) ============ */}
        <div id="notices" className="scroll-mt-[10rem] lg:col-span-5">
          <div className="border-2 border-[var(--ink)] bg-[var(--color-surface)] shadow-[var(--shadow-plate)]">
            {/* board header */}
            <div className="flex items-center gap-2 border-b-2 border-[var(--ink)] bg-[var(--ink)] px-4 py-2.5">
              <Bell size={16} strokeWidth={2.4} className="text-[var(--sign-yellow)]" aria-hidden="true" />
              <h2 className="text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--color-surface)]">
                {t('বিজ্ঞপ্তি ও প্রজ্ঞাপন', 'Notices & circulars')}
              </h2>
            </div>

            <div className="p-4 sm:p-5">
              <div
                role="group"
                aria-label={t('বিজ্ঞপ্তির ধরন', 'Filter notices')}
                className="mb-3 flex flex-wrap gap-1.5"
              >
                {noticeCats.map((cat) => {
                  const active = noticeFilter === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setNoticeFilter(cat.id)}
                      className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center border-2 px-2.5 py-1 text-[11.5px] font-bold uppercase tracking-[0.05em] transition-colors focus-visible:outline-none focus-visible:shadow-[var(--shadow-focus)] ${
                        active
                          ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--color-surface)]'
                          : 'border-[var(--ink)] bg-[var(--color-surface)] text-[var(--color-text)] hover:bg-[var(--sign-yellow)]'
                      }`}
                    >
                      {lang === 'bn' ? cat.bn : cat.en}
                    </button>
                  );
                })}
              </div>

              <ul className="divide-y-2 divide-dashed divide-[var(--color-border-soft)] border-t-2 border-[var(--ink)]">
                {filteredNotices.map((notice) => (
                  <li key={notice.id} className="py-3">
                    <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center border-2 border-[var(--ink)] px-1.5 py-0.5 text-[10.5px] font-bold uppercase tracking-[0.06em] text-[var(--color-text)]">
                        {lang === 'bn' ? notice.tagBn : notice.tagEn}
                      </span>
                      <span className="font-mono text-[11.5px] text-[var(--color-text-muted)]">
                        {lang === 'bn' ? notice.dateBn : notice.dateEn}
                      </span>
                    </div>
                    <a
                      href={`#notice-${notice.id}`}
                      onClick={(e) => e.preventDefault()}
                      className="group flex min-h-[44px] items-start justify-between gap-2 text-[14px] font-semibold leading-[1.7] text-[var(--color-text)] underline-offset-2 hover:text-[var(--sign-green)] hover:underline"
                    >
                      <span>{lang === 'bn' ? notice.titleBn : notice.titleEn}</span>
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center border-2 border-[var(--ink)] text-[var(--color-text)] transition-colors group-hover:bg-[var(--sign-yellow)]">
                        <Download size={14} strokeWidth={2.4} aria-hidden="true" />
                      </span>
                    </a>
                    <p className="font-mono text-[11px] text-[var(--color-text-muted)]">
                      {formatBytes(notice.sizeKb)} · PDF
                    </p>
                  </li>
                ))}
                {filteredNotices.length === 0 && (
                  <li className="py-8 text-center text-[13px] text-[var(--color-text-secondary)]">
                    {t('এই ধরনের কোনো বিজ্ঞপ্তি নেই।', 'No notices in this category.')}
                  </li>
                )}
              </ul>
            </div>

            <a
              href="https://brta.gov.bd/views/notice"
              target="_blank"
              rel="noreferrer"
              className="flex min-h-[48px] items-center justify-between gap-2 border-t-2 border-[var(--ink)] px-4 py-3 text-[12px] font-bold uppercase tracking-[0.08em] text-[var(--color-text)] transition-colors hover:bg-[var(--sign-yellow)]"
            >
              <span className="inline-flex items-center gap-2">
                <FileText size={15} strokeWidth={2.4} aria-hidden="true" />
                {t('সকল বিজ্ঞপ্তি দেখুন', 'View all notices')}
              </span>
              <ArrowUpRight size={15} strokeWidth={2.6} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <LaneRule className="mt-8" />
    </section>
  );
};