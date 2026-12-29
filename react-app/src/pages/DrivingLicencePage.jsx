import React, { useState } from 'react';
import {
  ArrowLeft,
  Clock,
  CreditCard,
  ShieldCheck,
  CheckSquare,
  Square,
  ExternalLink,
  ChevronDown,
  FileDown,
  HelpCircle,
} from 'lucide-react';
import { useA11y } from '../context/A11yContext';
import { Timeline } from '../components/ui/Timeline';
import { MagneticButton } from '../components/ui/MagneticButton';
import { toBnDigits } from '../data/brtaData';

export const DrivingLicencePage = ({ onBack, onOpenFeeCalc }) => {
  const { lang } = useA11y();
  const [checkedDocs, setCheckedDocs] = useState({
    nid: true,
    medical: false,
    blood: false,
    utility: false,
    photo: false,
  });
  const [openFaq, setOpenFaq] = useState(0);

  const toggleDoc = (key) => {
    setCheckedDocs((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const docs = [
    {
      key: 'nid',
      bn: 'জাতীয় পরিচয়পত্র (NID) — সর্বনিম্ন বয়স ১৮ বছর (অপেশাদার) / ২১ বছর (পেশাদার)',
      en: 'National ID (NID) — Minimum age 18 (Non-Professional) / 21 (Professional)',
    },
    {
      key: 'medical',
      bn: 'রেজিস্টার্ড চিকিৎসক কর্তৃক স্বাক্ষরিত মেডিকেল ফিটনেস সনদ (স্ক্যান কপি)',
      en: 'Medical Fitness Certificate signed by a registered physician (scan copy)',
    },
    {
      key: 'blood',
      bn: 'রক্তের গ্রুপ পরীক্ষার রিপোর্ট (ডায়াগনস্টিক ল্যাব)',
      en: 'Blood Group Test Report from a recognized diagnostic lab',
    },
    {
      key: 'utility',
      bn: 'বর্তমান ঠিকানার বিদ্যুৎ / গ্যাস / পানির বিলের কপি',
      en: 'Recent electricity, gas, or water utility bill for present address',
    },
    {
      key: 'photo',
      bn: 'সদ্য তোলা পাসপোর্ট সাইজ রঙিন ছবি (সাদা ব্যাকগ্রাউন্ড)',
      en: 'Recent passport-size colour photograph (white background)',
    },
  ];

  const readyCount = Object.values(checkedDocs).filter(Boolean).length;

  const timelineSteps = [
    {
      stepNumber: lang === 'bn' ? '১' : '1',
      badge: lang === 'bn' ? 'অনলাইন · ১০ মিনিট' : 'Online · 10 mins',
      title: lang === 'bn' ? 'ই-লার্নার লাইসেন্স আবেদন' : 'Apply for E-Learner Licence',
      content: (
        <div className="space-y-3 text-sm text-[var(--color-text-secondary)]">
          <p>
            {lang === 'bn'
              ? 'বিআরটিএ সার্ভিস পোর্টাল (bsp.brta.gov.bd)-এ এনআইডি ও মোবাইল নম্বর দিয়ে নিবন্ধন করুন। প্রয়োজনীয় কাগজপত্র আপলোড করে অনলাইনে ফি পরিশোধ করলেই তাৎক্ষণিক ই-লার্নার ডাউনলোড করতে পারবেন।'
              : 'Register on bsp.brta.gov.bd using your NID and mobile number. Upload your documents and pay the learner fee online to download your instant E-Learner permit with your exam date.'}
          </p>
          <div className="flex flex-wrap gap-2 text-xs font-semibold">
            <span className="rounded-[8px] bg-[var(--color-primary-bg)] px-2.5 py-1 text-[var(--color-primary)]">
              {lang === 'bn' ? 'এক ক্যাটাগরি: ৳ ৩৪৫' : 'Single Category: BDT 345'}
            </span>
            <span className="rounded-[8px] bg-[var(--color-bg)] px-2.5 py-1 text-[var(--color-text)]">
              {lang === 'bn' ? 'দুই ক্যাটাগরি: ৳ ৫১৮' : 'Dual Category: BDT 518'}
            </span>
          </div>
        </div>
      ),
    },
    {
      stepNumber: lang === 'bn' ? '২' : '2',
      badge: lang === 'bn' ? 'সার্কেল অফিস · ১ দিন' : 'Circle Office · 1 day',
      title: lang === 'bn' ? 'কম্পিটেন্সি টেস্ট (লিখিত, মৌখিক ও ব্যবহারিক)' : 'Competency Board Test',
      content: (
        <div className="space-y-2 text-sm text-[var(--color-text-secondary)]">
          <p>
            {lang === 'bn'
              ? 'ই-লার্নারে উল্লিখিত তারিখে সংশ্লিষ্ট সার্কেল অফিসে উপস্থিত হয়ে লিখিত (ট্রাফিক আইন), মৌখিক (রোড সাইন) এবং ব্যবহারিক (গাড়ি চালনা) পরীক্ষায় অংশগ্রহণ করুন।'
              : 'Appear at your assigned BRTA Circle Office on the date printed on your E-Learner for the written (traffic rules), oral (road signs), and practical driving test.'}
          </p>
          <p className="text-xs font-semibold text-[var(--color-primary)]">
            {lang === 'bn'
              ? 'পরীক্ষার ফলাফল সাধারণত একই দিন সন্ধ্যায় বিএসপি ওয়েবসাইটে প্রকাশিত হয়।'
              : 'Board results are typically published online on the same evening.'}
          </p>
        </div>
      ),
    },
    {
      stepNumber: lang === 'bn' ? '৩' : '3',
      badge: lang === 'bn' ? 'অনলাইন + বায়োমেট্রিক' : 'Online + Biometrics',
      title: lang === 'bn' ? 'স্মার্ট কার্ড ফি পরিশোধ ও বায়োমেট্রিক' : 'Smart Card Fee & Biometrics',
      content: (
        <div className="space-y-2 text-sm text-[var(--color-text-secondary)]">
          <p>
            {lang === 'bn'
              ? 'পরীক্ষায় উত্তীর্ণ হওয়ার পর বিএসপি পোর্টালে স্মার্ট কার্ডের ফি পরিশোধ করুন এবং নির্ধারিত তারিখে সার্কেল অফিসে আঙুলের ছাপ, ছবি ও স্বাক্ষর প্রদান করুন।'
              : 'Once passed, pay the Smart Card licence fee online via BSP and book a short slot at your circle office for digital fingerprints, photo, and signature.'}
          </p>
        </div>
      ),
    },
    {
      stepNumber: lang === 'bn' ? '৪' : '4',
      badge: lang === 'bn' ? 'তাৎক্ষণিক বৈধতা' : 'Instant Validity',
      title: lang === 'bn' ? 'ই-ড্রাইভিং লাইসেন্স ডাউনলোড' : 'Download E-Driving Licence',
      content: (
        <div className="space-y-2 text-sm text-[var(--color-text-secondary)]">
          <p>
            {lang === 'bn'
              ? 'বায়োমেট্রিক সম্পন্ন হওয়ার সাথে সাথেই কিউআর কোডযুক্ত ই-ড্রাইভিং লাইসেন্স আপনার বিএসপি অ্যাকাউন্টে যুক্ত হবে, যা সড়কে বৈধ লাইসেন্স হিসেবে গ্রহণযোগ্য।'
              : 'Immediately after biometrics, your QR-verified E-Driving Licence becomes available in your BSP dashboard — legally valid for driving nationwide while your physical card prints.'}
          </p>
        </div>
      ),
    },
    {
      stepNumber: lang === 'bn' ? '৫' : '5',
      badge: lang === 'bn' ? 'কুরিয়ার ডেলিভারি' : 'Courier Delivery',
      title: lang === 'bn' ? 'ডাকযোগে স্মার্ট কার্ড প্রাপ্তি' : 'Smart Card Home Delivery',
      content: (
        <div className="space-y-2 text-sm text-[var(--color-text-secondary)]">
          <p>
            {lang === 'bn'
              ? 'স্মার্ট কার্ড প্রিন্ট সম্পন্ন হলে এসএমএস নোটিফিকেশন পাবেন এবং বাংলাদেশ ডাক বিভাগের মাধ্যমে আপনার বর্তমান ঠিকানায় কার্ড পৌঁছে দেওয়া হবে।'
              : 'You will receive an SMS alert once printed, and your polycarbonate Smart Card will be delivered directly to your address via Bangladesh Post Office.'}
          </p>
        </div>
      ),
    },
  ];

  const faqs = [
    {
      qBn: 'ই-ড্রাইভিং লাইসেন্স কি ট্রাফিক পুলিশের কাছে বৈধ?',
      qEn: 'Is the E-Driving Licence legally valid for traffic police checks?',
      aBn: 'হ্যাঁ। কিউআর কোডযুক্ত ই-ড্রাইভিং লাইসেন্স সম্পূর্ণ বৈধ এবং ট্রাফিক পুলিশ তাৎক্ষণিকভাবে এটি যাচাই করতে পারেন।',
      aEn: 'Yes. The QR-enabled E-Driving Licence is officially recognized nationwide and can be scanned instantly by traffic authorities.',
    },
    {
      qBn: 'ড্রাইভিং পরীক্ষায় অকৃতকার্য হলে আবার কবে দেওয়া যাবে?',
      qEn: 'What if I do not pass the driving test on my first attempt?',
      aBn: 'অকৃতকার্য হলে ১৫ দিন পর পুনরায় বিএসপি পোর্টালের মাধ্যমে রিটest ফি পরিশোধ করে নতুন তারিখ নিতে পারবেন।',
      aEn: 'You can schedule a re-test through the BSP portal after 15 days by paying the standard re-examination fee.',
    },
    {
      qBn: 'পেশাদার লাইসেন্সের জন্য অতিরিক্ত কী কাগজ লাগে?',
      qEn: 'What extra documents are required for a Professional licence?',
      aBn: 'পেশাদার ড্রাইভিং লাইসেন্সের জন্য ন্যূনতম বয়স ২১ বছর, সরকারি হাসপাতাল থেকে ডোপ টেস্ট রিপোর্ট এবং পুলিশ ভেরিফিকেশন প্রযোজ্য।',
      aEn: 'Professional applicants must be at least 21 years old and submit a government hospital dope test report alongside police verification.',
    },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:py-12">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs font-semibold text-[var(--color-text-muted)]">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1 text-[var(--color-primary)] hover:underline"
        >
          <ArrowLeft size={14} strokeWidth={2} />
          {lang === 'bn' ? 'হোমপেজ' : 'Homepage'}
        </button>
        <span>/</span>
        <span>{lang === 'bn' ? 'সেবা সমূহ' : 'Services'}</span>
        <span>/</span>
        <span className="text-[var(--color-text)]">
          {lang === 'bn' ? 'ড্রাইভিং লাইসেন্স' : 'Driving Licence'}
        </span>
      </nav>

      {/* Service Header + Quick Facts Grid */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <span className="inline-flex items-center gap-1.5 rounded-[8px] border border-[var(--color-primary-soft)] bg-[var(--color-primary-bg)] px-3 py-1 text-xs font-bold text-[var(--color-primary)]">
            <ShieldCheck size={14} strokeWidth={2} />
            {lang === 'bn' ? 'সিটিজেন্‌স চার্টার সেবা #০১' : "Citizen's Charter Service #01"}
          </span>
          <h1 className="mt-3 text-[30px] sm:text-[38px] font-bold leading-[1.24] tracking-[-0.025em] text-[var(--color-text)]">
            {lang === 'bn'
              ? 'ড্রাইভিং লাইসেন্স আবেদন ও স্মার্ট কার্ড নির্দেশিকা'
              : 'Driving Licence Application & Smart Card Guide'}
          </h1>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[var(--color-text-secondary)]">
            {lang === 'bn'
              ? 'শিক্ষানবিশ (ই-লার্নার) থেকে শুরু করে স্মার্ট কার্ড হাতে পাওয়া পর্যন্ত প্রতিটি ধাপ, সরকারি ফি এবং প্রয়োজনীয় কাগজপত্র এখানে স্পষ্টভাবে দেওয়া হলো।'
              : 'Everything you need to go from your online E-Learner permit to receiving your polycarbonate Smart Card — official fees, timelines, and document verification.'}
          </p>

          {/* Aceternity Scroll-Linked Timeline */}
          <div className="mt-10">
            <Timeline
              data={timelineSteps}
              heading={lang === 'bn' ? '৫ ধাপে সম্পূর্ণ প্রক্রিয়া' : 'Complete 5-Step Process'}
              subheading={
                lang === 'bn'
                  ? 'নিচে স্ক্রল করে প্রতিটি ধাপের বিবরণ ও করণীয় দেখুন।'
                  : 'Follow each stage in sequence — no middlemen required.'
              }
            />
          </div>

          {/* FAQ Accordion */}
          <div className="mt-12">
            <div className="mb-4 flex items-center gap-2">
              <HelpCircle size={20} strokeWidth={1.75} className="text-[var(--color-primary)]" />
              <h2 className="text-xl sm:text-2xl font-extrabold text-[var(--color-text)]">
                {lang === 'bn' ? 'সাধারণ জিজ্ঞাসা (FAQ)' : 'Frequently Asked Questions'}
              </h2>
            </div>
            <div className="space-y-3">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="overflow-hidden rounded-[12px] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-card"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm sm:text-base font-bold text-[var(--color-text)] hover:bg-[var(--color-bg)]"
                    >
                      <span>{lang === 'bn' ? faq.qBn : faq.qEn}</span>
                      <ChevronDown
                        size={18}
                        strokeWidth={1.75}
                        className={`shrink-0 text-[var(--color-primary)] transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-[var(--color-border)] px-5 py-4 text-sm text-[var(--color-text-secondary)]">
                        {lang === 'bn' ? faq.aBn : faq.aEn}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Sticky Sidebar: Quick Facts + Interactive Readiness Checklist */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="sticky top-28 space-y-6">
            {/* Quick Facts Card */}
            <div className="rounded-[20px] border border-[var(--color-primary-soft)] bg-[var(--color-surface)] p-6 shadow-elevated">
              <h2 className="text-base font-extrabold text-[var(--color-text)]">
                {lang === 'bn' ? 'এক নজরে তথ্য' : 'Service Quick Facts'}
              </h2>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-2.5">
                  <dt className="inline-flex items-center gap-1.5 text-[var(--color-text-secondary)]">
                    <CreditCard size={16} strokeWidth={1.75} className="text-[var(--color-primary)]" />
                    {lang === 'bn' ? 'মোট সরকারি ফি' : 'Total Official Fee'}
                  </dt>
                  <dd className="font-mono font-bold text-[var(--color-primary)]">
                    {lang === 'bn' ? '৳ ৪,৫৪৫' : 'BDT 4,545'}
                  </dd>
                </div>
                <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-2.5">
                  <dt className="inline-flex items-center gap-1.5 text-[var(--color-text-secondary)]">
                    <Clock size={16} strokeWidth={1.75} className="text-[var(--color-primary)]" />
                    {lang === 'bn' ? 'মেয়াদ (অপেশাদার)' : 'Validity (Non-Prof)'}
                  </dt>
                  <dd className="font-semibold text-[var(--color-text)]">
                    {lang === 'bn' ? '১০ বছর' : '10 Years'}
                  </dd>
                </div>
                <div className="flex items-center justify-between pb-1">
                  <dt className="text-[var(--color-text-secondary)]">
                    {lang === 'bn' ? 'আবেদন মাধ্যম' : 'Application Mode'}
                  </dt>
                  <dd className="font-semibold text-[var(--color-primary)]">
                    {lang === 'bn' ? '১০০% অনলাইন (BSP)' : '100% Online (BSP)'}
                  </dd>
                </div>
              </dl>

              <div className="mt-5 flex flex-col gap-2.5">
                <MagneticButton className="w-full">
                  <a
                    href="https://bsp.brta.gov.bd/"
                    target="_blank"
                    rel="noreferrer"
                    className="hc-invert flex w-full items-center justify-center gap-2 rounded-[8px] bg-[var(--color-primary)] px-4 py-3 text-sm font-bold text-white shadow-card hover:bg-[var(--color-primary-hover)]"
                  >
                    {lang === 'bn' ? 'বিএসপি-তে আবেদন শুরু করুন' : 'Start Application on BSP'}
                    <ExternalLink size={16} strokeWidth={1.75} />
                  </a>
                </MagneticButton>
                <button
                  type="button"
                  onClick={onOpenFeeCalc}
                  className="w-full rounded-[8px] border border-[var(--color-border-strong)] bg-[var(--color-bg)] px-4 py-2.5 text-xs font-bold text-[var(--color-text)] hover:border-[var(--color-primary)]"
                >
                  {lang === 'bn' ? 'বিস্তারিত ফি ক্যালকুলেটর খুলুন' : 'Open Detailed Fee Calculator'}
                </button>
              </div>
            </div>

            {/* Interactive Document Readiness Checklist */}
            <div className="rounded-[20px] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-card">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-base font-extrabold text-[var(--color-text)]">
                  {lang === 'bn' ? 'কাগজপত্র প্রস্তুতি তালিকা' : 'Document Readiness Checklist'}
                </h2>
                <span className="rounded-full bg-[var(--color-primary-bg)] px-2.5 py-0.5 font-mono text-xs font-bold text-[var(--color-primary)]">
                  {lang === 'bn'
                    ? `${toBnDigits(readyCount)}/${toBnDigits(docs.length)}`
                    : `${readyCount}/${docs.length}`}
                </span>
              </div>
              <p className="mt-1 text-xs text-[var(--color-text-muted)]">
                {lang === 'bn'
                  ? 'আবেদনের আগে যেসব কাগজ প্রস্তুত আছে টিক দিন:'
                  : 'Tick off each document before starting on BSP:'}
              </p>

              <ul className="mt-4 space-y-2.5">
                {docs.map((doc) => {
                  const checked = checkedDocs[doc.key];
                  return (
                    <li key={doc.key}>
                      <button
                        type="button"
                        onClick={() => toggleDoc(doc.key)}
                        className={`flex w-full items-start gap-2.5 rounded-[10px] border p-2.5 text-left text-xs transition-colors ${
                          checked
                            ? 'border-[var(--color-primary-soft)] bg-[var(--color-primary-bg)] text-[var(--color-text)]'
                            : 'border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text-secondary)]'
                        }`}
                      >
                        {checked ? (
                          <CheckSquare
                            size={16}
                            strokeWidth={2}
                            className="mt-0.5 shrink-0 text-[var(--color-primary)]"
                          />
                        ) : (
                          <Square
                            size={16}
                            strokeWidth={1.75}
                            className="mt-0.5 shrink-0 text-[var(--color-text-muted)]"
                          />
                        )}
                        <span className={checked ? 'font-semibold' : ''}>
                          {lang === 'bn' ? doc.bn : doc.en}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-4 border-t border-[var(--color-border)] pt-4">
                <a
                  href="#medical-form"
                  onClick={(e) => e.preventDefault()}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--color-primary)] hover:underline"
                >
                  <FileDown size={15} strokeWidth={1.75} />
                  {lang === 'bn'
                    ? 'মেডিকেল সার্টিফিকেট নমুনা ফরম (PDF)'
                    : 'Download Medical Certificate Form (PDF)'}
                </a>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
