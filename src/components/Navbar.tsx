import React, { useState, useEffect } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { Phone, Menu, X, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  onOpenPrivacy?: () => void;
  onOpenTerms?: () => void;
}

export const Navbar: React.FC<NavbarProps> = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Process', path: '/process' },
    { name: 'Clients', path: '/clients' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full bg-white transition-shadow duration-200 ${
          scrolled ? 'shadow-sm border-b border-slate-100' : 'border-b border-slate-100/90'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 gap-6">
            {/* Zone 1: Brand Wordmark */}
            <Link
              to="/"
              className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a1c2f] rounded-lg"
              aria-label="ThinkLine Creatives Home"
            >
              <img
                src="./logo.png"
                alt="ThinkLine Creatives"
                className="h-10 w-auto object-contain"
              />
            </Link>

            {/* Zone 2: Navigation Links */}
            <nav
              className="hidden lg:flex items-center gap-8 text-sm font-medium text-slate-700"
              aria-label="Main Navigation"
            >
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={({ isActive }) =>
                    `transition-colors py-1 relative group whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'text-[#0a1c2f] font-semibold'
                        : 'text-slate-600 hover:text-[#0a1c2f]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {link.name}
                      <span
                        className={`absolute bottom-0 left-0 h-0.5 bg-[#0a1c2f] transition-all duration-200 ${
                          isActive ? 'w-full' : 'w-0 group-hover:w-full'
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            {/* Zone 3: Primary Action & Phone CTA */}
            <div className="hidden sm:flex items-center gap-3 shrink-0">
              <a
                href="tel:+919421890104"
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-[#0a1c2f] bg-[#b4dffc]/40 hover:bg-[#b4dffc]/70 rounded-lg transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a1c2f]"
                title="Call ThinkLine Creatives directly"
              >
                <Phone className="w-3.5 h-3.5 text-[#0a1c2f]" aria-hidden="true" />
                <span className="tabular-nums">+91 94218 90104</span>
              </a>

              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0a1c2f] hover:bg-[#0f2843] active:scale-[0.99] rounded-lg shadow-sm transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a1c2f]"
              >
                <span>Book Consultation</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#b4dffc]" aria-hidden="true" />
              </button>
            </div>

            {/* Mobile Hamburger Toggle */}
            <div className="flex sm:hidden items-center gap-2">
              <a
                href="tel:+919421890104"
                className="p-2 text-[#0a1c2f] bg-[#b4dffc]/40 rounded-lg"
                aria-label="Call +91 94218 90104"
              >
                <Phone className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-[#0a1c2f] hover:bg-slate-100 rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a1c2f]"
                aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/40 lg:hidden backdrop-blur-xs transition-opacity"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        >
          <div
            className="fixed inset-y-0 right-0 w-full max-w-xs bg-white shadow-xl flex flex-col p-6 z-50 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <div className="flex items-center justify-between pb-6 border-b border-slate-100">
              <Link to="/" onClick={() => setMobileMenuOpen(false)}>
                <img
                  src="./logo.png"
                  alt="ThinkLine Creatives"
                  className="h-9 w-auto object-contain"
                />
              </Link>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 text-slate-500 hover:text-[#0a1c2f] hover:bg-slate-100 rounded-lg transition-colors"
                aria-label="Close navigation"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-6 flex flex-col gap-3">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `text-base font-medium py-2.5 px-3 rounded-lg transition-colors border-b border-slate-50 ${
                      isActive
                        ? 'bg-[#b4dffc]/20 text-[#0a1c2f] font-semibold'
                        : 'text-slate-700 hover:text-[#0a1c2f] hover:bg-slate-50'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </div>

            <div className="mt-auto pt-6 border-t border-slate-100 flex flex-col gap-3">
              <a
                href="tel:+919421890104"
                className="flex items-center justify-center gap-2 w-full py-3 px-4 bg-[#b4dffc]/40 text-[#0a1c2f] font-semibold text-sm rounded-lg"
              >
                <Phone className="w-4 h-4 text-[#0a1c2f]" />
                <span className="tabular-nums">+91 94218 90104</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigate('/contact');
                }}
                className="flex items-center justify-center gap-2 w-full py-3 px-4 bg-[#0a1c2f] text-white font-semibold text-sm rounded-lg shadow-sm"
              >
                <span>Book a Consultation</span>
                <ArrowUpRight className="w-4 h-4 text-[#b4dffc]" />
              </button>

              <p className="text-center text-xs text-slate-400 mt-2">
                Sawantwadi, Maharashtra • Global Reach
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
