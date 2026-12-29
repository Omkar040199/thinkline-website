import React, { useState, useEffect } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Send,
  MessageCircle,
  Copy,
  Check,
  Globe,
  Clock,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { ContactFormData } from '../types.ts';
import { servicesData } from './Services.tsx';

interface ContactProps {
  selectedServicePreset?: string;
}

export const Contact: React.FC<ContactProps> = ({ selectedServicePreset }) => {
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: '',
    businessName: '',
    phone: '',
    email: '',
    service: servicesData[0].title,
    message: '',
  });

  const [copiedAddress, setCopiedAddress] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (selectedServicePreset) {
      setFormData((prev) => ({ ...prev, service: selectedServicePreset }));
    }
  }, [selectedServicePreset]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!formData.fullName.trim()) {
      setErrorMessage('Please enter your full name.');
      return;
    }
    if (!formData.phone.trim()) {
      setErrorMessage('Please enter your phone number so we can reach you.');
      return;
    }

    // Build structured WhatsApp message
    const lines = [
      `*New Commercial Inquiry — ThinkLine Creatives*`,
      `━━━━━━━━━━━━━━━━━━━━━`,
      `• *Client Name:* ${formData.fullName.trim()}`,
      `• *Business/Brand:* ${formData.businessName.trim() || 'N/A'}`,
      `• *Service Required:* ${formData.service}`,
      `• *Phone:* ${formData.phone.trim()}`,
      `• *Email:* ${formData.email.trim() || 'N/A'}`,
      `• *Project Overview:*`,
      `${formData.message.trim() || 'Looking to schedule a strategic digital growth consultation.'}`,
      `━━━━━━━━━━━━━━━━━━━━━`,
      `_Sent via ThinkLine Creatives Official Website (thinkline.online)_`,
    ];

    const messageText = lines.join('\n');
    const whatsappUrl = `https://wa.me/919421890104?text=${encodeURIComponent(messageText)}`;

    // Open WhatsApp URL
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setIsSubmitted(true);
  };

  const copyToClipboard = (text: string, type: 'address' | 'phone') => {
    navigator.clipboard.writeText(text);
    if (type === 'address') {
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  const fullAddress =
    'Nakshatra Appartment, Near Vithal Mandir, Bhatwadi, Sawantwadi, Maharashtra 416510, India';

  return (
    <section id="contact" className="bg-white py-20 lg:py-28 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#0a1c2f] uppercase mb-3">
            <span className="w-6 h-[2px] bg-[#0a1c2f]" aria-hidden="true" />
            <span>Initiate Collaboration</span>
            <span className="text-slate-300" aria-hidden="true">/</span>
            <span className="text-slate-500 font-normal">Contact & Inquiry</span>
          </div>

          <h2
            className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0a1c2f] mb-4"
            style={{ textWrap: 'balance' }}
          >
            Schedule a Direct Consultation With Our Senior Strategy Team
          </h2>

          <p className="text-base sm:text-lg text-[#334155] leading-relaxed">
            Whether you are looking to scale local footfall, redesign your digital flagship, or dominate
            organic search corridors, we are ready to discuss your goals.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Agency Contact Info & Office Card */}
          <div className="lg:col-span-5 space-y-6">
            {/* Quick Action Box */}
            <div className="p-6 rounded-2xl bg-[#0a1c2f] text-white">
              <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                <MessageCircle className="w-5 h-5 text-[#b4dffc]" />
                Direct WhatsApp Channel
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed mb-6">
                Prefer an immediate response? Our account partners respond via WhatsApp within business hours.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <a
                  href="https://wa.me/919421890104"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#0a1c2f] bg-[#b4dffc] hover:bg-[#cbeaff] rounded-lg transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Message on WhatsApp</span>
                </a>
                <a
                  href="tel:+919421890104"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-white/10 hover:bg-white/20 rounded-lg transition-colors border border-white/20"
                >
                  <Phone className="w-3.5 h-3.5 text-[#b4dffc]" />
                  <span className="tabular-nums">+91 94218 90104</span>
                </a>
              </div>
            </div>

            {/* Structured Contact Details Card */}
            <div className="p-6 rounded-2xl border border-slate-200 bg-white shadow-xs">
              <h4 className="text-sm font-bold text-[#0a1c2f] uppercase tracking-wider mb-5">
                Headquarters & Communications
              </h4>

              <div className="space-y-5 text-xs text-[#334155]">
                {/* Address */}
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-[#0a1c2f] shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-[#0a1c2f]">Physical Studio</p>
                    <p className="text-slate-600 leading-relaxed mt-0.5">{fullAddress}</p>
                    <div className="flex items-center gap-3 mt-2">
                      <button
                        type="button"
                        onClick={() => copyToClipboard(fullAddress, 'address')}
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-[#0a1c2f] hover:underline"
                      >
                        {copiedAddress ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-600" />
                            <span className="text-emerald-700">Copied to clipboard</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copy Address</span>
                          </>
                        )}
                      </button>
                      <span className="text-slate-300">·</span>
                      <a
                        href="https://maps.google.com/?q=Sawantwadi+Maharashtra+416510"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-[#0a1c2f] hover:underline"
                      >
                        <span>View on Maps</span>
                        <ArrowRight className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Telephone */}
                <div className="flex items-start gap-3 pt-4 border-t border-slate-100">
                  <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-[#0a1c2f] shrink-0 mt-0.5">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-[#0a1c2f]">Telephone / WhatsApp</p>
                    <p className="text-slate-600 font-mono mt-0.5">+91 94218 90104</p>
                    <div className="flex items-center gap-3 mt-2">
                      <a
                        href="tel:+919421890104"
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-[#0a1c2f] hover:underline"
                      >
                        <span>Call Directly</span>
                      </a>
                      <span className="text-slate-300">·</span>
                      <button
                        type="button"
                        onClick={() => copyToClipboard('+919421890104', 'phone')}
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-[#0a1c2f] hover:underline"
                      >
                        {copiedPhone ? (
                          <span className="text-emerald-700">Copied</span>
                        ) : (
                          <span>Copy Number</span>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3 pt-4 border-t border-slate-100">
                  <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-[#0a1c2f] shrink-0 mt-0.5">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-[#0a1c2f]">Official Inquiries</p>
                    <a
                      href="mailto:info@thinkline.online"
                      className="text-slate-600 hover:text-[#0a1c2f] font-mono mt-0.5 block hover:underline"
                    >
                      info@thinkline.online
                    </a>
                  </div>
                </div>

                {/* Hours & Availability */}
                <div className="flex items-start gap-3 pt-4 border-t border-slate-100">
                  <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-[#0a1c2f] shrink-0 mt-0.5">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-[#0a1c2f]">Operational Hours</p>
                    <p className="text-slate-600 mt-0.5">
                      Monday – Saturday: 09:30 AM to 07:30 PM IST
                    </p>
                    <p className="text-[11px] text-slate-400 mt-0.5">Sunday: Emergency on-call support</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: WhatsApp Connected Lead Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-10 rounded-2xl border border-slate-200 bg-white shadow-xs">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-[#0a1c2f]">
                  Consultation Brief Form
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Fill in your project context below. Submitting opens a direct, pre-formatted conversation on WhatsApp.
                </p>
              </div>

              {isSubmitted && (
                <div className="mb-6 p-4 rounded-xl bg-[#b4dffc]/30 border border-[#b4dffc] text-xs text-[#0a1c2f] flex items-start gap-3">
                  <Sparkles className="w-4 h-4 text-[#0a1c2f] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold">WhatsApp thread launched!</p>
                    <p className="text-slate-700 mt-0.5">
                      If your browser did not automatically open WhatsApp, please click the button below or email us directly at info@thinkline.online.
                    </p>
                  </div>
                </div>
              )}

              {errorMessage && (
                <div className="mb-6 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
                  {errorMessage}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-xs font-semibold text-[#0a1c2f] mb-1.5"
                    >
                      Your Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="fullName"
                      required
                      placeholder="e.g. Rahul Patil"
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData({ ...formData, fullName: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 text-xs text-[#0a1c2f] bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a1c2f] focus:border-transparent transition-all placeholder:text-slate-400"
                    />
                  </div>

                  {/* Business Name */}
                  <div>
                    <label
                      htmlFor="businessName"
                      className="block text-xs font-semibold text-[#0a1c2f] mb-1.5"
                    >
                      Business / Brand Name
                    </label>
                    <input
                      type="text"
                      id="businessName"
                      placeholder="e.g. Heritage Resorts Ltd."
                      value={formData.businessName}
                      onChange={(e) =>
                        setFormData({ ...formData, businessName: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 text-xs text-[#0a1c2f] bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a1c2f] focus:border-transparent transition-all placeholder:text-slate-400"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Phone */}
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-semibold text-[#0a1c2f] mb-1.5"
                    >
                      Phone / WhatsApp Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      required
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 text-xs text-[#0a1c2f] bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a1c2f] focus:border-transparent transition-all placeholder:text-slate-400"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-semibold text-[#0a1c2f] mb-1.5"
                    >
                      Official Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      placeholder="name@company.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 text-xs text-[#0a1c2f] bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a1c2f] focus:border-transparent transition-all placeholder:text-slate-400"
                    />
                  </div>
                </div>

                {/* Service Selection */}
                <div>
                  <label
                    htmlFor="service"
                    className="block text-xs font-semibold text-[#0a1c2f] mb-1.5"
                  >
                    Primary Service of Interest
                  </label>
                  <select
                    id="service"
                    value={formData.service}
                    onChange={(e) =>
                      setFormData({ ...formData, service: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 text-xs text-[#0a1c2f] bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a1c2f] focus:border-transparent transition-all"
                  >
                    {servicesData.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                    <option value="Complete Full-Stack Growth Package (SEO + Web + Ads)">
                      Complete Full-Stack Growth Package (SEO + Web + Ads)
                    </option>
                  </select>
                </div>

                {/* Project Overview */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-semibold text-[#0a1c2f] mb-1.5"
                  >
                    Project Context & Objectives
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    placeholder="Tell us about your brand, current challenges, timeline, or target commercial milestones..."
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 text-xs text-[#0a1c2f] bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a1c2f] focus:border-transparent transition-all placeholder:text-slate-400"
                  />
                </div>

                {/* Submit to WhatsApp */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs sm:text-sm font-semibold text-white bg-[#0a1c2f] hover:bg-[#0f2843] active:scale-[0.99] rounded-lg shadow-sm transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a1c2f]"
                  >
                    <Send className="w-4 h-4 text-[#b4dffc]" />
                    <span>Submit via WhatsApp (+91 94218 90104)</span>
                  </button>
                  <p className="text-[11px] text-slate-400 text-center mt-2.5">
                    Your details are handled with strict enterprise confidentiality. Never shared or spammed.
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
