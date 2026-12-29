import React, { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { A11yProvider } from './context/A11yContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { GRSModal } from './components/GRSModal';
import { MobileBottomBar } from './components/MobileBottomBar';
import { HomePage } from './pages/HomePage';
import { DrivingLicencePage } from './pages/DrivingLicencePage';

function AppShell() {
  const [currentPage, setCurrentPage] = useState('home');
  const [grsOpen, setGrsOpen] = useState(false);

  const handleNavigate = (page, sectionId = null) => {
    setCurrentPage(page);
    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          // Move focus for keyboard / screen-reader users after in-page jump
          el.setAttribute('tabindex', '-1');
          el.focus({ preventScroll: true });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-bg)] text-[var(--color-text)] pb-[64px] lg:pb-0 transition-colors">
      <Header currentPage={currentPage} onNavigate={handleNavigate} />

      <main id="main-content" className="flex-1">
        {currentPage === 'home' ? (
          <HomePage
            onNavigate={handleNavigate}
            onOpenGRS={() => setGrsOpen(true)}
          />
        ) : (
          <DrivingLicencePage
            onBack={() => handleNavigate('home')}
            onOpenFeeCalc={() => handleNavigate('home', 'tools')}
          />
        )}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenGRS={() => setGrsOpen(true)}
      />

      {/* Mobile-only bottom navigation (the desktop dock was removed — it
          covered hero copy and duplicated the header nav) */}
      <MobileBottomBar currentPage={currentPage} onNavigate={handleNavigate} />

      <GRSModal isOpen={grsOpen} onClose={() => setGrsOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    // reducedMotion="user" → transform/layout animations are dropped when the OS
    // asks for reduced motion; opacity + colour state changes still communicate.
    <MotionConfig reducedMotion="user">
      <A11yProvider>
        <AppShell />
      </A11yProvider>
    </MotionConfig>
  );
}
