import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Globe, ArrowUp, MessageCircle, ExternalLink } from 'lucide-react';

interface FooterProps {
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenPrivacy, onOpenTerms }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0a1c2f] text-white pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Col 1: Brand & Bio (4 cols) */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-block mb-4" aria-label="ThinkLine Creatives Home">
              <img
                src="./logo.png"
                alt="ThinkLine Creatives"
                className="h-10 w-auto object-contain brightness-0 invert"
              />
            </Link>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-sm mb-6">
              ThinkLine Creatives delivers strategic media, performance marketing, and modern
              technology architectures designed to build enduring commercial authority for
              ambitious enterprises.
            </p>

            <div className="flex items-center gap-3">
              <a
                href="https://wa.me/919421890104"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#b4dffc] hover:text-[#0a1c2f] flex items-center justify-center transition-colors text-white"
                aria-label="WhatsApp ThinkLine Creatives"
              >
                <MessageCircle className="w-4 h-4" />
              </a>

              <a
                href="tel:+919421890104"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#b4dffc] hover:text-[#0a1c2f] flex items-center justify-center transition-colors text-white"
                aria-label="Call +91 94218 90104"
              >
                <Phone className="w-4 h-4" />
              </a>

              <a
                href="mailto:info@thinkline.online"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#b4dffc] hover:text-[#0a1c2f] flex items-center justify-center transition-colors text-white"
                aria-label="Email info@thinkline.online"
              >
                <Mail className="w-4 h-4" />
              </a>

              <a
                href="https://www.thinkline.online"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#b4dffc] hover:text-[#0a1c2f] flex items-center justify-center transition-colors text-white"
                aria-label="Visit thinkline.online"
              >
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Services Navigation (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#b4dffc] mb-4">
              Core Capabilities
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-300">
              <li>
                <Link to="/services" className="hover:text-white hover:underline transition-colors">
                  Search Engine Optimization (SEO)
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white hover:underline transition-colors">
                  Local SEO & Google Business Profile
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white hover:underline transition-colors">
                  Website Design & Development
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white hover:underline transition-colors">
                  Brand Strategy & Creative Design
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white hover:underline transition-colors">
                  Social Media Marketing
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white hover:underline transition-colors">
                  Performance Marketing & Ads
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Quick Links & Navigation (2 cols) */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#b4dffc] mb-4">
              Pages
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-300">
              <li>
                <Link to="/" className="hover:text-white hover:underline transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white hover:underline transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white hover:underline transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/process" className="hover:text-white hover:underline transition-colors">
                  Execution Process
                </Link>
              </li>
              <li>
                <Link to="/clients" className="hover:text-white hover:underline transition-colors">
                  Client Results
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white hover:underline transition-colors">
                  Contact & Brief
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Studio Headquarters (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#b4dffc] mb-4">
              Studio Headquarters
            </h4>

            <div className="space-y-3 text-xs text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#b4dffc] shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  Nakshatra Appartment, Near Vithal Mandir, Bhatwadi, Sawantwadi, Maharashtra 416510, India
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#b4dffc] shrink-0" />
                <a href="tel:+919421890104" className="hover:text-white font-mono">
                  +91 94218 90104
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#b4dffc] shrink-0" />
                <a href="mailto:info@thinkline.online" className="hover:text-white font-mono">
                  info@thinkline.online
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Globe className="w-4 h-4 text-[#b4dffc] shrink-0" />
                <a
                  href="https://www.thinkline.online"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white inline-flex items-center gap-1 font-mono"
                >
                  <span>https://www.thinkline.online</span>
                  <ExternalLink className="w-3 h-3 text-[#b4dffc]" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Legal Modals */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p className="text-center sm:text-left">
            © 2026 ThinkLine Creatives. Media • Marketing • Technology. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="hover:text-white transition-colors underline-offset-4 hover:underline"
            >
              Privacy Policy
            </button>
            <span className="text-slate-600">·</span>
            <button
              type="button"
              onClick={onOpenTerms}
              className="hover:text-white transition-colors underline-offset-4 hover:underline"
            >
              Terms & Conditions
            </button>
            <span className="text-slate-600">·</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 p-1 hover:text-white transition-colors"
              aria-label="Scroll to top"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3 h-3 text-[#b4dffc]" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
