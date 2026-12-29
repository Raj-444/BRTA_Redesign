import React, { useState, useEffect, useRef } from 'react';
import { X, AlertCircle, CheckCircle2, Send } from 'lucide-react';
import { useA11y } from '../context/A11yContext';

const EMPTY = { category: 'overfare', circle: 'dhk-1', phone: '', details: '' };

export const GRSModal = ({ isOpen, onClose }) => {
  const { lang } = useA11y();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [attempted, setAttempted] = useState(false);
  const dialogRef = useRef(null);
  const firstFieldRef = useRef(null);

  // Esc to close + focus trap start
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab' && dialogRef.current) {
        const nodes = dialogRef.current.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const list = Array.from(nodes).filter((el) => !el.disabled);
        if (list.length === 0) return;
        const first = list[0];
        const last = list[list.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    const t = setTimeout(() => firstFieldRef.current?.focus(), 40);
    return () => {
      document.removeEventListener('keydown', onKey);
      clearTimeout(t);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const validate = () => {
    const next = {};
    const phone = form.phone.replace(/[\s-]/g, '');
    if (!/^01[3-9]\d{8}$/.test(phone)) {
      next.phone = lang === 'bn'
        ? 'মোবাইল নম্বরটি ০১৭… দিয়ে শুরু হয়ে ১১ ডিজিটের হতে হবে। উদাহরণ: ০১৭১২৩৪৫৬৭৮'
        : 'Enter an 11-digit mobile number starting 017… Example: 01712345678';
    }
    if (form.details.trim().length < 10) {
      next.details = lang === 'bn'
        ? 'অভিযোগের বিবরণ কমপক্ষে ১০ অক্ষরের হতে হবে। তারিখ ও স্থান লিখুন।'
        : 'Describe the complaint in at least 10 characters. Include date and place.';
    }
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    setAttempted(true);
    if (Object.keys(next).length > 0) {
      const firstKey = Object.keys(next)[0];
      document.getElementById(`grs-${firstKey}`)?.focus();
      return;
    }
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setForm(EMPTY);
    setErrors({});
    setAttempted(false);
    onClose();
  };

  const fieldCls = (hasError) =>
    `w-full rounded-[8px] border bg-[var(--color-bg)] px-3 py-2.5 text-sm text-[var(--color-text)] focus:outline-none ${
      hasError ? 'border-[var(--red-500)]' : 'border-[var(--color-border-strong)] focus:border-[var(--primary-500)]'
    }`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="grs-modal-title"
      aria-describedby="grs-modal-desc"
      className="fixed inset-0 z-[120] flex items-end justify-center bg-black/50 p-0 backdrop-blur-sm sm:items-center sm:p-4 print:hidden"
      onClick={(e) => {
        if (e.target === e.currentTarget) resetAndClose();
      }}
    >
      <div
        ref={dialogRef}
        className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-[20px] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-elevated sm:rounded-[20px] sm:p-6"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--color-border)] pb-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-[var(--red-50)] text-[var(--red-500)]">
              <AlertCircle size={20} strokeWidth={1.75} aria-hidden="true" />
            </div>
            <div>
              <h2 id="grs-modal-title" className="text-lg font-bold text-[var(--color-text)]">
                {lang === 'bn' ? 'অভিযোগ দাখিল (GRS)' : 'Submit Grievance (GRS)'}
              </h2>
              <p id="grs-modal-desc" className="text-xs text-[var(--color-text-secondary)]">
                {lang === 'bn'
                  ? 'অতিরিক্ত ভাড়া, দালাল বা সেবা বিলম্বের অভিযোগ জানান'
                  : 'Report overcharging, middlemen, or service delays directly'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label={lang === 'bn' ? 'ফর্ম বন্ধ করুন' : 'Close form'}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[8px] text-[var(--color-text-secondary)] hover:bg-[var(--color-bg)] hover:text-[var(--color-text)]"
          >
            <X size={20} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        {submitted ? (
          <div className="py-8 text-center" role="status" aria-live="polite">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-primary-bg)] text-[var(--color-primary)]">
              <CheckCircle2 size={24} strokeWidth={1.75} aria-hidden="true" />
            </div>
            <h3 className="text-lg font-bold text-[var(--color-text)]">
              {lang === 'bn' ? 'অভিযোগ সফলভাবে গৃহীত হয়েছে' : 'Grievance Submitted Successfully'}
            </h3>
            <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
              {lang === 'bn'
                ? 'ট্র্যাকিং নম্বর: GRS-2026-9041 — ৩ কর্মদিবসের মধ্যে এসএমএস আপডেট পাবেন।'
                : 'Tracking ID: GRS-2026-9041 — You will receive an SMS update within 3 working days.'}
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="hc-invert mt-6 min-h-[44px] rounded-[8px] bg-[var(--color-primary)] px-6 py-2.5 text-sm font-bold text-white hover:bg-[var(--color-primary-hover)]"
            >
              {lang === 'bn' ? 'বন্ধ করুন' : 'Close'}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-4">
            <div>
              <label htmlFor="grs-category" className="mb-1 block text-xs font-bold text-[var(--color-text)]">
                {lang === 'bn' ? 'অভিযোগের ধরন' : 'Complaint Category'}
              </label>
              <select
                id="grs-category"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className={fieldCls(false)}
              >
                <option value="overfare">{lang === 'bn' ? 'বাস / সিএনজি অতিরিক্ত ভাড়া আদায়' : 'Bus / CNG Overcharging'}</option>
                <option value="dl_delay">{lang === 'bn' ? 'ড্রাইভিং লাইসেন্স বা স্মার্ট কার্ড বিলম্ব' : 'Driving Licence / Smart Card Delay'}</option>
                <option value="fitness">{lang === 'bn' ? 'ফিটনেস / রেজিস্ট্রেশন সেবা হয়রানি' : 'Fitness / Registration Service Issue'}</option>
                <option value="other">{lang === 'bn' ? 'অন্যান্য অভিযোগ' : 'Other Complaint'}</option>
              </select>
            </div>

            <div>
              <label htmlFor="grs-phone" className="mb-1 block text-xs font-bold text-[var(--color-text)]">
                {lang === 'bn' ? 'মোবাইল নম্বর' : 'Mobile Number'}
                <span className="ml-1 font-normal text-[var(--color-text-muted)]">
                  {lang === 'bn' ? '(১১ ডিজিট)' : '(11 digits)'}
                </span>
              </label>
              <input
                id="grs-phone"
                ref={firstFieldRef}
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                aria-required="true"
                aria-invalid={attempted && !!errors.phone}
                aria-describedby={attempted && errors.phone ? 'grs-phone-error' : undefined}
                placeholder={lang === 'bn' ? '০১৭১২৩৪৫৬৭৮' : '01712345678'}
                value={form.phone}
                onChange={(e) => {
                  setForm({ ...form, phone: e.target.value });
                  if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                }}
                className={fieldCls(attempted && !!errors.phone)}
              />
              {attempted && errors.phone && (
                <p id="grs-phone-error" role="alert" className="mt-1.5 flex items-start gap-1.5 text-xs font-semibold text-[var(--red-500)]">
                  <AlertCircle size={14} strokeWidth={2} className="mt-0.5 shrink-0" aria-hidden="true" />
                  {errors.phone}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="grs-details" className="mb-1 block text-xs font-bold text-[var(--color-text)]">
                {lang === 'bn' ? 'বিস্তারিত বিবরণ (গাড়ির নম্বর / সার্কেল উল্লেখ করুন)' : 'Details (Include vehicle number / circle)'}
              </label>
              <textarea
                id="grs-details"
                rows={3}
                aria-required="true"
                aria-invalid={attempted && !!errors.details}
                aria-describedby={attempted && errors.details ? 'grs-details-error' : undefined}
                value={form.details}
                onChange={(e) => {
                  setForm({ ...form, details: e.target.value });
                  if (errors.details) setErrors((p) => ({ ...p, details: undefined }));
                }}
                placeholder={lang === 'bn'
                  ? 'ঘটনার তারিখ, স্থান ও সংক্ষিপ্ত বিবরণ লিখুন…'
                  : 'Enter date, location, and brief summary…'}
                className={fieldCls(attempted && !!errors.details)}
              />
              {attempted && errors.details && (
                <p id="grs-details-error" role="alert" className="mt-1.5 flex items-start gap-1.5 text-xs font-semibold text-[var(--red-500)]">
                  <AlertCircle size={14} strokeWidth={2} className="mt-0.5 shrink-0" aria-hidden="true" />
                  {errors.details}
                </p>
              )}
            </div>

            <p className="text-[11px] text-[var(--color-text-muted)]">
              {lang === 'bn'
                ? 'আপনার নম্বর শুধু অভিযোগের আপডেট পাঠানোর জন্য ব্যবহৃত হবে।'
                : 'Your number is used only to send complaint status updates.'}
            </p>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={resetAndClose}
                className="min-h-[44px] rounded-[8px] border border-[var(--color-border-strong)] px-4 py-2 text-sm font-semibold text-[var(--color-text-secondary)] hover:bg-[var(--color-bg)]"
              >
                {lang === 'bn' ? 'বাতিল' : 'Cancel'}
              </button>
              <button
                type="submit"
                className="hc-invert inline-flex min-h-[44px] items-center gap-2 rounded-[8px] bg-[var(--color-primary)] px-5 py-2 text-sm font-bold text-white hover:bg-[var(--color-primary-hover)]"
              >
                <Send size={16} strokeWidth={1.75} aria-hidden="true" />
                {lang === 'bn' ? 'অভিযোগ জমা দিন' : 'Submit Report'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
