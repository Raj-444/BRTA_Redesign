import React, { useState, useMemo } from 'react';
import {
  Calculator,
  Bus,
  FileSearch,
  Search,
  ExternalLink,
  CheckCircle2,
  Clock,
  Info,
} from 'lucide-react';
import { useA11y } from '../context/A11yContext';
import { AnimatedTabs } from './ui/AnimatedTabs';
import { StatefulButton } from './ui/StatefulButton';
import { SpringNumber, Reveal, PanelSwap } from './ui/motion';
import {
  FEE_MATRIX,
  BUS_FARES,
  MOCK_STATUS_RECORDS,
  formatCurrency,
  toBnDigits,
} from '../data/brtaData';

export const InteractiveTools = ({ initialTab = 'fee' }) => {
  const { lang } = useA11y();
  const [activeTab, setActiveTab] = useState(initialTab);

  // Fee calculator state
  const [selectedService, setSelectedService] = useState('smart_non_prof');

  // Fare lookup state
  const [fareFilter, setFareFilter] = useState('all');
  const [fareQuery, setFareQuery] = useState('');

  // Status check state
  const [refNumber, setRefNumber] = useState('DL-2026-8841');
  const [checkedRef, setCheckedRef] = useState('DL-2026-8841');

  const feeItem = FEE_MATRIX[selectedService];
  const vatAmount = Math.round(feeItem.base * feeItem.vatRate);
  const totalAmount = feeItem.base + vatAmount + feeItem.cardFee;

  const filteredFares = useMemo(() => {
    return BUS_FARES.filter((item) => {
      const matchesCat = fareFilter === 'all' || item.category === fareFilter;
      const q = fareQuery.trim().toLowerCase();
      const matchesQ =
        !q ||
        item.routeBn.toLowerCase().includes(q) ||
        item.routeEn.toLowerCase().includes(q);
      return matchesCat && matchesQ;
    });
  }, [fareFilter, fareQuery]);

  const statusResult = MOCK_STATUS_RECORDS[checkedRef.trim().toUpperCase()] || null;

  const tabs = [
    {
      value: 'fee',
      label: lang === 'bn' ? 'ফি ক্যালকুলেটর' : 'Fee Calculator',
      icon: Calculator,
    },
    {
      value: 'fare',
      label: lang === 'bn' ? 'বাস ও সিএনজি ভাড়া' : 'Bus & CNG Fares',
      icon: Bus,
    },
    {
      value: 'status',
      label: lang === 'bn' ? 'ফলাফল ও স্ট্যাটাস' : 'Test & Status Check',
      icon: FileSearch,
    },
  ];

  return (
    <section id="tools" className="mx-auto max-w-6xl px-4 py-14 sm:py-16">
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <Reveal>
          <span className="inline-flex items-center gap-1.5 rounded-[8px] border border-[var(--color-primary-soft)] bg-[var(--color-primary-bg)] px-2.5 py-1 text-xs font-bold text-[var(--color-primary)]">
            {lang === 'bn' ? 'পিডিএফ ছাড়াই তাৎক্ষণিক তথ্য' : 'No PDFs — Instant Interactive Tools'}
          </span>
          <h2 className="mt-2.5 text-2xl sm:text-[32px] font-bold tracking-[-0.02em] text-[var(--color-text)]">
            {lang === 'bn' ? 'ফি, ভাড়া এবং আবেদন যাচাই' : 'Calculate Fees, Check Fares & Track Status'}
          </h2>
        </Reveal>

        <AnimatedTabs
          tabs={tabs}
          activeValue={activeTab}
          onChange={setActiveTab}
          layoutId="brta-tools-tab"
        />
      </div>

      <div className="rounded-[20px] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:p-8 shadow-card">
        <PanelSwap panelKey={activeTab}>
        {/* TAB 1: FEE CALCULATOR */}
        {activeTab === 'fee' && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-5">
              <div>
                <label
                  htmlFor="service-select"
                  className="mb-2 block text-sm font-bold text-[var(--color-text)]"
                >
                  {lang === 'bn' ? 'সেবার ধরন নির্বাচন করুন' : 'Select Service Type'}
                </label>
                <select
                  id="service-select"
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className="w-full rounded-[12px] border border-[var(--color-border-strong)] bg-[var(--color-bg)] px-4 py-3 text-sm sm:text-base font-medium text-[var(--color-text)] focus:border-[var(--color-primary)] focus:outline-none"
                >
                  {Object.entries(FEE_MATRIX).map(([key, item]) => (
                    <option key={key} value={key}>
                      {lang === 'bn' ? item.bn : item.en}
                    </option>
                  ))}
                </select>
              </div>

              {/* Quick preset pills */}
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                  {lang === 'bn' ? 'জনপ্রিয় সেবা' : 'Popular Services'}
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    { key: 'learner_single', bn: 'ই-লার্নার', en: 'E-Learner' },
                    { key: 'smart_non_prof', bn: 'স্মার্ট কার্ড ডিএল', en: 'Smart Card DL' },
                    { key: 'fitness_car', bn: 'ফিটনেস (কার)', en: 'Car Fitness' },
                    { key: 'tax_token_1500', bn: 'ট্যাক্স টোকেন', en: 'Tax Token' },
                    { key: 'ownership_transfer', bn: 'মালিকানা বদলী', en: 'Ownership Transfer' },
                  ].map((pill) => (
                    <button
                      key={pill.key}
                      type="button"
                      onClick={() => setSelectedService(pill.key)}
                      className={`inline-flex min-h-[44px] items-center rounded-full border px-3.5 py-1.5 text-[12.5px] font-medium transition-editorial ${
                        selectedService === pill.key
                          ? 'hc-invert border-[var(--color-primary)] bg-[var(--color-primary)] text-white shadow-card'
                          : 'border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text-secondary)] hover:border-[var(--color-primary-soft)] hover:bg-[var(--color-primary-bg)] hover:text-[var(--color-primary)]'
                      }`}
                    >
                      {lang === 'bn' ? pill.bn : pill.en}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-2.5 rounded-[12px] border border-[var(--color-border)] bg-[var(--color-bg)] p-4 text-xs sm:text-sm text-[var(--color-text-secondary)]">
                <Info size={18} strokeWidth={1.75} className="mt-0.5 shrink-0 text-[var(--color-primary)]" />
                <p>{lang === 'bn' ? feeItem.noteBn : feeItem.noteEn}</p>
              </div>
            </div>

            {/* Breakdown Summary Card */}
            <div className="lg:col-span-5">
              <div className="flex h-full flex-col justify-between rounded-[12px] border border-[var(--color-primary-soft)] bg-[var(--color-primary-bg)] p-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-primary)]">
                    {lang === 'bn' ? 'সরকারি ফি বিশ্লেষণ' : 'Official Fee Breakdown'}
                  </p>
                  <h3 className="mt-1 text-base font-bold text-[var(--color-text)]">
                    {lang === 'bn' ? feeItem.bn : feeItem.en}
                  </h3>

                  <dl className="mt-5 space-y-3 border-t border-[var(--color-primary-soft)] pt-4 text-sm">
                    <div className="flex justify-between">
                      <dt className="text-[var(--color-text-secondary)]">
                        {lang === 'bn' ? 'মূল সরকারি ফি' : 'Base Government Fee'}
                      </dt>
                      <dd className="font-mono font-semibold text-[var(--color-text)]">
                        {formatCurrency(feeItem.base, lang)}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-[var(--color-text-secondary)]">
                        {lang === 'bn'
                          ? `ভ্যাট (${toBnDigits(Math.round(feeItem.vatRate * 100))}%)`
                          : `VAT (${Math.round(feeItem.vatRate * 100)}%)`}
                      </dt>
                      <dd className="font-mono font-semibold text-[var(--color-text)]">
                        {formatCurrency(vatAmount, lang)}
                      </dd>
                    </div>
                    {feeItem.cardFee > 0 && (
                      <div className="flex justify-between">
                        <dt className="text-[var(--color-text-secondary)]">
                          {lang === 'bn' ? 'স্মার্ট কার্ড / প্রসেসিং' : 'Smart Card / Processing'}
                        </dt>
                        <dd className="font-mono font-semibold text-[var(--color-text)]">
                          {formatCurrency(feeItem.cardFee, lang)}
                        </dd>
                      </div>
                    )}
                    <div className="flex items-baseline justify-between border-t border-[var(--color-primary-soft)] pt-3">
                      <dt className="text-base font-bold text-[var(--color-text)]">
                        {lang === 'bn' ? 'সর্বমোট প্রদেয়' : 'Total Payable'}
                      </dt>
                      <dd className="font-mono text-2xl font-extrabold text-[var(--color-primary)]">
                        <SpringNumber
                          value={totalAmount}
                          format={(n) =>
                            lang === 'bn'
                              ? `৳ ${toBnDigits(Math.round(n).toLocaleString('en-IN'))}`
                              : `BDT ${Math.round(n).toLocaleString('en-IN')}`
                          }
                        />
                      </dd>
                    </div>
                  </dl>
                </div>

                <a
                  href="https://bsp.brta.gov.bd/"
                  target="_blank"
                  rel="noreferrer"
                  className="hc-invert mt-6 inline-flex w-full items-center justify-center gap-2 rounded-[8px] bg-[var(--color-primary)] px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[var(--color-primary-hover)]"
                >
                  {lang === 'bn' ? 'বিএসপি পোর্টালে ফি পরিশোধ করুন' : 'Pay Fee on BSP Portal'}
                  <ExternalLink size={16} strokeWidth={1.75} />
                </a>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: BUS & CNG FARE LOOKUP */}
        {activeTab === 'fare' && (
          <div className="space-y-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: 'all', bn: 'সকল রুট', en: 'All Routes' },
                  { id: 'metro', bn: 'ঢাকা মেট্রো বাস', en: 'Dhaka Metro Bus' },
                  { id: 'interdistrict', bn: 'আন্তঃজেলা বাস', en: 'Inter-District' },
                  { id: 'cng', bn: 'সিএনজি অটোরিকশা', en: 'CNG Auto' },
                ].map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFareFilter(f.id)}
                    className={`inline-flex min-h-[44px] items-center rounded-[8px] border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      fareFilter === f.id
                        ? 'hc-invert border-[var(--color-primary)] bg-[var(--color-primary)] text-white'
                        : 'border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text-secondary)] hover:border-[var(--color-primary)]'
                    }`}
                  >
                    {lang === 'bn' ? f.bn : f.en}
                  </button>
                ))}
              </div>

              <div className="relative w-full sm:w-64">
                <Search
                  size={16}
                  strokeWidth={1.75}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]"
                />
                <input
                  type="text"
                  value={fareQuery}
                  onChange={(e) => setFareQuery(e.target.value)}
                  placeholder={lang === 'bn' ? 'রুট খুঁজুন (যেমন: উত্তরা, চট্টগ্রাম)' : 'Search route (e.g. Uttara, Dhaka)'}
                  className="w-full rounded-[8px] border border-[var(--color-border-strong)] bg-[var(--color-bg)] py-2 pl-9 pr-3 text-sm text-[var(--color-text)] focus:border-[var(--color-primary)] focus:outline-none"
                />
              </div>
            </div>

            <div className="overflow-x-auto rounded-[12px] border border-[var(--color-border)]">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[var(--color-border)] bg-[var(--color-bg)] text-xs font-bold uppercase text-[var(--color-text-secondary)]">
                  <tr>
                    <th className="px-4 py-3">{lang === 'bn' ? 'রুট / ক্যাটাগরি' : 'Route / Category'}</th>
                    <th className="px-4 py-3">{lang === 'bn' ? 'দূরত্ব (কি.মি.)' : 'Distance (km)'}</th>
                    <th className="px-4 py-3">{lang === 'bn' ? 'কি.মি. প্রতি হার' : 'Rate / km'}</th>
                    <th className="px-4 py-3 text-right">{lang === 'bn' ? 'নির্ধারিত ভাড়া' : 'Official Fare'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--color-border)]">
                  {filteredFares.map((item) => (
                    <tr key={item.id} className="transition-colors duration-150 hover:bg-[var(--color-bg-subtle)]">
                      <td className="px-4 py-3.5 font-semibold text-[var(--color-text)]">
                        {lang === 'bn' ? item.routeBn : item.routeEn}
                      </td>
                      <td className="px-4 py-3.5 font-mono text-[var(--color-text-secondary)]">
                        {item.distanceKm > 0
                          ? lang === 'bn'
                            ? `${toBnDigits(item.distanceKm)} কি.মি.`
                            : `${item.distanceKm} km`
                          : '—'}
                      </td>
                      <td className="px-4 py-3.5 font-mono text-[var(--color-text-secondary)]">
                        {lang === 'bn' ? `৳ ${toBnDigits(item.ratePerKm)}` : `BDT ${item.ratePerKm}`}
                      </td>
                      <td className="px-4 py-3.5 text-right font-mono font-bold text-[var(--color-primary)]">
                        {formatCurrency(item.fareBdt, lang)}
                      </td>
                    </tr>
                  ))}
                  {filteredFares.length === 0 && (
                    <tr>
                      <td colSpan={4} className="px-4 py-8 text-center text-sm text-[var(--color-text-muted)]">
                        {lang === 'bn' ? 'কোনো রুট পাওয়া যায়নি।' : 'No matching routes found.'}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: TEST RESULT & STATUS CHECK */}
        {activeTab === 'status' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-4">
              <h3 className="text-lg font-bold text-[var(--color-text)]">
                {lang === 'bn'
                  ? 'ড্রাইভিং টেস্ট ফলাফল ও কার্ড স্ট্যাটাস যাচাই'
                  : 'Check Driving Test Result & Smart Card Status'}
              </h3>
              <p className="text-sm text-[var(--color-text-secondary)]">
                {lang === 'bn'
                  ? 'আপনার রেফারেন্স নম্বর বা রোল নম্বর দিয়ে তাৎক্ষণিক অবস্থা জানুন।'
                  : 'Enter your BRTA reference number to verify competency board results and smart card dispatch.'}
              </p>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setCheckedRef(refNumber);
                }}
                className="flex flex-col gap-2 sm:flex-row"
              >
                <input
                  type="text"
                  value={refNumber}
                  onChange={(e) => setRefNumber(e.target.value)}
                  placeholder="DL-2026-8841"
                  className="flex-1 rounded-[8px] border border-[var(--color-border-strong)] bg-[var(--color-bg)] px-4 py-2.5 font-mono text-sm text-[var(--color-text)] focus:border-[var(--color-primary)] focus:outline-none"
                />
                <StatefulButton
                  type="submit"
                  onClick={() => setCheckedRef(refNumber)}
                >
                  {lang === 'bn' ? 'যাচাই করুন' : 'Check Status'}
                </StatefulButton>
              </form>

              <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--color-text-muted)]">
                <span>{lang === 'bn' ? 'নমুনা নম্বর:' : 'Try sample IDs:'}</span>
                {Object.keys(MOCK_STATUS_RECORDS).map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      setRefNumber(id);
                      setCheckedRef(id);
                    }}
                    className="inline-flex min-h-[44px] items-center rounded-[6px] border border-[var(--color-border)] bg-[var(--color-bg)] px-2.5 py-0.5 font-mono font-semibold text-[var(--color-primary)] hover:border-[var(--color-primary)]"
                  >
                    {id}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              {statusResult ? (
                <div className="rounded-[12px] border border-[var(--color-primary-soft)] bg-[var(--color-primary-bg)] p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-[var(--color-primary)]">
                      {checkedRef.toUpperCase()}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[var(--color-primary)] px-2.5 py-0.5 text-xs font-bold text-white">
                      <CheckCircle2 size={13} strokeWidth={2} />
                      {lang === 'bn' ? 'যাচাইকৃত' : 'Verified'}
                    </span>
                  </div>
                  <h4 className="mt-2 text-lg font-bold text-[var(--color-text)]">
                    {lang === 'bn' ? statusResult.nameBn : statusResult.nameEn}
                  </h4>
                  <p className="text-xs text-[var(--color-text-secondary)]">
                    {lang === 'bn' ? statusResult.circleBn : statusResult.circleEn}
                  </p>

                  <div className="mt-4 space-y-2 border-t border-[var(--color-primary-soft)] pt-3 text-sm">
                    <p className="font-semibold text-[var(--color-text)]">
                      {lang === 'bn' ? statusResult.stageBn : statusResult.stageEn}
                    </p>
                    <p className="text-xs text-[var(--color-text-secondary)]">
                      {lang === 'bn' ? statusResult.examResultBn : statusResult.examResultEn}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="flex h-full flex-col items-center justify-center rounded-[12px] border border-dashed border-[var(--color-border-strong)] p-6 text-center">
                  <Clock size={24} strokeWidth={1.75} className="mb-2 text-[var(--color-text-muted)]" />
                  <p className="text-sm font-semibold text-[var(--color-text)]">
                    {lang === 'bn' ? 'কোনো রেকর্ড পাওয়া যায়নি' : 'No matching record found'}
                  </p>
                  <p className="mt-1 text-xs text-[var(--color-text-muted)]">
                    {lang === 'bn'
                      ? 'সঠিক রেফারেন্স নম্বর দিন অথবা উপরের নমুনা নম্বর চেষ্টা করুন।'
                      : 'Verify your reference ID or try one of the sample IDs.'}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
        </PanelSwap>
      </div>
    </section>
  );
};
