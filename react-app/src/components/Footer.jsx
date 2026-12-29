import React from 'react';
import {
  Phone, ShieldCheck, AlertCircle, BookOpen, Scale,
  ExternalLink, Facebook, Youtube, MapPin, Mail, Printer, ArrowRight, ArrowUpRight,
} from 'lucide-react';
import { useA11y } from '../context/A11yContext';
import { NationalPortalFooter } from './ui/NationalPortalFooter';
import { SignIcon } from './ui/sign';

/**
 * BRTA footer — signage grammar.
 *
 * Reads as an information board rather than a card stack: a black rail of
 * divided cells, dashed lane rules between rows, hard-edged plates, no
 * rounded corners beyond 4px and no soft shadow.
 */
export const Footer = ({ onNavigate, onOpenGRS }) => {
  const { lang } = useA11y();
  const t = (bn, en) => (lang === 'bn' ? bn : en);

  const cellBtn =
    'flex min-h-[52px] w-full items-center justify-between gap-3 border-b-2 border-dashed border-white/15 py-3 text-left text-[13.5px] font-semibold text-[var(--color-surface)] transition-colors hover:text-[var(--sign-yellow)] last:border-b-0';

  return (
    <footer id="contact" className="mt-12">
      {/* ============ ACCOUNTABILITY RAIL — four sign plates ============ */}
      <div className="border-t-2 border-[var(--ink)] bg-[var(--color-bg)]">
        <div className="mx-auto grid max-w-[1340px] grid-cols-1 gap-2.5 px-4 py-6 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            {
              bn: 'সিটিজেন্স চার্টার', en: "Citizen's charter", icon: BookOpen,
              noteBn: 'প্রতিটি সেবার সময়সীমা ও ফি', noteEn: 'Timelines and fees per service',
              onClick: () => onNavigate('home', 'about'),
            },
            {
              bn: 'তথ্য অধিকার (RTI)', en: 'Right to information', icon: Scale,
              noteBn: 'দায়িত্বপ্রাপ্ত কর্মকর্তা ও আবেদন', noteEn: 'Designated officers, online request',
              onClick: () => onNavigate('home', 'about'),
            },
            {
              bn: 'অভিযোগ প্রতিকার (GRS)', en: 'Grievance redress (GRS)', icon: AlertCircle,
              noteBn: 'অতিরিক্ত ভাড়া বা হয়রানি', noteEn: 'Overcharging or harassment',
              onClick: onOpenGRS,
            },
          ].map((a) => {
            const Icon = a.icon;
            return (
              <button
                key={a.en}
                type="button"
                onClick={a.onClick}
                className="group flex min-h-[80px] items-start gap-3 border-2 border-[var(--ink)] bg-[var(--color-surface)] p-3 text-left transition-colors hover:bg-[var(--sign-yellow)] focus-visible:outline-none focus-visible:shadow-[var(--shadow-focus)]"
              >
                <SignIcon size={34}>
                  <Icon size={16} strokeWidth={2.4} />
                </SignIcon>
                <span className="min-w-0">
                  <span className="block text-[13px] font-extrabold uppercase leading-tight tracking-[0.01em] text-[var(--color-text)]">
                    {t(a.bn, a.en)}
                  </span>
                  <span className="mt-1 block text-[11.5px] leading-snug text-[var(--color-text-secondary)]">
                    {t(a.noteBn, a.noteEn)}
                  </span>
                </span>
              </button>
            );
          })}

          {/* emergency plate — yellow field, black numerals */}
          <div className="flex min-h-[80px] items-start gap-3 border-2 border-[var(--ink)] bg-[var(--sign-yellow)] p-3">
            <SignIcon size={34} className="!border-[var(--ink)] !bg-[var(--ink)] !text-[var(--sign-yellow)]">
              <Phone size={16} strokeWidth={2.4} />
            </SignIcon>
            <div>
              <span className="block text-[13px] font-extrabold uppercase leading-tight tracking-[0.01em] text-[var(--ink)]">
                {t('জরুরি নম্বর', 'Emergency')}
              </span>
              <div className="mt-1.5 flex flex-wrap items-center gap-x-3 font-mono text-[13px] font-extrabold text-[var(--ink)]">
                {[
                  { tel: '16107', label: t('বিআরটিএ', 'BRTA') },
                  { tel: '999', label: t('জরুরি', 'SOS') },
                  { tel: '333', label: t('সেবা', 'Service') },
                ].map((n) => (
                  <a
                    key={n.tel}
                    href={`tel:${n.tel}`}
                    className="inline-flex min-h-[44px] items-center gap-1 underline decoration-2 underline-offset-[3px] hover:no-underline"
                  >
                    {n.tel}
                    <span className="text-[10px] font-bold uppercase tracking-[0.08em] opacity-70"> {n.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ============ INFORMATION BOARD — black field, divided cells ============ */}
      <div className="border-t-2 border-[var(--ink)] bg-[var(--ink)] text-[var(--color-surface)]">
        <div className="mx-auto max-w-[1340px] px-4 py-9 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-x-8 gap-y-7 md:grid-cols-12">
            {/* identity */}
            <div className="md:col-span-5">
              <div className="flex items-start gap-3">
                <SignIcon size={34} className="!border-[var(--sign-yellow)] !bg-[var(--sign-yellow)]">
                  <ShieldCheck size={16} strokeWidth={2.4} />
                </SignIcon>
                <div className="min-w-0">
                  <p className="text-[14.5px] font-extrabold uppercase leading-tight tracking-[0.01em] text-[var(--color-surface)]">
                    {t('বাংলাদেশ সড়ক পরিবহন কর্তৃপক্ষ (বিআরটিএ)', 'Bangladesh Road Transport Authority')}
                  </p>
                  <p className="mt-2 flex items-start gap-1.5 text-[12px] leading-snug text-[#b9b7b0]">
                    <MapPin size={13} strokeWidth={2.4} className="mt-0.5 shrink-0" aria-hidden="true" />
                    {t('বিআরটিএ ভবন, নতুন বিমানবন্দর সড়ক, বনানী, ঢাকা-১২১২', 'BRTA Bhaban, New Airport Road, Banani, Dhaka-1212')}
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-[12px] text-[#b9b7b0]">
                    <Mail size={13} strokeWidth={2.4} className="shrink-0" aria-hidden="true" />
                    <a
                      href="mailto:info@brta.gov.bd"
                      className="inline-flex min-h-[44px] items-center underline decoration-1 underline-offset-2 hover:text-[var(--sign-yellow)]"
                    >
                      info@brta.gov.bd
                    </a>
                  </p>
                </div>
              </div>

              <p className="mt-4 max-w-md text-[12px] leading-[1.65] text-[#b9b7b0]">
                {t(
                  'সড়ক নিরাপত্তা নিশ্চিতকরণ ও নাগরিকদের জন্য সহজ, স্বচ্ছ এবং ডিজিটাল পরিবহন সেবা প্রদানে অঙ্গীকারবদ্ধ।',
                  'Committed to road safety and transparent, accessible digital transport services for every citizen of Bangladesh.'
                )}
              </p>

              <div className="mt-5">
                <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[var(--sign-yellow)]">
                  {t('অফিসিয়াল চ্যানেল', 'Official channels')}
                </p>
                <div className="mt-2 flex items-center gap-2">
                  {[
                    { href: 'https://www.facebook.com/brta.gov.bd', Icon: Facebook, bn: 'বিআরটিএ ফেসবুক পেজ (নতুন ট্যাবে)', en: 'BRTA Facebook page (opens in a new tab)' },
                    { href: 'https://www.youtube.com/@brta', Icon: Youtube, bn: 'বিআরটিএ ইউটিউব চ্যানেল (নতুন ট্যাবে)', en: 'BRTA YouTube channel (opens in a new tab)' },
                  ].map((s) => (
                    <a
                      key={s.href}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={t(s.bn, s.en)}
                      className="flex h-11 w-11 items-center justify-center border-2 border-white/25 text-[var(--color-surface)] transition-colors hover:border-[var(--sign-yellow)] hover:bg-[var(--sign-yellow)] hover:text-[var(--ink)]"
                    >
                      <s.Icon size={17} strokeWidth={2.4} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* quick links */}
            <div className="md:col-span-3">
              <h4 className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[var(--sign-yellow)]">
                {t('দ্রুত লিংক', 'Quick links')}
              </h4>
              <div className="mt-2">
                {[
                  { bn: 'ড্রাইভিং লাইসেন্স নির্দেশিকা', en: 'Driving licence guide', action: () => onNavigate('driving-licence') },
                  { bn: 'ফি ক্যালকুলেটর ও ভাড়া', en: 'Fee calculator & fares', action: () => onNavigate('home', 'tools') },
                  { bn: 'সার্কেল অফিসসমূহ', en: 'Circle offices', action: () => onNavigate('home', 'directory') },
                  { bn: 'এই পৃষ্ঠা প্রিন্ট করুন', en: 'Print this page', action: () => window.print(), icon: Printer },
                ].map((l) => (
                  <button key={l.en} type="button" onClick={l.action} className={cellBtn}>
                    <span className="inline-flex items-center gap-2">
                      {l.icon ? <l.icon size={13} strokeWidth={2.4} aria-hidden="true" /> : null}
                      {t(l.bn, l.en)}
                    </span>
                    <ArrowRight size={13} strokeWidth={2.6} aria-hidden="true" className="shrink-0" />
                  </button>
                ))}
              </div>
            </div>

            {/* connected portals */}
            <div className="md:col-span-4">
              <h4 className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[var(--sign-yellow)]">
                {t('সংযুক্ত পোর্টাল', 'Connected portals')}
              </h4>
              <div className="mt-2">
                {[
                  { href: 'https://bsp.brta.gov.bd/', bn: 'বিআরটিএ সার্ভিস পোর্টাল (BSP)', en: 'BRTA Service Portal (BSP)' },
                  { href: 'https://bangladesh.gov.bd/', bn: 'জাতীয় তথ্য বাতায়ন', en: 'Bangladesh National Portal' },
                  { href: 'https://grs.gov.bd/', bn: 'কেন্দ্রীয় অভিযোগ প্রতিকার ব্যবস্থা', en: 'Central GRS portal' },
                ].map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className={cellBtn}>
                    <span>{t(l.bn, l.en)}</span>
                    <ExternalLink size={13} strokeWidth={2.6} aria-hidden="true" className="shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* legal line */}
          <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t-2 border-white/20 pt-4 text-[11.5px] text-[#b9b7b0] sm:flex-row sm:items-center">
            <p>
              © ২০২৬ {t('বাংলাদেশ সড়ক পরিবহন কর্তৃপক্ষ (বিআরটিএ)', 'Bangladesh Road Transport Authority (BRTA)')}
            </p>
            <p className="inline-flex items-center gap-1.5">
              {t('কারিগরি সহায়তা: এ২আই · WCAG 2.1 AA', 'Technical support: a2i · WCAG 2.1 AA')}
              <ArrowUpRight size={13} strokeWidth={2.4} aria-hidden="true" />
            </p>
          </div>
        </div>
      </div>

      {/* ============ NATIONAL PORTAL FRAMEWORK BAND ============ */}
      <NationalPortalFooter />
    </footer>
  );
};