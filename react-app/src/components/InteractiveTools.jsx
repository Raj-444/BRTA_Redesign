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
import { SignPlate, SignButton, SignField, SignTabs, signInputClass, LaneRule } from './ui/sign';
import { Reveal, PanelSwap, SpringNumber } from './ui/motion';
import {
  FEE_MATRIX,
  BUS_FARES,
  MOCK_STATUS_RECORDS,
  formatCurrency,
  toBnDigits,
} from '../data/brtaData';

/**
 * Fee calculator / fare lookup / status check — signage grammar.
 *
 * One plate holds all three tools. The tab strip is the segmented sign tab
 * (black filled cell for the active option), the breakdown is a ruled panel
 * rather than a rounded card, and the CTA is a hard-edged sign button.
 */
export const InteractiveTools = ({ initialTab = 'fee' }) => {
  const { lang } = useA11y();
  const [activeTab, setActiveTab] = useState(initialTab);

  const [selectedService, setSelectedService] = useState('smart_non_prof');
  const [fareFilter, setFareFilter] = useState('all');
  const [fareQuery, setFareQuery] = useState('');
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
    { value: 'fee', label: lang === 'bn' ? 'ফি ক্যালকুলেটর' : 'Fee calculator', icon: Calculator },
    { value: 'fare', label: lang === 'bn' ? 'বাস ও সিএনজি ভাড়া' : 'Bus & CNG fares', icon: Bus },
    { value: 'status', label: lang === 'bn' ? 'ফলাফল ও স্ট্যাটাস' : 'Result & status', icon: FileSearch },
  ];

  const presetPills = [
    { key: 'learner_single', bn: 'ই-লার্নার', en: 'E-learner' },
    { key: 'smart_non_prof', bn: 'স্মার্ট কার্ড ডিএল', en: 'Smart card DL' },
    { key: 'fitness_car', bn: 'ফিটনেস (কার)', en: 'Car fitness' },
    { key: 'tax_token_1500', bn: 'ট্যাক্স টোকেন', en: 'Tax token' },
    { key: 'ownership_transfer', bn: 'মালিকানা বদলী', en: 'Ownership transfer' },
  ];

  const fareCats = [
    { id: 'all', bn: 'সকল রুট', en: 'All routes' },
    { id: 'metro', bn: 'ঢাকা মেট্রো বাস', en: 'Dhaka metro bus' },
    { id: 'interdistrict', bn: 'আন্তঃজেলা বাস', en: 'Inter-district' },
    { id: 'cng', bn: 'সিএনজি অটোরিকশা', en: 'CNG auto' },
  ];

  return (
    <section id="tools" className="scroll-mt-32 border-y-2 border-[var(--ink)] bg-[var(--color-bg)]">
      <div className="mx-auto max-w-[1340px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <Reveal>
            <p className="inline-flex items-center gap-1.5 border-2 border-[var(--ink)] bg-[var(--sign-yellow)] px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--ink)]">
              {lang === 'bn' ? 'পিডিএফ ছাড়াই তাৎক্ষণিক তথ্য' : 'No PDFs — instant tools'}
            </p>
            <h2 className="mt-2 text-[22px] font-extrabold uppercase leading-none tracking-[-0.01em] text-[var(--color-text)] sm:text-[28px]">
              {lang === 'bn' ? 'ফি, ভাড়া এবং আবেদন যাচাই' : 'Fees, fares and status checks'}
            </h2>
          </Reveal>

          <SignTabs
            ariaLabel={lang === 'bn' ? 'টুল নির্বাচন' : 'Choose a tool'}
            value={activeTab}
            onChange={setActiveTab}
            tabs={tabs}
            className="self-start"
          />
        </div>

        <SignPlate className="p-4 sm:p-6" shadow="md">
          <PanelSwap panelKey={activeTab}>
            {/* ============ TAB 1 — FEE CALCULATOR ============ */}
            {activeTab === 'fee' && (
              <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
                <div className="space-y-5 lg:col-span-7">
                  <SignField id="service-select" label={lang === 'bn' ? 'সেবার ধরন নির্বাচন করুন' : 'Select service type'}>
                    <select
                      value={selectedService}
                      onChange={(e) => setSelectedService(e.target.value)}
                      className={signInputClass(false)}
                    >
                      {Object.entries(FEE_MATRIX).map(([key, item]) => (
                        <option key={key} value={key}>
                          {lang === 'bn' ? item.bn : item.en}
                        </option>
                      ))}
                    </select>
                  </SignField>

                  <div>
                    <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--color-text-muted)]">
                      {lang === 'bn' ? 'জনপ্রিয় সেবা' : 'Popular services'}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {presetPills.map((pill) => {
                        const active = selectedService === pill.key;
                        return (
                          <button
                            key={pill.key}
                            type="button"
                            onClick={() => setSelectedService(pill.key)}
                            aria-pressed={active}
                            className={`inline-flex min-h-[44px] items-center border-2 px-3 py-1.5 text-[12.5px] font-bold uppercase tracking-[0.04em] transition-colors focus-visible:outline-none focus-visible:shadow-[var(--shadow-focus)] ${
                              active
                                ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--color-surface)]'
                                : 'border-[var(--ink)] bg-[var(--color-surface)] text-[var(--color-text)] hover:bg-[var(--sign-yellow)]'
                            }`}
                          >
                            {lang === 'bn' ? pill.bn : pill.en}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 border-2 border-dashed border-[var(--color-border-soft)] p-3.5 text-[12.5px] leading-[1.55] text-[var(--color-text-secondary)]">
                    <Info size={17} strokeWidth={2.2} className="mt-0.5 shrink-0 text-[var(--sign-green)]" aria-hidden="true" />
                    <p>{lang === 'bn' ? feeItem.noteBn : feeItem.noteEn}</p>
                  </div>
                </div>

                {/* breakdown — ruled panel */}
                <div className="lg:col-span-5">
                  <div className="flex h-full flex-col justify-between border-2 border-[var(--ink)] bg-[var(--color-surface)]">
                    <div>
                      <p className="border-b-2 border-[var(--ink)] bg-[var(--ink)] px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--sign-yellow)]">
                        {lang === 'bn' ? 'সরকারি ফি বিশ্লেষণ' : 'Official fee breakdown'}
                      </p>
                      <div className="px-4 py-3">
                        <h3 className="text-[15px] font-extrabold leading-tight text-[var(--color-text)]">
                          {lang === 'bn' ? feeItem.bn : feeItem.en}
                        </h3>

                        <dl className="mt-3 divide-y-2 divide-dashed divide-[var(--color-border-soft)] text-[13.5px]">
                          <div className="flex items-baseline justify-between gap-3 py-2">
                            <dt className="text-[var(--color-text-secondary)]">
                              {lang === 'bn' ? 'মূল সরকারি ফি' : 'Base government fee'}
                            </dt>
                            <dd className="font-mono font-bold text-[var(--color-text)]">
                              {formatCurrency(feeItem.base, lang)}
                            </dd>
                          </div>
                          <div className="flex items-baseline justify-between gap-3 py-2">
                            <dt className="text-[var(--color-text-secondary)]">
                              {lang === 'bn'
                                ? `ভ্যাট (${toBnDigits(Math.round(feeItem.vatRate * 100))}%)`
                                : `VAT (${Math.round(feeItem.vatRate * 100)}%)`}
                            </dt>
                            <dd className="font-mono font-bold text-[var(--color-text)]">
                              {formatCurrency(vatAmount, lang)}
                            </dd>
                          </div>
                          {feeItem.cardFee > 0 && (
                            <div className="flex items-baseline justify-between gap-3 py-2">
                              <dt className="text-[var(--color-text-secondary)]">
                                {lang === 'bn' ? 'স্মার্ট কার্ড / প্রসেসিং' : 'Smart card / processing'}
                              </dt>
                              <dd className="font-mono font-bold text-[var(--color-text)]">
                                {formatCurrency(feeItem.cardFee, lang)}
                              </dd>
                            </div>
                          )}
                        </dl>

                        <div className="mt-3 flex items-end justify-between gap-3 border-2 border-[var(--ink)] bg-[var(--sign-yellow)] px-3.5 py-3">
                          <span className="text-[11px] font-bold uppercase leading-tight tracking-[0.1em] text-[var(--ink)]">
                            {lang === 'bn' ? 'সর্বমোট প্রদেয়' : 'Total payable'}
                          </span>
                          <span className="font-mono text-[22px] font-extrabold leading-none text-[var(--ink)]">
                            <SpringNumber
                              value={totalAmount}
                              format={(n) =>
                                lang === 'bn'
                                  ? `৳ ${toBnDigits(Math.round(n).toLocaleString('en-IN'))}`
                                  : `BDT ${Math.round(n).toLocaleString('en-IN')}`
                              }
                            />
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="border-t-2 border-[var(--ink)] p-4">
                      <SignButton
                        as="a"
                        href="https://bsp.brta.gov.bd/"
                        target="_blank"
                        rel="noreferrer"
                        variant="primary"
                        size="md"
                        className="w-full"
                      >
                        {lang === 'bn' ? 'বিএসপি পোর্টালে ফি পরিশোধ' : 'Pay fee on BSP portal'}
                        <ExternalLink size={15} strokeWidth={2.6} aria-hidden="true" />
                      </SignButton>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ============ TAB 2 — FARE LOOKUP ============ */}
            {activeTab === 'fare' && (
              <div className="space-y-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                  <div role="group" aria-label={lang === 'bn' ? 'রুটের ধরন' : 'Route category'} className="flex flex-wrap gap-1.5">
                    {fareCats.map((f) => {
                      const active = fareFilter === f.id;
                      return (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => setFareFilter(f.id)}
                          aria-pressed={active}
                          className={`inline-flex min-h-[44px] items-center border-2 px-3 py-1.5 text-[12px] font-bold uppercase tracking-[0.05em] transition-colors focus-visible:outline-none focus-visible:shadow-[var(--shadow-focus)] ${
                            active
                              ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--color-surface)]'
                              : 'border-[var(--ink)] bg-[var(--color-surface)] text-[var(--color-text)] hover:bg-[var(--sign-yellow)]'
                          }`}
                        >
                          {lang === 'bn' ? f.bn : f.en}
                        </button>
                      );
                    })}
                  </div>

                  <div className="relative w-full sm:w-72">
                    <label htmlFor="fare-search" className="sr-only">
                      {lang === 'bn' ? 'রুট খুঁজুন' : 'Search route'}
                    </label>
                    <Search
                      size={16}
                      strokeWidth={2.2}
                      className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]"
                      aria-hidden="true"
                    />
                    <input
                      id="fare-search"
                      type="search"
                      value={fareQuery}
                      onChange={(e) => setFareQuery(e.target.value)}
                      placeholder={lang === 'bn' ? 'রুট খুঁজুন (উত্তরা, চট্টগ্রাম)' : 'Search route (Uttara, Dhaka)'}
                      className={`${signInputClass(false)} min-h-[44px] py-2 pl-9 pr-3 text-[14px]`}
                    />
                  </div>
                </div>

                <div className="overflow-x-auto border-2 border-[var(--ink)]">
                  <table className="w-full text-left text-[13.5px]">
                    <thead className="border-b-2 border-[var(--ink)] bg-[var(--ink)] text-[10.5px] font-bold uppercase tracking-[0.1em] text-[var(--color-surface)]">
                      <tr>
                        <th scope="col" className="px-4 py-2.5">{lang === 'bn' ? 'রুট / ক্যাটাগরি' : 'Route / category'}</th>
                        <th scope="col" className="px-4 py-2.5">{lang === 'bn' ? 'দূরত্ব (কি.মি.)' : 'Distance (km)'}</th>
                        <th scope="col" className="px-4 py-2.5">{lang === 'bn' ? 'কি.মি. প্রতি হার' : 'Rate / km'}</th>
                        <th scope="col" className="px-4 py-2.5 text-right">{lang === 'bn' ? 'নির্ধারিত ভাড়া' : 'Official fare'}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y-2 divide-dashed divide-[var(--color-border-soft)]">
                      {filteredFares.map((item) => (
                        <tr key={item.id} className="transition-colors hover:bg-[var(--color-bg-subtle)]">
                          <td className="px-4 py-3 font-bold text-[var(--color-text)]">
                            {lang === 'bn' ? item.routeBn : item.routeEn}
                          </td>
                          <td className="px-4 py-3 font-mono text-[var(--color-text-secondary)]">
                            {item.distanceKm > 0
                              ? lang === 'bn'
                                ? `${toBnDigits(item.distanceKm)} কি.মি.`
                                : `${item.distanceKm} km`
                              : '—'}
                          </td>
                          <td className="px-4 py-3 font-mono text-[var(--color-text-secondary)]">
                            {lang === 'bn' ? `৳ ${toBnDigits(item.ratePerKm)}` : `BDT ${item.ratePerKm}`}
                          </td>
                          <td className="px-4 py-3 text-right font-mono font-extrabold text-[var(--color-text)]">
                            {formatCurrency(item.fareBdt, lang)}
                          </td>
                        </tr>
                      ))}
                      {filteredFares.length === 0 && (
                        <tr>
                          <td colSpan={4} className="px-4 py-8 text-center text-[13px] text-[var(--color-text-secondary)]">
                            <Clock size={22} strokeWidth={2.2} className="mx-auto mb-2 text-[var(--color-text-muted)]" aria-hidden="true" />
                            {lang === 'bn' ? 'কোনো রুট পাওয়া যায়নি।' : 'No matching routes found.'}
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* ============ TAB 3 — STATUS CHECK ============ */}
            {activeTab === 'status' && (
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
                <div className="space-y-4 lg:col-span-6">
                  <div>
                    <h3 className="text-[17px] font-extrabold uppercase leading-tight tracking-[-0.01em] text-[var(--color-text)]">
                      {lang === 'bn' ? 'টেস্ট ফলাফল ও কার্ড স্ট্যাটাস যাচাই' : 'Check test result & smart card status'}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-[1.55] text-[var(--color-text-secondary)]">
                      {lang === 'bn'
                        ? 'রেফারেন্স নম্বর বা রোল নম্বর দিয়ে তাৎক্ষণিক অবস্থা জানুন।'
                        : 'Enter your BRTA reference number to verify competency board results and smart card dispatch.'}
                    </p>
                  </div>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setCheckedRef(refNumber);
                    }}
                    className="flex flex-col gap-2 sm:flex-row sm:items-end"
                  >
                    <SignField id="status-ref" label={lang === 'bn' ? 'রেফারেন্স নম্বর' : 'Reference number'} className="flex-1">
                      <input
                        type="text"
                        value={refNumber}
                        onChange={(e) => setRefNumber(e.target.value)}
                        placeholder="DL-2026-8841"
                        className={`${signInputClass(false)} font-mono uppercase tracking-[0.04em]`}
                      />
                    </SignField>
                    <SignButton type="submit" variant="primary" size="md">
                      {lang === 'bn' ? 'যাচাই করুন' : 'Check status'}
                    </SignButton>
                  </form>

                  <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                    <span className="font-bold uppercase tracking-[0.08em] text-[var(--color-text-muted)]">
                      {lang === 'bn' ? 'নমুনা নম্বর:' : 'Sample IDs:'}
                    </span>
                    {Object.keys(MOCK_STATUS_RECORDS).map((id) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => {
                          setRefNumber(id);
                          setCheckedRef(id);
                        }}
                        className="inline-flex min-h-[44px] items-center border-2 border-[var(--ink)] bg-[var(--color-surface)] px-2.5 font-mono text-[12px] font-bold text-[var(--color-text)] transition-colors hover:bg-[var(--sign-yellow)]"
                      >
                        {id}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-6">
                  {statusResult ? (
                    <div className="border-2 border-[var(--ink)] bg-[var(--color-surface)]">
                      <div className="flex items-center justify-between gap-2 border-b-2 border-[var(--ink)] bg-[var(--sign-green)] px-4 py-2.5">
                        <span className="font-mono text-[12.5px] font-bold uppercase tracking-[0.06em] text-white">
                          {checkedRef.toUpperCase()}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.08em] text-white">
                          <CheckCircle2 size={13} strokeWidth={2.6} aria-hidden="true" />
                          {lang === 'bn' ? 'যাচাইকৃত' : 'Verified'}
                        </span>
                      </div>
                      <div className="p-4">
                        <h4 className="text-[17px] font-extrabold leading-tight text-[var(--color-text)]">
                          {lang === 'bn' ? statusResult.nameBn : statusResult.nameEn}
                        </h4>
                        <p className="text-[12px] text-[var(--color-text-secondary)]">
                          {lang === 'bn' ? statusResult.circleBn : statusResult.circleEn}
                        </p>

                        <dl className="mt-3 divide-y-2 divide-dashed divide-[var(--color-border-soft)] border-t-2 border-[var(--ink)] pt-1 text-[13px]">
                          <div className="py-2">
                            <dt className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-[var(--color-text-muted)]">
                              {lang === 'bn' ? 'বর্তমান ধাপ' : 'Current stage'}
                            </dt>
                            <dd className="mt-0.5 font-bold text-[var(--color-text)]">
                              {lang === 'bn' ? statusResult.stageBn : statusResult.stageEn}
                            </dd>
                          </div>
                          <div className="py-2">
                            <dt className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-[var(--color-text-muted)]">
                              {lang === 'bn' ? 'পরীক্ষার ফল' : 'Exam result'}
                            </dt>
                            <dd className="mt-0.5 text-[var(--color-text-secondary)]">
                              {lang === 'bn' ? statusResult.examResultBn : statusResult.examResultEn}
                            </dd>
                          </div>
                        </dl>
                      </div>
                    </div>
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center border-2 border-dashed border-[var(--color-border-strong)] p-6 text-center">
                      <Clock size={24} strokeWidth={2.2} className="mb-2 text-[var(--color-text-muted)]" aria-hidden="true" />
                      <p className="text-[14px] font-bold text-[var(--color-text)]">
                        {lang === 'bn' ? 'কোনো রেকর্ড পাওয়া যায়নি' : 'No matching record found'}
                      </p>
                      <p className="mt-1 text-[12.5px] text-[var(--color-text-secondary)]">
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
        </SignPlate>

        <LaneRule className="mt-6" />
      </div>
    </section>
  );
};