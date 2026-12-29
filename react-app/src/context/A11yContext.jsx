import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';

const A11yContext = createContext();

const FONT_STEPS = [1, 1.125, 1.25]; // 16px → 18px → 20px root

export const A11yProvider = ({ children }) => {
  // Bangla is the default language per the design brief.
  const [lang, setLang] = useState('bn');
  const [contrast, setContrast] = useState(false);
  const [fontStep, setFontStep] = useState(0);
  const [readingGuide, setReadingGuide] = useState(false);
  const [guideY, setGuideY] = useState(0);

  // Restore persisted preferences (survive reload, stay on-device only)
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('brta-a11y') || '{}');
      if (saved.lang === 'bn' || saved.lang === 'en') setLang(saved.lang);
      if (typeof saved.contrast === 'boolean') setContrast(saved.contrast);
      if (Number.isInteger(saved.fontStep) && saved.fontStep >= 0 && saved.fontStep <= 2) {
        setFontStep(saved.fontStep);
      }
    } catch {
      /* private-mode or corrupt storage — ignore */
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('brta-a11y', JSON.stringify({ lang, contrast, fontStep }));
    } catch {
      /* ignore */
    }
  }, [lang, contrast, fontStep]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    document.documentElement.classList.toggle('high-contrast', contrast);
  }, [contrast]);

  useEffect(() => {
    document.documentElement.style.fontSize = `${FONT_STEPS[fontStep] * 100}%`;
  }, [fontStep]);

  // Reading guide — a single horizontal ruler that follows pointer / touch Y
  useEffect(() => {
    if (!readingGuide) return undefined;
    const onMove = (e) => {
      const y = typeof e.clientY === 'number' ? e.clientY : e.touches?.[0]?.clientY;
      if (typeof y === 'number') setGuideY(y);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('touchmove', onMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('touchmove', onMove);
    };
  }, [readingGuide]);

  const value = useMemo(
    () => ({
      lang,
      setLang,
      toggleLang: () => setLang((p) => (p === 'bn' ? 'en' : 'bn')),
      contrast,
      toggleContrast: () => setContrast((p) => !p),
      fontStep,
      fontSize: FONT_STEPS[fontStep],
      canIncreaseFont: fontStep < FONT_STEPS.length - 1,
      canDecreaseFont: fontStep > 0,
      increaseFont: () => setFontStep((s) => Math.min(FONT_STEPS.length - 1, s + 1)),
      decreaseFont: () => setFontStep((s) => Math.max(0, s - 1)),
      resetFont: () => setFontStep(0),
      readingGuide,
      toggleReadingGuide: () => setReadingGuide((p) => !p),
      guideY,
    }),
    [lang, contrast, fontStep, readingGuide, guideY]
  );

  return (
    <A11yContext.Provider value={value}>
      {children}
      {readingGuide && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 z-[95] print:hidden"
          style={{ top: `${guideY}px` }}
        >
          <div className="h-[2px] w-full bg-[var(--accent-500)] shadow-[0_0_0_1px_rgba(0,0,0,0.15)]" />
        </div>
      )}
    </A11yContext.Provider>
  );
};

export const useA11y = () => useContext(A11yContext);
