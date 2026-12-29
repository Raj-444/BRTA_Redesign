import React, { useState } from 'react';
import {
  ArrowLeft, Clock, CreditCard, ShieldCheck, CheckSquare, Square,
  ExternalLink, ChevronDown, FileDown, HelpCircle,
} from 'lucide-react';
import { useA11y } from '../context/A11yContext';
import { SignPlate, SignButton, SignIcon, LaneRule } from '../components/ui/sign';
import { toBnDigits } from '../data/brtaData';

/**
 * Driving licence guide — signage grammar.
 *
 * The journey is a numbered route: each stage is a ruled block with a black
 * step badge, a destination-style header cell and the detail below it.
 * FAQ is a ruled accordion; the sidebar is two plates (quick facts, checklist).
 */
export const DrivingLicencePage = ({ onBack, onOpenFeeCalc }) => {
  const { lang } = useA11y();
  const t = (bn, en) => (lang === 'bn' ? bn : en);

  const [checkedDocs, setCheckedDocs] = useState({
    nid: true, medical: false, blood: false, utility: false, photo: false,
  });
  const [openFaq, setOpenFaq] = useState(0);

  const toggleDoc = (key) => setCheckedDocs((prev) => ({ ...prev, [key]: !prev[key] }));

  const docs = [
    {
      key: 'nid',
      bn: 'জাতীয় পরিচয়পত্র (NID) — সর্বনিম্ন বয়স ১৮ বছর (অপেশাদার) / ২১ বছর (পেশাদার)',
      en: 'National ID (NID) — minimum age 18 (non-professional) / 21 (professional)',
    },
    {
      key: 'medical',
      bn: 'রেজিস্টার্ড চিকিৎসক কর্তৃক স্বাক্ষরিত মেডিকেল ফিটনেস সনদ (স্ক্যান কপি)',
      en: 'Medical fitness certificate signed by a registered physician (scan copy)',
    },
    {
      key: 'blood',
      bn: 'রক্তের গ্রুপ পরীক্ষার রিপোর্ট (ডায়াগনস্টিক ল্যাব)',
      en: 'Blood group test report from a recognised diagnostic lab',
    },
    {
      key: 'utility',
      bn: 'বর্তমান ঠিকানার বিদ্যুৎ / গ্যাস / পানির বিলের কপি',
      en: 'Recent electricity, gas or water utility bill for present address',
    },
    {
      key: 'photo',
      bn: 'সদ্য তোলা পাসপোর্ট সাইজ রঙিন ছবি (সাদা ব্যাকগ্রাউন্ড)',
      en: 'Recent passport-size colour photograph (white background)',
    },
  ];

  const readyCount = Object.values(checkedDocs).filter(Boolean).length;

  const steps = [
    {
      n: '১', badge: t('অনলাইন · ১০ মিনিট', 'Online · 10 mins'),
      title: t('ই-লার্নার লাইসেন্স আবেদন', 'Apply for E-Learner licence'),
      body: t(
        'বিআরটিএ সার্ভিস পোর্টাল (bsp.brta.gov.bd)-এ এনআইডি ও মোবাইল নম্বর দিয়ে নিবন্ধন করুন। প্রয়োজনীয় কাগজপত্র আপলোড করে অনলাইনে ফি পরিশোধ করলেই তাৎক্ষণিক ই-লার্নার ডাউনলোড করতে পারবেন।',
        'Register on bsp.brta.gov.bd using your NID and mobile number. Upload your documents and pay the learner fee online to download your instant E-Learner permit with your exam date.'
      ),
      chips: [t('এক ক্যাটাগরি: ৳ ৩৪৫', 'Single category: BDT 345'), t('দুই ক্যাটাগরি: ৳ ৫১৮', 'Dual category: BDT 518')],
    },
    {
      n: '২', badge: t('সার্কেল অফিস · ১ দিন', 'Circle office · 1 day'),
      title: t('কম্পিটেন্সি টেস্ট (লিখিত, মৌখিক ও ব্যবহারিক)', 'Competency board test'),
      body: t(
        'ই-লার্নারে উল্লিখিত তারিখে সংশ্লিষ্ট সার্কেল অফিসে উপস্থিত হয়ে লিখিত (ট্রাফিক আইন), মৌখিক (রোড সাইন) এবং ব্যবহারিক (গাড়ি চালনা) পরীক্ষায় অংশগ্রহণ করুন।',
        'Appear at your assigned BRTA circle office on the date printed on your E-Learner for the written (traffic rules), oral (road signs) and practical driving test.'
      ),
      note: t('পরীক্ষার ফলাফল সাধারণত একই দিন সন্ধ্যায় বিএসপি ওয়েবসাইটে প্রকাশিত হয়।', 'Board results are typically published online the same evening.'),
    },
    {
      n: '৩', badge: t('অনলাইন + বায়োমেট্রিক', 'Online + biometrics'),
      title: t('স্মার্ট কার্ড ফি পরিশোধ ও বায়োমেট্রিক', 'Smart card fee & biometrics'),
      body: t(
        'পরীক্ষায় উত্তীর্ণ হওয়ার পর বিএসপি পোর্টালে স্মার্ট কার্ডের ফি পরিশোধ করুন এবং নির্ধারিত তারিখে সার্কেল অফিসে আঙুলের ছাপ, ছবি ও স্বাক্ষর প্রদান করুন।',
        'Once passed, pay the smart card licence fee online via BSP and book a short slot at your circle office for digital fingerprints, photo and signature.'
      ),
    },
    {
      n: '৪', badge: t('তাৎক্ষণিক বৈধতা', 'Instant validity'),
      title: t('ই-ড্রাইভিং লাইসেন্স ডাউনলোড', 'Download E-Driving Licence'),
      body: t(
        'বায়োমেট্রিক সম্পন্ন হওয়ার সাথে সাথেই কিউআর কোডযুক্ত ই-ড্রাইভিং লাইসেন্স আপনার বিএসপি অ্যাকাউন্টে যুক্ত হবে, যা সড়কে বৈধ লাইসেন্স হিসেবে গ্রহণযোগ্য।',
        'Immediately after biometrics, your QR-verified E-Driving Licence becomes available in your BSP dashboard — legally valid for driving nationwide while your physical card prints.'
      ),
    },
    {
      n: '৫', badge: t('কুরিয়ার ডেলিভারি', 'Courier delivery'),
      title: t('ডাকযোগে স্মার্ট কার্ড প্রাপ্তি', 'Smart card home delivery'),
      body: t(
        'স্মার্ট কার্ড প্রিন্ট সম্পন্ন হলে এসএমএস নোটিফিকেশন পাবেন এবং বাংলাদেশ ডাক বিভাগের মাধ্যমে আপনার বর্তমান ঠিকানায় কার্ড পৌঁছে দেওয়া হবে।',
        'You will receive an SMS alert once printed, and your polycarbonate smart card will be delivered to your address via Bangladesh Post Office.'
      ),
    },
  ];

  const faqs = [
    {
      qBn: 'ই-ড্রাইভিং লাইসেন্স কি ট্রাফিক পুলিশের কাছে বৈধ?',
      qEn: 'Is the E-Driving Licence legally valid for traffic police checks?',
      aBn: 'হ্যাঁ। কিউআর কোডযুক্ত ই-ড্রাইভিং লাইসেন্স সম্পূর্ণ বৈধ এবং ট্রাফিক পুলিশ তাৎক্ষণিকভাবে এটি যাচাই করতে পারেন।',
      aEn: 'Yes. The QR-enabled E-Driving Licence is officially recognised nationwide and can be scanned instantly by traffic authorities.',
    },
    {
      qBn: 'ড্রাইভিং পরীক্ষায় অকৃতকার্য হলে আবার কবে দেওয়া যাবে?',
      qEn: 'What if I do not pass the driving test on my first attempt?',
      aBn: 'অকৃতকার্য হলে ১৫ দিন পর পুনরায় বিএসপি পোর্টালের মাধ্যমে রি-টেস্ট ফি পরিশোধ করে নতুন তারিখ নিতে পারবেন।',
      aEn: 'You can schedule a re-test through the BSP portal after 15 days by paying the standard re-examination fee.',
    },
    {
      qBn: 'পেশাদার লাইসেন্সের জন্য অতিরিক্ত কী কাগজ লাগে?',
      qEn: 'What extra documents are required for a professional licence?',
      aBn: 'পেশাদার ড্রাইভিং লাইসেন্সের জন্য ন্যূনতম বয়স ২১ বছর, সরকারি হাসপাতাল থেকে ডোপ টেস্ট রিপোর্ট এবং পুলিশ ভেরিফিকেশন প্রযোজ্য।',
      aEn: 'Professional applicants must be at least 21 years old and submit a government hospital dope test report alongside police verification.',
    },
  ];

  return (
    <div className="mx-auto max-w-[1340px] px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      {/* breadcrumb */}
      <nav aria-label={t('ব্রেডক্রাম্ব', 'Breadcrumb')} className="mb-5 flex flex-wrap items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.08em] text-[var(--color-text-muted)]">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[44px] items-center gap-1.5 text-[var(--color-text)] hover:text-[var(--sign-green)]"
        >
          <ArrowLeft size={14} strokeWidth={2.6} aria-hidden="true" />
          {t('হোমপেজ', 'Home')}
        </button>
        <span aria-hidden="true">/</span>
        <span>{t('সেবা সমূহ', 'Services')}</span>
        <span aria-hidden="true">/</span>
        <span className="text-[var(--color-text)]">{t('ড্রাইভিং লাইসেন্স', 'Driving licence')}</span>
      </nav>

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
        {/* ================= MAIN ================= */}
        <div className="lg:col-span-8">
          <span className="inline-flex items-center gap-1.5 border-2 border-[var(--ink)] bg-[var(--sign-yellow)] px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--ink)]">
            <ShieldCheck size={13} strokeWidth={2.6} aria-hidden="true" />
            {t('সিটিজেন্স চার্টার সেবা #০১', "Citizen's charter service #01")}
          </span>

          <h1 className="mt-3 text-[30px] font-extrabold uppercase leading-[1.12] tracking-[-0.02em] text-[var(--color-text)] sm:text-[40px]">
            {t('ড্রাইভিং লাইসেন্স আবেদন ও স্মার্ট কার্ড নির্দেশিকা', 'Driving licence application & smart card guide')}
          </h1>

          <p className="mt-3 max-w-2xl border-l-4 border-[var(--sign-yellow)] pl-3.5 text-[14.5px] leading-[1.7] text-[var(--color-text-secondary)]">
            {t(
              'শিক্ষানবিশ (ই-লার্নার) থেকে শুরু করে স্মার্ট কার্ড হাতে পাওয়া পর্যন্ত প্রতিটি ধাপ, সরকারি ফি এবং প্রয়োজনীয় কাগজপত্র এখানে স্পষ্টভাবে দেওয়া হলো।',
              'Everything from your online E-Learner permit to receiving your polycarbonate smart card — official fees, timelines and document checks.'
            )}
          </p>

          {/* ---- 5-step route ---- */}
          <h2 className="mt-9 text-[20px] font-extrabold uppercase leading-none tracking-[-0.01em] text-[var(--color-text)] sm:text-[24px]">
            {t('৫ ধাপে সম্পূর্ণ প্রক্রিয়া', 'Complete 5-step process')}
          </h2>
          <p className="mt-1.5 text-[13px] text-[var(--color-text-secondary)]">
            {t('প্রতিটি ধাপ ক্রমানুসারে অনুসরণ করুন — কোনো দালাল লাগবে না।', 'Follow each stage in sequence — no middlemen needed.')}
          </p>

          <ol className="mt-5 border-t-2 border-[var(--ink)]">
            {steps.map((s) => (
              <li key={s.n} className="border-b-2 border-[var(--ink)] py-4">
                <div className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border-2 border-[var(--ink)] bg-[var(--ink)] font-mono text-[14px] font-extrabold text-[var(--sign-yellow)]"
                  >
                    {s.n}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
                      {s.badge}
                    </p>
                    <h3 className="mt-0.5 text-[16px] font-extrabold leading-snug text-[var(--color-text)]">
                      {s.title}
                    </h3>
                    <p className="mt-1.5 text-[14px] leading-[1.7] text-[var(--color-text-secondary)]">
                      {s.body}
                    </p>
                    {s.chips && (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {s.chips.map((c) => (
                          <span
                            key={c}
                            className="inline-flex items-center border-2 border-[var(--ink)] bg-[var(--color-surface)] px-2 py-0.5 font-mono text-[11.5px] font-bold text-[var(--color-text)]"
                          >
                            {c}
                          </span>
                        ))}
                      </div>
                    )}
                    {s.note && (
                      <p className="mt-2 text-[12.5px] font-semibold text-[var(--sign-green)]">{s.note}</p>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ol>

          {/* ---- FAQ ---- */}
          <div className="mt-10">
            <div className="flex items-center gap-2">
              <HelpCircle size={20} strokeWidth={2.4} className="text-[var(--color-text)]" aria-hidden="true" />
              <h2 className="text-[20px] font-extrabold uppercase leading-none tracking-[-0.01em] text-[var(--color-text)] sm:text-[24px]">
                {t('সাধারণ জিজ্ঞাসা', 'Frequently asked questions')}
              </h2>
            </div>

            <div className="mt-4 border-t-2 border-[var(--ink)]">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={idx} className="border-b-2 border-[var(--ink)]">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${idx}`}
                      className="flex min-h-[56px] w-full items-center justify-between gap-4 py-3 text-left text-[15px] font-bold text-[var(--color-text)] transition-colors hover:bg-[var(--sign-yellow)] focus-visible:outline-none focus-visible:shadow-[var(--shadow-focus)]"
                    >
                      <span>{lang === 'bn' ? faq.qBn : faq.qEn}</span>
                      <ChevronDown
                        size={18}
                        strokeWidth={2.6}
                        aria-hidden="true"
                        className="shrink-0 transition-transform duration-200"
                        style={{ transform: isOpen ? 'rotate(180deg)' : 'none' }}
                      />
                    </button>
                    <div
                      id={`faq-panel-${idx}`}
                      className="grid overflow-hidden transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
                      inert={isOpen ? undefined : ''}
                    >
                      <div className="min-h-0">
                        <p className="pb-4 pr-8 text-[14px] leading-[1.7] text-[var(--color-text-secondary)]">
                          {lang === 'bn' ? faq.aBn : faq.aEn}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ================= SIDEBAR ================= */}
        <aside className="lg:col-span-4">
          <div className="sticky top-28 space-y-4">
            {/* quick facts */}
            <SignPlate className="overflow-hidden" shadow="md">
              <p className="border-b-2 border-[var(--ink)] bg-[var(--ink)] px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--sign-yellow)]">
                {t('এক নজরে তথ্য', 'Service quick facts')}
              </p>
              <dl className="divide-y-2 divide-dashed divide-[var(--color-border-soft)] px-4 text-[13.5px]">
                <div className="flex items-center justify-between gap-3 py-2.5">
                  <dt className="inline-flex items-center gap-1.5 text-[var(--color-text-secondary)]">
                    <CreditCard size={14} strokeWidth={2.4} className="text-[var(--color-text-muted)]" aria-hidden="true" />
                    {t('মোট সরকারি ফি', 'Total official fee')}
                  </dt>
                  <dd className="font-mono font-extrabold text-[var(--color-text)]">
                    {t('৳ ৪,৫৪৫', 'BDT 4,545')}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3 py-2.5">
                  <dt className="inline-flex items-center gap-1.5 text-[var(--color-text-secondary)]">
                    <Clock size={14} strokeWidth={2.4} className="text-[var(--color-text-muted)]" aria-hidden="true" />
                    {t('মেয়াদ (অপেশাদার)', 'Validity (non-prof)')}
                  </dt>
                  <dd className="font-bold text-[var(--color-text)]">{t('১০ বছর', '10 years')}</dd>
                </div>
                <div className="flex items-center justify-between gap-3 py-2.5">
                  <dt className="text-[var(--color-text-secondary)]">{t('আবেদন ও ফি', 'Application & fee')}</dt>
                  <dd className="font-bold text-[var(--color-text)]">{t('অনলাইন (BSP)', 'Online (BSP)')}</dd>
                </div>
              </dl>

              <div className="space-y-2 border-t-2 border-[var(--ink)] p-4">
                <SignButton
                  as="a"
                  href="https://bsp.brta.gov.bd/"
                  target="_blank"
                  rel="noreferrer"
                  variant="primary"
                  size="md"
                  className="w-full"
                >
                  {t('বিএসপি-তে আবেদন শুরু', 'Start application on BSP')}
                  <ExternalLink size={15} strokeWidth={2.6} aria-hidden="true" />
                </SignButton>
                <SignButton type="button" variant="outline" size="sm" className="w-full" onClick={onOpenFeeCalc}>
                  {t('ফি ক্যালকুলেটর খুলুন', 'Open fee calculator')}
                </SignButton>
              </div>
            </SignPlate>

            {/* document checklist */}
            <SignPlate className="overflow-hidden" shadow="sm">
              <div className="flex items-center justify-between gap-2 border-b-2 border-[var(--ink)] bg-[var(--sign-yellow)] px-4 py-2.5">
                <h2 className="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--ink)]">
                  {t('কাগজপত্র প্রস্তুতি তালিকা', 'Document readiness')}
                </h2>
                <span className="border-2 border-[var(--ink)] bg-[var(--color-surface)] px-1.5 py-0.5 font-mono text-[11.5px] font-extrabold text-[var(--ink)]">
                  {lang === 'bn'
                    ? `${toBnDigits(readyCount)}/${toBnDigits(docs.length)}`
                    : `${readyCount}/${docs.length}`}
                </span>
              </div>

              <div className="p-4">
                <p className="text-[12px] text-[var(--color-text-secondary)]">
                  {t('আবেদনের আগে যেসব কাগজ প্রস্তুত আছে টিক দিন:', 'Tick off each document before starting on BSP:')}
                </p>

                <ul className="mt-3 divide-y-2 divide-dashed divide-[var(--color-border-soft)] border-t-2 border-[var(--ink)]">
                  {docs.map((doc) => {
                    const checked = checkedDocs[doc.key];
                    return (
                      <li key={doc.key}>
                        <button
                          type="button"
                          onClick={() => toggleDoc(doc.key)}
                          aria-pressed={checked}
                          className="flex min-h-[52px] w-full items-start gap-2.5 py-2.5 text-left text-[13px] leading-[1.55] transition-colors hover:bg-[var(--color-bg-subtle)]"
                        >
                          {checked ? (
                            <CheckSquare
                              size={16}
                              strokeWidth={2.4}
                              className="mt-0.5 shrink-0 text-[var(--sign-green)]"
                              aria-hidden="true"
                            />
                          ) : (
                            <Square
                              size={16}
                              strokeWidth={2.2}
                              className="mt-0.5 shrink-0 text-[var(--color-text-muted)]"
                              aria-hidden="true"
                            />
                          )}
                          <span className={checked ? 'font-semibold text-[var(--color-text)]' : 'text-[var(--color-text-secondary)]'}>
                            {lang === 'bn' ? doc.bn : doc.en}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>

                <a
                  href="#medical-form"
                  onClick={(e) => e.preventDefault()}
                  className="mt-3 inline-flex min-h-[44px] items-center gap-1.5 border-2 border-[var(--ink)] px-2.5 text-[12px] font-bold text-[var(--color-text)] transition-colors hover:bg-[var(--sign-yellow)]"
                >
                  <FileDown size={15} strokeWidth={2.4} aria-hidden="true" />
                  {t('মেডিকেল সার্টিফিকেট নমুনা ফরম (PDF)', 'Medical certificate form (PDF)')}
                </a>
              </div>
            </SignPlate>
          </div>
        </aside>
      </div>

      <LaneRule className="mt-10" />
    </div>
  );
};