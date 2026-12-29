import React, { useEffect } from 'react';
import { X, ShieldCheck, FileText } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'privacy' | 'terms' | null;
}

export const Modals: React.FC<ModalProps> = ({ isOpen, onClose, type }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !type) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs transition-opacity"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="relative w-full max-w-2xl max-h-[85vh] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/50">
          <div className="flex items-center gap-2.5">
            {type === 'privacy' ? (
              <div className="w-8 h-8 rounded-lg bg-[#b4dffc]/40 flex items-center justify-center text-[#0a1c2f]">
                <ShieldCheck className="w-4 h-4" />
              </div>
            ) : (
              <div className="w-8 h-8 rounded-lg bg-[#b4dffc]/40 flex items-center justify-center text-[#0a1c2f]">
                <FileText className="w-4 h-4" />
              </div>
            )}
            <div>
              <h3 id="modal-title" className="text-base font-bold text-[#0a1c2f]">
                {type === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
              </h3>
              <p className="text-[11px] text-slate-500">ThinkLine Creatives · Last updated 2026</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-[#0a1c2f] hover:bg-slate-100 rounded-lg transition-colors focus:outline-none"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content Body */}
        <div className="p-6 overflow-y-auto space-y-4 text-xs sm:text-sm text-[#334155] leading-relaxed">
          {type === 'privacy' ? (
            <>
              <p className="font-semibold text-[#0a1c2f]">
                1. Overview & Commitment to Data Privacy
              </p>
              <p>
                ThinkLine Creatives (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;), operating under
                https://www.thinkline.online, is committed to safeguarding the privacy and confidentiality of our prospective and active clients. This Privacy Policy outlines our standards regarding data collection, usage, and protection.
              </p>

              <p className="font-semibold text-[#0a1c2f] pt-2">
                2. Information We Collect
              </p>
              <p>
                When you initiate a consultation, request an audit, or communicate with us via our website, telephone (+91 94218 90104), or WhatsApp, we may collect:
              </p>
              <ul className="list-disc list-inside space-y-1 pl-2 text-slate-600">
                <li>Contact Information: Full name, business email, telephone/WhatsApp number.</li>
                <li>Commercial Profile: Brand name, current website URL, industry sector, and campaign goals.</li>
                <li>Technical Diagnostics: Technical inputs voluntarily provided for SEO or website audits.</li>
              </ul>

              <p className="font-semibold text-[#0a1c2f] pt-2">
                3. Purpose of Processing
              </p>
              <p>
                We process your information strictly to evaluate your commercial inquiry, prepare bespoke strategy proposals, coordinate ongoing client deliverables, and provide customer support. We do not sell, rent, or monetize your contact information to third-party data brokers.
              </p>

              <p className="font-semibold text-[#0a1c2f] pt-2">
                4. WhatsApp & Third-Party Communication
              </p>
              <p>
                When submitting our inquiry form, you are directed to WhatsApp to establish a fast, encrypted dialogue. Your messages are protected under WhatsApp end-to-end encryption protocols and their standard privacy terms.
              </p>

              <p className="font-semibold text-[#0a1c2f] pt-2">
                5. Data Security & Your Rights
              </p>
              <p>
                We implement industry-standard organizational and technological safeguards to prevent unauthorized access. You may request the deletion, update, or disclosure of your stored contact data at any time by emailing info@thinkline.online.
              </p>

              <p className="font-semibold text-[#0a1c2f] pt-2">
                6. Contact the Data Officer
              </p>
              <p>
                ThinkLine Creatives · Nakshatra Appartment, Near Vithal Mandir, Bhatwadi, Sawantwadi, Maharashtra 416510, India. Email: info@thinkline.online · Phone: +91 94218 90104.
              </p>
            </>
          ) : (
            <>
              <p className="font-semibold text-[#0a1c2f]">
                1. Acceptance of Terms
              </p>
              <p>
                By accessing https://www.thinkline.online or engaging ThinkLine Creatives for media, marketing, or technology services, you agree to comply with and be bound by these Terms of Service.
              </p>

              <p className="font-semibold text-[#0a1c2f] pt-2">
                2. Professional Scope of Work & Deliverables
              </p>
              <p>
                ThinkLine Creatives provides bespoke digital services including Search Engine Optimization, Local SEO & Google Business Profile Optimization, Website Design & Development, Brand Strategy & Creative Design, Social Media Marketing, and Performance Marketing. All client projects operate under an agreed Statement of Work (SOW) specifying deliverables, milestones, and timelines.
              </p>

              <p className="font-semibold text-[#0a1c2f] pt-2">
                3. Intellectual Property Rights
              </p>
              <p>
                Upon receipt of full contract payment, all custom design files, developed code repositories, visual identity assets, and marketing copy created exclusively for the client shall transfer to the client, unless otherwise specified in the project agreement.
              </p>

              <p className="font-semibold text-[#0a1c2f] pt-2">
                4. Performance & Third-Party Platforms
              </p>
              <p>
                While ThinkLine Creatives applies proven, industry-leading search algorithms and advertising frameworks, search engines (Google) and advertising networks (Meta, Google Ads) operate on independent algorithms. We do not guarantee arbitrary algorithmic changes by third-party search platforms, but we commit to continuous defense and optimization.
              </p>

              <p className="font-semibold text-[#0a1c2f] pt-2">
                5. Confidentiality & Non-Disclosure
              </p>
              <p>
                Both parties agree to protect proprietary commercial information, customer data, and technical trade secrets with the highest degree of care.
              </p>

              <p className="font-semibold text-[#0a1c2f] pt-2">
                6. Governing Law & Jurisdiction
              </p>
              <p>
                These terms shall be governed by and construed in accordance with the laws of India, with jurisdiction centered in Maharashtra, India.
              </p>
            </>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3.5 border-t border-slate-100 bg-slate-50/50 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-white bg-[#0a1c2f] hover:bg-[#0f2843] rounded-lg transition-colors"
          >
            I Understand
          </button>
        </div>
      </div>
    </div>
  );
};
