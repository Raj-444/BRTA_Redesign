import React, { useState } from 'react';
import {
  Car,
  CreditCard,
  Calculator,
  CalendarCheck,
  Receipt,
  ArrowRight,
  FileSearch,
  ExternalLink,
  QrCode,
  IdCard,
  ChevronDown,
  Smartphone,
  ShieldCheck,
  BookOpen,
  Scale,
  AlertCircle,
  Siren,
  Bus,
  School,
  User,
  ArrowDown,
} from 'lucide-react';
import { useA11y } from '../context/A11yContext';
import { InteractiveTools } from '../components/InteractiveTools';
import { DirectoryAndNotices } from '../components/DirectoryAndNotices';
import {
  SignPlate,
  SignIcon,
  SignButton,
  SignTabs,
  SignField,
  signInputClass,
  NumberPlate,
  LaneRule,
} from '../components/ui/sign';
import { Reveal, Stagger, StaggerItem, CountUp } from '../components/ui/motion';
import {
  LIFE_SITUATIONS,
  STATS,
  FEE_MATRIX,
  MOCK_STATUS_RECORDS,
  formatCurrency,
  toBnDigits,
} from '../data/brtaData';

const VEHICLE_RECORDS = {
  'DHAKA METRO-GA 12-3456': {
    taxEn: 'Valid till 30 Jun 2027',
    taxBn: '৩০ জুন ২০২৭ পর্যন্ত বৈধ',
    fitnessEn: 'Valid till 18 Nov 2027',
    fitnessBn: '১৮ নভে ২০২৭ পর্যন্ত বৈধ',
    plateEn: 'Active — Mirpur Circle',
    plateBn: 'সক্রিয় — মিরপুর সার্কেল',
  },
  'DHAKA METRO-KA 45-9012': {
    taxEn: 'Valid till 15 Mar 2027',
    taxBn: '১৫ মার্চ ২০২৭ পর্যন্ত বৈধ',
    fitnessEn: 'Valid till 22 Aug 2027',
    fitnessBn: '২২ আগস্ট ২০২৭ পর্যন্ত বৈধ',
    plateEn: 'Active — Uttara Circle',
    plateBn: 'সক্রিয় — উত্তরা সার্কেল',
  },
  'CHATTO METRO-GHA 11-2088': {
    taxEn: 'Valid till 10 Dec 2026',
    taxBn: '১০ ডিসে ২০২৬ পর্যন্ত বৈধ',
    fitnessEn: 'Valid till 05 May 2027',
    fitnessBn: '০৫ মে ২০২৭ পর্যন্ত বৈধ',
    plateEn: 'Active — Chattogram Circle',
    plateBn: 'সক্রিয় — চট্টগ্রাম সার্কেল',
  },
};

const LIFE_ICONS = { driver: IdCard, owner: Car, operator: Bus, school: School };

// Sign semantics: circle = mandatory (you must do this), square = information.
const PRIMARY_TASKS = [
  { bn: 'লাইসেন্স আবেদন', en: 'Apply for licence', icon: CreditCard, page: 'driving-licence', frame: 'square' },
  { bn: 'লাইসেন্স নবায়ন', en: 'Renew licence', icon: IdCard, page: 'driving-licence', frame: 'square' },
  { bn: 'ফি হিসাব', en: 'Check fees', icon: Calculator, section: 'tools', frame: 'square' },
  { bn: 'ট্যাক্স টোকেন', en: 'Tax token', icon: Receipt, section: 'tools', frame: 'square' },
  { bn: 'ফিটনেস অ্যাপয়েন্টমেন্ট', en: 'Fitness appointment', icon: CalendarCheck, section: 'directory', frame: 'square' },
  { bn: 'পরীক্ষার ফলাফল', en: 'Test result', icon: FileSearch, section: 'tools', frame: 'square' },
  { bn: 'মোটরযান নিবন্ধন', en: 'Vehicle registration', icon: Car, section: 'services', frame: 'square' },
  { bn: 'মালিকানা বদলী', en: 'Transfer ownership', icon: User, section: 'services', frame: 'square' },
];

export const HomePage = ({ onNavigate, onOpenGRS }) => {
  const { lang } = useA11y();

  const [heroTab, setHeroTab] = useState('vehicle');
  const [plateInput, setPlateInput] = useState('Dhaka Metro-Ga 12-3456');
  const [checkedPlate, setCheckedPlate] = useState('Dhaka Metro-Ga 12-3456');
  const [dlInput, setDlInput] = useState('DL-2026-8841');
  const [checkedDl, setCheckedDl] = useState('DL-2026-8841');
  const [heroFeeKey, setHeroFeeKey] = useState('smart_non_prof');
  const [openSituation, setOpenSituation] = useState('driver');

  const vehicleData =
    VEHICLE_RECORDS[checkedPlate.trim().toUpperCase()] || VEHICLE_RECORDS['DHAKA METRO-GA 12-3456'];
  const dlRecord =
    MOCK_STATUS_RECORDS[checkedDl.trim().toUpperCase()] || MOCK_STATUS_RECORDS['DL-2026-8841'];

  const heroFee = FEE_MATRIX[heroFeeKey];
  const heroVat = Math.round(heroFee.base * heroFee.vatRate);
  const heroTotal = heroFee.base + heroVat + heroFee.cardFee;

  const t = (bn, en) => (lang === 'bn' ? bn : en);
  const goTask = (task) => (task.page ? onNavigate(task.page) : onNavigate('home', task.section));

  return (
    <div>
      {/* ===================== HERO ===================== */}
      <section id="hero-verify" className="scroll-mt-32 border-b-2 border-[var(--ink)] bg-[var(--color-bg)]">
        <div className="mx-auto max-w-[1340px] px-4 py-8 sm:px-6 sm:py-11 lg:px-8 lg:py-14">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* ---- left: statement + lookup plate ---- */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[11.5px] font-bold uppercase tracking-[0.08em]">
                <span className="inline-flex items-center gap-1.5 text-[var(--sign-green)]">
                  <span aria-hidden="true" className="inline-block h-2 w-2 rounded-full bg-[var(--sign-green)]" />
                  {t('বিএসপি ই-সেবা ২৪/৭ সচল', 'BSP e-services 24/7')}
                </span>
                <span aria-hidden="true" className="h-3 w-0.5 bg-[var(--color-border-soft)]" />
                <a
                  href="tel:16107"
                  className="inline-flex min-h-[44px] items-center text-[var(--ink)] underline decoration-2 underline-offset-4 hover:text-[var(--sign-red)]"
                >
                  {t('হেল্পলাইন ১৬১০৭', 'Helpline 16107')}
                </a>
              </div>

              <h1 className="mt-4 text-[36px] font-extrabold uppercase leading-[1.08] tracking-[-0.02em] text-[var(--color-text)] sm:text-[50px] lg:text-[60px]">
                {t('আজ আপনি কী', 'What do you want')}
                <br />
                {t('করতে চান?', 'to do today?')}
              </h1>

              <p className="mt-3.5 max-w-[520px] border-l-4 border-[var(--sign-yellow)] pl-3.5 text-[15px] leading-[1.6] text-[var(--color-text-secondary)]">
                {t(
                  'সেবা বেছে নিন, ফি আগে দেখে নিন, তারপর সরাসরি অনলাইনে আবেদন করুন — মাঝে কোনো দালাল নেই।',
                  'Pick a service, see the exact fee first, then apply online — no middlemen.'
                )}
              </p>

              {/* ---- lookup plate ---- */}
              <SignPlate className="mt-6 p-4 sm:p-5" shadow="md">
                <SignTabs
                  ariaLabel={t('দ্রুত যাচাই', 'Quick checks')}
                  value={heroTab}
                  onChange={setHeroTab}
                  tabs={[
                    { value: 'vehicle', label: t('গাড়ি', 'Vehicle'), icon: Car },
                    { value: 'license', label: t('লাইসেন্স', 'Licence'), icon: IdCard },
                    { value: 'fee', label: t('ফি', 'Fee'), icon: Calculator },
                  ]}
                  className="w-full sm:w-auto"
                />

                {heroTab === 'vehicle' && (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setCheckedPlate(plateInput);
                    }}
                    className="mt-4"
                  >
                    <SignField
                      id="hero-plate-input"
                      label={t('মোটরযানের নিবন্ধন নম্বর', 'Vehicle registration number')}
                      hint={t('উদাহরণ: ঢাকা মেট্রো-গা ১২-৩৪৫৬', 'Example: Dhaka Metro-Ga 12-3456')}
                    >
                      <input
                        type="text"
                        value={plateInput}
                        onChange={(e) => setPlateInput(e.target.value)}
                        placeholder="Dhaka Metro-Ga 12-3456"
                        className={`${signInputClass(false)} font-mono uppercase tracking-[0.04em]`}
                      />
                    </SignField>
                    <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center">
                      <SignButton type="submit" variant="primary" size="md" className="sm:flex-1">
                        {t('স্ট্যাটাস দেখুন', 'Check status')}
                        <ArrowRight size={16} strokeWidth={2.6} aria-hidden="true" />
                      </SignButton>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--color-text-muted)]">
                        {t('লগইন লাগবে না', 'No login needed')}
                      </span>
                    </div>

                    <dl
                      aria-live="polite"
                      className="mt-4 divide-y-2 divide-dashed divide-[var(--color-border-soft)] border-t-2 border-[var(--ink)]"
                    >
                      {[
                        { k: t('ট্যাক্স টোকেন', 'Tax token'), v: t(vehicleData.taxBn, vehicleData.taxEn), ok: true },
                        { k: t('ফিটনেস সনদ', 'Fitness'), v: t(vehicleData.fitnessBn, vehicleData.fitnessEn), ok: true },
                        { k: t('ডিজিটাল প্লেট', 'Digital plate'), v: t(vehicleData.plateBn, vehicleData.plateEn), ok: false },
                      ].map((row) => (
                        <div key={row.k} className="flex items-baseline justify-between gap-3 py-2">
                          <dt className="shrink-0 text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--color-text-muted)]">
                            {row.k}
                          </dt>
                          <dd
                            className={`text-right text-[13.5px] font-bold ${
                              row.ok ? 'text-[var(--sign-green)]' : 'text-[var(--color-text)]'
                            }`}
                          >
                            {row.v}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </form>
                )}

                {heroTab === 'license' && (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setCheckedDl(dlInput);
                    }}
                    className="mt-4"
                  >
                    <SignField
                      id="hero-dl-input"
                      label={t('ড্রাইভিং লাইসেন্স নম্বর', 'Driving licence number')}
                      hint={t('উদাহরণ: DL-2026-8841', 'Example: DL-2026-8841')}
                    >
                      <input
                        type="text"
                        value={dlInput}
                        onChange={(e) => setDlInput(e.target.value)}
                        placeholder="DL-2026-8841"
                        className={`${signInputClass(false)} font-mono uppercase tracking-[0.04em]`}
                      />
                    </SignField>
                    <SignButton type="submit" variant="primary" size="md" className="mt-3 w-full">
                      {t('লাইসেন্স যাচাই', 'Check licence')}
                      <ArrowRight size={16} strokeWidth={2.6} aria-hidden="true" />
                    </SignButton>

                    <dl
                      aria-live="polite"
                      className="mt-4 divide-y-2 divide-dashed divide-[var(--color-border-soft)] border-t-2 border-[var(--ink)]"
                    >
                      {[
                        { k: t('আবেদনকারী', 'Applicant'), v: t(dlRecord.nameBn, dlRecord.nameEn) },
                        { k: t('স্মার্ট কার্ড', 'Smart card'), v: t(dlRecord.stageBn, dlRecord.stageEn) },
                        { k: t('সার্কেল', 'Circle'), v: t(dlRecord.circleBn, dlRecord.circleEn) },
                      ].map((row) => (
                        <div key={row.k} className="flex items-baseline justify-between gap-3 py-2">
                          <dt className="shrink-0 text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--color-text-muted)]">
                            {row.k}
                          </dt>
                          <dd className="text-right text-[13.5px] font-bold text-[var(--color-text)]">{row.v}</dd>
                        </div>
                      ))}
                    </dl>
                  </form>
                )}

                {heroTab === 'fee' && (
                  <div className="mt-4">
                    <SignField id="hero-fee-select" label={t('সেবার ধরন', 'Service type')}>
                      <select
                        value={heroFeeKey}
                        onChange={(e) => setHeroFeeKey(e.target.value)}
                        className={signInputClass(false)}
                      >
                        {Object.entries(FEE_MATRIX).map(([key, item]) => (
                          <option key={key} value={key}>
                            {t(item.bn, item.en)}
                          </option>
                        ))}
                      </select>
                    </SignField>

                    <div className="mt-3 flex items-end justify-between gap-3 border-2 border-[var(--ink)] bg-[var(--sign-yellow)] px-4 py-3">
                      <span className="text-[11px] font-bold uppercase leading-tight tracking-[0.1em] text-[var(--ink)]">
                        {t('সর্বমোট প্রদেয়', 'Total payable')}
                      </span>
                      <span className="font-mono text-[24px] font-extrabold leading-none text-[var(--ink)]">
                        {formatCurrency(heroTotal, lang)}
                      </span>
                    </div>

                    <SignButton
                      type="button"
                      onClick={() => onNavigate('home', 'tools')}
                      variant="outline"
                      size="md"
                      className="mt-3 w-full"
                    >
                      {t('বিস্তারিত হিসাব', 'Full breakdown')}
                      <ArrowRight size={16} strokeWidth={2.6} aria-hidden="true" />
                    </SignButton>
                  </div>
                )}
              </SignPlate>
            </div>

            {/* ---- right: verification plate ---- */}
            <div className="lg:col-span-5">
              <SignPlate tone="ink" className="p-5" shadow="md">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--sign-yellow)]">
                  {t('ই-ডকুমেন্ট যাচাই', 'E-document verification')}
                </p>

                <div className="mt-3.5">
                  <NumberPlate value="DHK METRO GA 12-3456" size="sm" />
                </div>

                <div className="mt-4 space-y-3 border-t-2 border-[#3a3a3a] pt-4">
                  <div className="flex items-start gap-3">
                    <SignIcon frame="square" size={34}>
                      <QrCode size={17} strokeWidth={2.4} />
                    </SignIcon>
                    <div className="min-w-0">
                      <p className="text-[14px] font-bold text-[var(--color-surface)]">
                        {t('কিউআর-যাচাইকৃত ই-ডকুমেন্ট', 'QR-verified e-document')}
                      </p>
                      <p className="text-[12px] text-[#b9b7b0]">
                        {t('সকল চেকপোস্টে গ্রহণযোগ্য', 'Accepted at all checkpoints')}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <SignIcon frame="square" size={34}>
                      <ShieldCheck size={17} strokeWidth={2.4} />
                    </SignIcon>
                    <div className="min-w-0">
                      <p className="text-[14px] font-bold text-[var(--color-surface)]">
                        {t('বায়োমেট্রিক মিলিয়ে দেখা হয়েছে', 'Biometric verified')}
                      </p>
                      <p className="text-[12px] text-[#b9b7b0]">
                        {t('মিরপুর সার্কেল · ১২ ডিসে ২০২৬', 'Mirpur Circle · 12 Dec 2026')}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-baseline justify-between border-t-2 border-[#3a3a3a] pt-3">
                  <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#b9b7b0]">
                    {t('মাসিক যাচাই', 'Monthly checks')}
                  </span>
                  <span className="font-mono text-[20px] font-extrabold text-[var(--sign-yellow)]">
                    {t('১,৪২,০০০+', '142,000+')}
                  </span>
                </div>
              </SignPlate>

              <div className="mt-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--color-text-muted)]">
                <ArrowDown size={14} strokeWidth={2.6} aria-hidden="true" />
                {t('ই-ডকুমেন্ট যাচাই — যেকোনো চেকপোস্টে', 'Verify an e-document — at any checkpoint')}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== 8 PRIMARY TASK BOARD ===================== */}
      <section id="services" className="scroll-mt-32 border-b-2 border-[var(--ink)] bg-[var(--color-surface)]">
        <div className="mx-auto max-w-[1340px] px-4 py-9 sm:px-6 sm:py-11 lg:px-8">
          <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <Reveal>
              <h2 className="text-[22px] font-extrabold uppercase leading-none tracking-[-0.01em] text-[var(--color-text)] sm:text-[28px]">
                {t('সবচেয়ে বেশি করা কাজ', 'Most-requested tasks')}
              </h2>
              <p className="mt-1.5 text-[13px] text-[var(--color-text-secondary)]">
                {t('আটটি কাজ — এক ক্লিকেই শুরু।', 'Eight tasks, one click to start.')}
              </p>
            </Reveal>
            <SignButton type="button" onClick={() => onNavigate('driving-licence')} variant="outline" size="sm">
              {t('লাইসেন্স গাইড', 'Licence guide')}
              <ArrowRight size={14} strokeWidth={2.6} aria-hidden="true" />
            </SignButton>
          </div>

          <Stagger className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4" stagger={0.04}>
            {PRIMARY_TASKS.map((task) => {
              const Icon = task.icon;
              return (
                <StaggerItem key={task.en}>
                  <button
                    type="button"
                    onClick={() => goTask(task)}
                    className="group flex min-h-[76px] w-full items-center gap-3 rounded-[var(--radius-md)] border-2 border-[var(--ink)] bg-[var(--color-surface)] px-3.5 py-3 text-left transition-colors hover:bg-[var(--sign-yellow)] focus-visible:outline-none focus-visible:shadow-[var(--shadow-focus)]"
                  >
                    <SignIcon frame={task.frame} size={38}>
                      <Icon size={18} strokeWidth={2.4} />
                    </SignIcon>
                    <span className="min-w-0 flex-1 text-[14px] font-bold uppercase leading-[1.25] tracking-[0.01em] text-[var(--color-text)]">
                      {t(task.bn, task.en)}
                    </span>
                    <ArrowRight
                      size={16}
                      strokeWidth={2.6}
                      aria-hidden="true"
                      className="shrink-0 text-[var(--color-text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--ink)]"
                    />
                  </button>
                </StaggerItem>
              );
            })}
          </Stagger>

          <LaneRule className="mt-6" />
        </div>
      </section>

      {/* ===================== SERVICES BY ROLE ===================== */}
      <section id="services-by-category" className="scroll-mt-32 bg-[var(--color-bg)]">
        <div className="mx-auto max-w-[1340px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <Reveal>
            <h2 className="text-[22px] font-extrabold uppercase leading-none tracking-[-0.01em] text-[var(--color-text)] sm:text-[28px]">
              {t('আপনি কে — সেই অনুযায়ী সেবা', 'Services by who you are')}
            </h2>
            <p className="mt-1.5 max-w-2xl text-[13px] text-[var(--color-text-secondary)]">
              {t('প্রতিটি দলের জন্য আলাদা রুট। ট্যাপ করে খুলুন।', 'A separate route per role. Tap to open.')}
            </p>
          </Reveal>

          <Stagger className="mt-5 grid grid-cols-1 items-start gap-2.5 lg:grid-cols-4" stagger={0.05}>
            {LIFE_SITUATIONS.map((s, idx) => {
              const Icon = LIFE_ICONS[s.id] || User;
              const open = openSituation === s.id;
              return (
                <StaggerItem key={s.id}>
                  <div className="border-2 border-[var(--ink)] bg-[var(--color-surface)]">
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={`situation-${s.id}`}
                      onClick={() => setOpenSituation(open ? null : s.id)}
                      className="flex min-h-[64px] w-full items-center gap-2.5 px-3 py-3 text-left transition-colors hover:bg-[var(--sign-yellow)] focus-visible:outline-none focus-visible:shadow-[var(--shadow-focus)]"
                    >
                      <span
                        aria-hidden="true"
                        className="inline-flex h-7 w-7 shrink-0 items-center justify-center font-mono text-[15px] font-extrabold text-[var(--color-text-muted)]"
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[14.5px] font-extrabold uppercase leading-tight tracking-[0.01em] text-[var(--color-text)]">
                          {t(s.bn, s.en)}
                        </span>
                        <span className="mt-0.5 block text-[11.5px] leading-tight text-[var(--color-text-secondary)]">
                          {t(s.summaryBn, s.summaryEn)}
                        </span>
                      </span>
                      <ChevronDown
                        size={17}
                        strokeWidth={2.6}
                        aria-hidden="true"
                        className="shrink-0 text-[var(--ink)] transition-transform duration-200"
                        style={{ transform: open ? 'rotate(180deg)' : 'none' }}
                      />
                    </button>

                    <div
                      id={`situation-${s.id}`}
                      className="grid overflow-hidden transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      style={{ gridTemplateRows: open ? '1fr' : '0fr' }}
                      inert={open ? undefined : ''}
                    >
                      <div className="min-h-0">
                        <ul className="divide-y-2 divide-dashed divide-[var(--color-border-soft)] border-t-2 border-[var(--ink)] px-3">
                          {s.links.map((l) => (
                            <li key={l.en}>
                              <button
                                type="button"
                                onClick={() =>
                                  l.target === 'driving-licence'
                                    ? onNavigate('driving-licence')
                                    : onNavigate('home', l.target)
                                }
                                className="group flex min-h-[48px] w-full items-center justify-between gap-2 text-left text-[13.5px] font-semibold text-[var(--color-text)] hover:text-[var(--sign-green)]"
                              >
                                <span>{t(l.bn, l.en)}</span>
                                <ArrowRight
                                  size={14}
                                  strokeWidth={2.6}
                                  aria-hidden="true"
                                  className="shrink-0 text-[var(--color-text-muted)] transition-transform group-hover:translate-x-0.5"
                                />
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* ===================== TOOLS + DIRECTORY ===================== */}
      <InteractiveTools />
      <DirectoryAndNotices />

      {/* ===================== STATS + ACCOUNTABILITY ===================== */}
      <section id="about" className="scroll-mt-32 border-y-2 border-[var(--ink)] bg-[var(--color-surface)]">
        <div className="mx-auto max-w-[1340px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <Reveal>
            <h2 className="text-[22px] font-extrabold uppercase leading-none tracking-[-0.01em] text-[var(--color-text)] sm:text-[28px]">
              {t('স্বচ্ছতা ও পরিসংখ্যান', 'Transparency and statistics')}
            </h2>
            <p className="mt-1.5 max-w-2xl text-[13px] text-[var(--color-text-secondary)]">
              {t('সংখ্যাগুলো প্রকাশ্য — প্রতি মাসে হালনাগাদ।', 'Public figures — updated monthly.')}
            </p>
          </Reveal>

          <Stagger className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3" stagger={0.07}>
            {STATS.map((s) => (
              <StaggerItem key={s.id}>
                <div className="flex h-full flex-col justify-between border-2 border-[var(--ink)] bg-[var(--color-surface)] p-4">
                  <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--color-text-muted)]">
                    {t(s.labelBn, s.labelEn)}
                  </p>
                  <p className="mt-2 font-mono text-[28px] font-extrabold leading-none tracking-tight text-[var(--ink)]">
                    {s.count != null ? (
                      <CountUp
                        value={s.count}
                        format={(n) =>
                          lang === 'bn'
                            ? toBnDigits(Math.round(n).toLocaleString('en-IN'))
                            : Math.round(n).toLocaleString('en-IN')
                        }
                      />
                    ) : (
                      t(s.valueBn, s.valueEn)
                    )}
                  </p>
                  <p className="mt-2 border-t-2 border-dashed border-[var(--color-border-soft)] pt-1.5 text-[11px] text-[var(--color-text-secondary)]">
                    {t(s.noteBn, s.noteEn)}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <Stagger className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4" stagger={0.05}>
            {[
              { bn: 'সিটিজেন্স চার্টার', en: "Citizen's charter", icon: BookOpen, action: () => onNavigate('home', 'about') },
              { bn: 'তথ্য অধিকার', en: 'Right to information', icon: Scale, action: () => onNavigate('home', 'about') },
              { bn: 'অভিযোগ (GRS)', en: 'Complaint (GRS)', icon: AlertCircle, action: onOpenGRS },
              { bn: 'উদ্ভাবন কর্নার', en: 'Innovation corner', icon: ShieldCheck, action: () => onNavigate('home', 'about') },
            ].map((a) => {
              const Icon = a.icon;
              return (
                <StaggerItem key={a.en}>
                  <button
                    type="button"
                    onClick={a.action}
                    className="group flex min-h-[72px] w-full items-center gap-2.5 border-2 border-[var(--ink)] bg-[var(--color-surface)] px-3 py-2.5 text-left transition-colors hover:bg-[var(--sign-yellow)] focus-visible:outline-none focus-visible:shadow-[var(--shadow-focus)]"
                  >
                    <SignIcon frame={a.frame || 'square'} size={34}>
                      <Icon size={16} strokeWidth={2.4} />
                    </SignIcon>
                    <span className="min-w-0 text-[13px] font-bold uppercase leading-tight tracking-[0.01em] text-[var(--color-text)]">
                      {t(a.bn, a.en)}
                    </span>
                  </button>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* ===================== APP + EMERGENCY + BSP ===================== */}
      <section className="bg-[var(--color-bg)]">
        <div className="mx-auto max-w-[1340px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <div className="grid grid-cols-1 gap-2.5 lg:grid-cols-2">
            <div className="border-2 border-[var(--ink)] bg-[var(--color-surface)]">
              <div className="flex items-center gap-2 border-b-2 border-[var(--ink)] bg-[var(--ink)] px-4 py-2">
                <Smartphone size={15} strokeWidth={2.4} className="text-[var(--sign-yellow)]" aria-hidden="true" />
                <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--color-surface)]">
                  {t('মোবাইল অ্যাপ', 'Mobile app')}
                </span>
              </div>
              <div className="p-4 sm:p-5">
                <h2 className="text-[20px] font-extrabold uppercase leading-tight tracking-[-0.01em] text-[var(--color-text)]">
                  {t('বিআরটিএ সেবা অ্যাপ', 'BRTA Sheba app')}
                </h2>
                <p className="mt-1.5 max-w-md text-[13.5px] leading-[1.6] text-[var(--color-text-secondary)]">
                  {t(
                    'লাইসেন্স, ফিটনেস ও ট্যাক্স টোকেনের তথ্য এখন ফোনেই।',
                    'Licence, fitness and tax token details on your phone.'
                  )}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <SignButton
                    as="a"
                    href="https://play.google.com/store/apps/details?id=com.orange.brtasheba"
                    target="_blank"
                    rel="noreferrer"
                    variant="primary"
                    size="sm"
                  >
                    Google Play
                  </SignButton>
                  <SignButton
                    as="a"
                    href="https://apps.apple.com/app/brta-sheba/id1600000000"
                    target="_blank"
                    rel="noreferrer"
                    variant="outline"
                    size="sm"
                  >
                    App Store
                  </SignButton>
                </div>
              </div>
            </div>

            <div className="border-2 border-[var(--ink)] bg-[var(--color-surface)]">
              <div className="flex items-center gap-2 border-b-2 border-[var(--ink)] bg-[var(--sign-red)] px-4 py-2">
                <Siren size={15} strokeWidth={2.4} className="text-white" aria-hidden="true" />
                <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-white">
                  {t('জরুরি নম্বর', 'Emergency numbers')}
                </span>
              </div>
              <div className="grid grid-cols-3 divide-x-2 divide-[var(--ink)]">
                {[
                  { num: '৩৩৩', numEn: '333', bn: 'জাতীয় সেবা', en: 'National', tel: '333' },
                  { num: '৯৯৯', numEn: '999', bn: 'জরুরি', en: 'Emergency', tel: '999' },
                  { num: '১০২', numEn: '102', bn: 'ফায়ার', en: 'Fire', tel: '102' },
                ].map((e) => (
                  <a
                    key={e.tel}
                    href={`tel:${e.tel}`}
                    className="flex min-h-[88px] flex-col items-center justify-center px-2 py-3 text-center transition-colors hover:bg-[var(--sign-yellow)]"
                  >
                    <span className="font-mono text-[26px] font-extrabold leading-none text-[var(--ink)]">
                      {t(e.num, e.numEn)}
                    </span>
                    <span className="mt-1 text-[10px] font-bold uppercase tracking-[0.1em] text-[var(--color-text-muted)]">
                      {t(e.bn, e.en)}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-2.5 flex flex-col items-start justify-between gap-4 border-2 border-[var(--ink)] bg-[var(--sign-yellow)] p-4 sm:flex-row sm:items-center sm:p-5">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--ink)]">
                {t('সমন্বিত অনলাইন সেবা', 'Unified online service')}
              </p>
              <h2 className="mt-1 text-[19px] font-extrabold uppercase leading-tight tracking-[-0.01em] text-[var(--ink)]">
                {t('আবেদন প্রস্তুত? বিএসপি পোর্টালে যান', 'Ready? Continue to the BSP portal')}
              </h2>
              <p className="mt-1.5 text-[13px] leading-[1.55] text-[var(--ink)]">
                {t(
                  'এনআইডি ও মোবাইল নম্বর দিয়ে লার্নার লাইসেন্স, ফিটনেস অ্যাপয়েন্টমেন্ট ও ফি পরিশোধ।',
                  'NID and mobile number for learner licences, fitness appointments and payments.'
                )}
              </p>
            </div>
            <SignButton
              as="a"
              href="https://bsp.brta.gov.bd/"
              target="_blank"
              rel="noreferrer"
              variant="primary"
              size="md"
              className="shrink-0"
            >
              {t('পোর্টালে যান', 'Open portal')}
              <ExternalLink size={15} strokeWidth={2.6} aria-hidden="true" />
            </SignButton>
          </div>
        </div>
      </section>
    </div>
  );
};