import React from 'react';
import {
  Phone,
  ShieldCheck,
  AlertCircle,
  BookOpen,
  Scale,
  ExternalLink,
  Facebook,
  Youtube,
  MapPin,
  Mail,
  Printer,
} from 'lucide-react';
import { useA11y } from '../context/A11yContext';
import { NationalPortalFooter } from './ui/NationalPortalFooter';

export const Footer = ({ onNavigate, onOpenGRS }) => {
  const { lang } = useA11y();

  const linkCls =
    'text-[var(--color-text-secondary)] underline-offset-2 hover:text-[var(--color-primary)] hover:underline';

  return (
    <footer id="contact" className="mt-12 border-t border-[var(--color-border)] bg-[var(--color-surface)]">
      {/* Accountability & emergency strip */}
      <div className="border-b border-[var(--color-border)] bg-[var(--color-bg)]">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 px-4 py-8 sm:grid-cols-2 lg:grid-cols-4">
          <button
            type="button"
            onClick={() => onNavigate('home', 'about')}
            className="rounded-[14px] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 text-left shadow-card transition-editorial hover:-translate-y-0.5 hover:border-[var(--color-primary-soft)] focus-visible:outline-none focus-visible:shadow-focus"
          >
            <div className="flex items-center gap-2 text-[var(--color-primary)]">
              <BookOpen size={18} strokeWidth={1.75} aria-hidden="true" />
              <h3 className="text-sm font-bold text-[var(--color-text)]">
                {lang === 'bn' ? 'সিটিজেন্‌স চার্টার' : "Citizen's Charter"}
              </h3>
            </div>
            <p className="mt-1.5 text-xs text-[var(--color-text-secondary)]">
              {lang === 'bn'
                ? 'প্রতিটি সেবার নির্ধারিত সময়সীমা ও সরকারি ফি সম্পর্কে জানুন।'
                : 'Service delivery timelines and guaranteed citizen standards.'}
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('home', 'about')}
            className="rounded-[14px] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 text-left shadow-card transition-editorial hover:-translate-y-0.5 hover:border-[var(--color-primary-soft)] focus-visible:outline-none focus-visible:shadow-focus"
          >
            <div className="flex items-center gap-2 text-[var(--color-primary)]">
              <Scale size={18} strokeWidth={1.75} aria-hidden="true" />
              <h3 className="text-sm font-bold text-[var(--color-text)]">
                {lang === 'bn' ? 'তথ্য অধিকার (RTI)' : 'Right to Information'}
              </h3>
            </div>
            <p className="mt-1.5 text-xs text-[var(--color-text-secondary)]">
              {lang === 'bn'
                ? 'দায়িত্বপ্রাপ্ত কর্মকর্তা ও অনলাইন তথ্য প্রাপ্তির আবেদন।'
                : 'Designated information officers and public records access.'}
            </p>
          </button>

          <button
            type="button"
            onClick={onOpenGRS}
            className="rounded-[14px] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 text-left shadow-card transition-editorial hover:-translate-y-0.5 hover:border-[var(--red-500)] focus-visible:outline-none focus-visible:shadow-focus"
          >
            <div className="flex items-center gap-2 text-[var(--red-500)]">
              <AlertCircle size={18} strokeWidth={1.75} aria-hidden="true" />
              <h3 className="text-sm font-bold text-[var(--color-text)]">
                {lang === 'bn' ? 'অভিযোগ প্রতিকার (GRS)' : 'Grievance Redress (GRS)'}
              </h3>
            </div>
            <p className="mt-1.5 text-xs text-[var(--color-text-secondary)]">
              {lang === 'bn'
                ? 'অতিরিক্ত ভাড়া বা হয়রানির বিরুদ্ধে সরাসরি অভিযোগ দাখিল করুন।'
                : 'Submit an official complaint directly to BRTA monitoring cell.'}
            </p>
          </button>

          <div className="rounded-[14px] border border-[var(--color-primary-soft)] bg-[var(--color-primary-bg)] p-4">
            <div className="flex items-center gap-2 text-[var(--color-primary)]">
              <Phone size={18} strokeWidth={1.75} aria-hidden="true" />
              <h3 className="text-sm font-bold text-[var(--color-text)]">
                {lang === 'bn' ? 'জরুরি হেল্পলাইন' : 'Emergency Helplines'}
              </h3>
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-sm font-extrabold">
              <a href="tel:16107" className="inline-flex min-h-[44px] items-center text-[var(--color-primary)] hover:underline">
                {lang === 'bn' ? '১৬১০৭ (বিআরটিএ)' : '16107 (BRTA)'}
              </a>
              <a href="tel:999" className="inline-flex min-h-[44px] items-center text-[var(--red-500)] hover:underline">
                {lang === 'bn' ? '৯৯৯ (জরুরি)' : '999 (SOS)'}
              </a>
              <a href="tel:333" className="inline-flex min-h-[44px] items-center text-[var(--color-primary)] hover:underline">
                {lang === 'bn' ? '৩৩৩ (সেবা)' : '333 (Service)'}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-start gap-2.5">
              <div className="hc-invert flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] bg-[var(--primary-500)] text-white">
                <ShieldCheck size={18} strokeWidth={2} aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-extrabold text-[var(--color-text)]">
                  {lang === 'bn'
                    ? 'বাংলাদেশ সড়ক পরিবহন কর্তৃপক্ষ (বিআরটিএ)'
                    : 'Bangladesh Road Transport Authority (BRTA)'}
                </p>
                <p className="mt-1 flex items-start gap-1.5 text-xs text-[var(--color-text-secondary)]">
                  <MapPin size={14} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
                  {lang === 'bn'
                    ? 'বিআরটিএ ভবন, নতুন বিমানবন্দর সড়ক, বনানী, ঢাকা-১২১২'
                    : 'BRTA Bhaban, New Airport Road, Banani, Dhaka-1212'}
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-[var(--color-text-secondary)]">
                  <Mail size={14} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
                  <a href="mailto:info@brta.gov.bd" className="inline-flex min-h-[44px] items-center underline-offset-2 hover:text-[var(--color-primary)] hover:underline">
                    info@brta.gov.bd
                  </a>
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-xs leading-relaxed text-[var(--color-text-secondary)]">
              {lang === 'bn'
                ? 'সড়ক নিরাপত্তা নিশ্চিতকরণ ও নাগরিকদের জন্য সহজ, স্বচ্ছ এবং ডিজিটাল পরিবহন সেবা প্রদানে অঙ্গীকারবদ্ধ।'
                : 'Committed to road safety and transparent, accessible digital transport services for every citizen of Bangladesh.'}
            </p>

            {/* Official channels — real BRTA accounts only */}
            <div className="mt-5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-muted)]">
                {lang === 'bn' ? 'অফিসিয়াল চ্যানেল' : 'Official Channels'}
              </h4>
              <div className="mt-2 flex items-center gap-2">
                <a
                  href="https://www.facebook.com/brta.gov.bd"
                  target="_blank"
                  rel="noreferrer"
                  aria-label={lang === 'bn' ? 'বিআরটিএ ফেসবুক পেজ (নতুন ট্যাবে)' : 'BRTA Facebook page (opens in a new tab)'}
                  className="flex h-11 w-11 items-center justify-center rounded-[8px] border border-[var(--color-border-strong)] text-[var(--color-text-secondary)] hover:border-[var(--primary-500)] hover:text-[var(--color-primary)]"
                >
                  <Facebook size={18} strokeWidth={1.75} aria-hidden="true" />
                </a>
                <a
                  href="https://www.youtube.com/@brta"
                  target="_blank"
                  rel="noreferrer"
                  aria-label={lang === 'bn' ? 'বিআরটিএ ইউটিউব চ্যানেল (নতুন ট্যাবে)' : 'BRTA YouTube channel (opens in a new tab)'}
                  className="flex h-11 w-11 items-center justify-center rounded-[8px] border border-[var(--color-border-strong)] text-[var(--color-text-secondary)] hover:border-[var(--primary-500)] hover:text-[var(--color-primary)]"
                >
                  <Youtube size={18} strokeWidth={1.75} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-muted)]">
              {lang === 'bn' ? 'দ্রুত লিংক' : 'Quick Links'}
            </h4>
            <ul className="mt-3 space-y-1 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('driving-licence')}
                  className="inline-flex min-h-[44px] w-full items-center text-left text-[var(--color-text-secondary)] hover:text-[var(--color-primary)]"
                >
                  {lang === 'bn' ? 'ড্রাইভিং লাইসেন্স নির্দেশিকা' : 'Driving Licence Guide'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'tools')}
                  className="inline-flex min-h-[44px] w-full items-center text-left text-[var(--color-text-secondary)] hover:text-[var(--color-primary)]"
                >
                  {lang === 'bn' ? 'ফি ক্যালকুলেটর ও ভাড়া' : 'Fee Calculator & Fares'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'directory')}
                  className="inline-flex min-h-[44px] w-full items-center text-left text-[var(--color-text-secondary)] hover:text-[var(--color-primary)]"
                >
                  {lang === 'bn' ? 'সার্কেল অফিসসমূহ' : 'Circle Offices'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-left text-[var(--color-text-secondary)] hover:text-[var(--color-primary)]"
                >
                  <Printer size={14} strokeWidth={1.75} aria-hidden="true" />
                  {lang === 'bn' ? 'এই পৃষ্ঠা প্রিন্ট করুন' : 'Print this page'}
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-muted)]">
              {lang === 'bn' ? 'সরকারি পোর্টাল' : 'Connected Portals'}
            </h4>
            <ul className="mt-3 space-y-1 text-sm">
              <li>
                <a
                  href="https://bsp.brta.gov.bd/"
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex min-h-[44px] items-center gap-1.5 ${linkCls}`}
                >
                  {lang === 'bn' ? 'বিআরটিএ সার্ভিস পোর্টাল (BSP)' : 'BRTA Service Portal (BSP)'}
                  <ExternalLink size={13} strokeWidth={1.75} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://bangladesh.gov.bd/"
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex min-h-[44px] items-center gap-1.5 ${linkCls}`}
                >
                  {lang === 'bn' ? 'জাতীয় তথ্য বাতায়ন' : 'Bangladesh National Portal'}
                  <ExternalLink size={13} strokeWidth={1.75} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://grs.gov.bd/"
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex min-h-[44px] items-center gap-1.5 ${linkCls}`}
                >
                  {lang === 'bn' ? 'কেন্দ্রীয় অভিযোগ প্রতিকার ব্যবস্থা' : 'Central GRS Portal'}
                  <ExternalLink size={13} strokeWidth={1.75} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-[var(--color-border)] pt-6 text-xs text-[var(--color-text-secondary)] sm:flex-row sm:items-center">
          <p>
            © ২০২৬ {lang === 'bn' ? 'বাংলাদেশ সড়ক পরিবহন কর্তৃপক্ষ (বিআরটিএ)' : 'Bangladesh Road Transport Authority (BRTA)'}
          </p>
          <p className="text-[var(--color-text-muted)]">
            {lang === 'bn'
              ? 'কারিগরি সহায়তা: এ২আই · WCAG 2.1 AA প্রয়োজন অনুসরণে ডিজাইন'
              : 'Technical support: a2i · Designed to WCAG 2.1 AA'}
          </p>
        </div>
      </div>

      {/* National Portal framework footer — must not be modified in production */}
      <NationalPortalFooter />
    </footer>
  );
};
