import React, { useState } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ScrollToTop } from './components/ScrollToTop.tsx';
import { Navbar } from './components/Navbar.tsx';
import { Footer } from './components/Footer.tsx';
import { Modals } from './components/Modals.tsx';
import { HomePage } from './pages/HomePage.tsx';
import { AboutPage } from './pages/AboutPage.tsx';
import { ServicesPage } from './pages/ServicesPage.tsx';
import { ProcessPage } from './pages/ProcessPage.tsx';
import { ClientsPage } from './pages/ClientsPage.tsx';
import { ContactPage } from './pages/ContactPage.tsx';
import { MessageCircle } from 'lucide-react';

export default function App() {
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    type: 'privacy' | 'terms' | null;
  }>({
    isOpen: false,
    type: null,
  });

  const openPrivacy = () => setModalState({ isOpen: true, type: 'privacy' });
  const openTerms = () => setModalState({ isOpen: true, type: 'terms' });
  const closeModal = () => setModalState({ isOpen: false, type: null });

  return (
    <HashRouter>
      <ScrollToTop />
      <div className="min-h-screen bg-white text-[#334155] flex flex-col font-sans selection:bg-[#b4dffc] selection:text-[#0a1c2f] overflow-x-hidden w-full max-w-full">
        {/* Skip to Main Content Link for Accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-50 px-4 py-2 bg-[#0a1c2f] text-white rounded-md text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#b4dffc]"
        >
          Skip to main content
        </a>

        {/* Global Navigation Header */}
        <Navbar onOpenPrivacy={openPrivacy} onOpenTerms={openTerms} />

        {/* Dedicated Page Routes */}
        <main id="main-content" className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/process" element={<ProcessPage />} />
            <Route path="/clients" element={<ClientsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        {/* Global Footer */}
        <Footer onOpenPrivacy={openPrivacy} onOpenTerms={openTerms} />

        {/* Legal Modals */}
        <Modals
          isOpen={modalState.isOpen}
          type={modalState.type}
          onClose={closeModal}
        />

        {/* Floating WhatsApp Fast-Connect for Mobile/Desktop */}
        <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 flex items-center gap-2">
          <a
            href="https://wa.me/919421890104"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2.5 min-h-[44px] px-3.5 py-2.5 bg-[#0a1c2f] hover:bg-[#0f2843] text-white rounded-full shadow-xl border border-slate-700/60 transition-all hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b4dffc]"
            aria-label="Direct WhatsApp Support with ThinkLine Creatives (+91 94218 90104)"
          >
            <div className="w-6 h-6 rounded-full bg-[#b4dffc] flex items-center justify-center text-[#0a1c2f] shrink-0">
              <MessageCircle className="w-3.5 h-3.5" />
            </div>
            <span className="hidden sm:inline text-xs font-semibold pr-1">
              Chat on WhatsApp
            </span>
          </a>
        </div>
      </div>
    </HashRouter>
  );
}
