import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Phone,
  Mail,
  MapPin,
  Send,
  MessageCircle,
  Copy,
  Check,
  Clock,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { ContactFormData } from '../types.ts';
import { servicesData } from '../data/services.ts';

export const ContactPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const serviceParam = searchParams.get('service');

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
    if (serviceParam) {
      const match = servicesData.find(
        (s) => s.title.toLowerCase() === serviceParam.toLowerCase()
      );
      if (match) {
        setFormData((prev) => ({ ...prev, service: match.title }));
      } else {
        setFormData((prev) => ({ ...prev, service: serviceParam }));
      }
    }
  }, [serviceParam]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!formData.fullName.trim()) {
      setErrorMessage('Please enter your full name.');
      return;
    }
    if (!formData.phone.trim()) {
      setErrorMessage('Please enter your phone/WhatsApp number.');
      return;
    }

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
    <div className="bg-white">
      {/* 1. Page Header */}
      <section className="bg-white pt-12 pb-16 lg:pt-20 lg:pb-24 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#0a1c2f] uppercase mb-4">
              <span className="w-6 h-[2px] bg-[#0a1c2f]" aria-hidden="true" />
              <span>Contact ThinkLine Creatives</span>
              <span className="text-slate-300" aria-hidden="true">/</span>
              <span className="text-slate-500 font-normal">Initiate Dialogue</span>
            </div>

            <h1
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0a1c2f] mb-6"
              style={{ textWrap: 'balance' }}
            >
              Let&apos;s Build Your Brand&apos;s Next Chapter of Growth
            </h1>

            <p className="text-base sm:text-lg text-[#334155] leading-relaxed">
              Connect directly with our strategy team in Sawantwadi. Whether via a structured
              brief or immediate WhatsApp chat, we are ready to assist.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Contact Content Grid */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Direct Agency Contact Info & Office Card */}
            <div className="lg:col-span-5 space-y-6">
              {/* WhatsApp Callout Box */}
              <div className="p-6 sm:p-8 rounded-3xl bg-[#0a1c2f] text-white">
                <h2 className="text-xl font-bold text-white mb-2 flex items-center gap-2.5">
                  <MessageCircle className="w-5 h-5 text-[#b4dffc]" />
                  Direct WhatsApp Channel
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                  For immediate coordination, voice notes, or quick project briefs, message our
                  senior team directly on WhatsApp.
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <a
                    href="https://wa.me/919421890104"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] text-xs font-semibold text-[#0a1c2f] bg-[#b4dffc] hover:bg-[#cbeaff] rounded-xl transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Message on WhatsApp</span>
                  </a>
                  <a
                    href="tel:+919421890104"
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] text-xs font-semibold text-white bg-white/10 hover:bg-white/20 rounded-xl transition-colors border border-white/20"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#b4dffc]" />
                    <span className="tabular-nums">+91 94218 90104</span>
                  </a>
                </div>
              </div>

              {/* Structured Details Card */}
              <div className="p-6 sm:p-8 rounded-3xl border border-slate-200 bg-white shadow-xs">
                <h3 className="text-xs font-bold text-[#0a1c2f] uppercase tracking-wider mb-6">
                  Headquarters & Communications
                </h3>

                <div className="space-y-6 text-xs sm:text-sm text-[#334155]">
                  {/* Address */}
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-[#0a1c2f] shrink-0 mt-0.5">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-[#0a1c2f]">Physical Studio</p>
                      <p className="text-slate-600 leading-relaxed mt-0.5">{fullAddress}</p>
                      <div className="flex items-center gap-3 mt-2 text-xs">
                        <button
                          type="button"
                          onClick={() => copyToClipboard(fullAddress, 'address')}
                          className="inline-flex items-center gap-1 font-medium text-[#0a1c2f] hover:underline min-h-[36px] py-1"
                        >
                          {copiedAddress ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-600" />
                              <span className="text-emerald-700">Copied address</span>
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
                          className="inline-flex items-center gap-1 font-medium text-[#0a1c2f] hover:underline min-h-[36px] py-1"
                        >
                          <span>Open in Maps</span>
                          <ArrowRight className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start gap-3 pt-5 border-t border-slate-100">
                    <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-[#0a1c2f] shrink-0 mt-0.5">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-[#0a1c2f]">Telephone / Direct Line</p>
                      <p className="text-slate-600 font-mono mt-0.5">+91 94218 90104</p>
                      <div className="flex items-center gap-3 mt-2 text-xs">
                        <a
                          href="tel:+919421890104"
                          className="inline-flex items-center gap-1 font-medium text-[#0a1c2f] hover:underline min-h-[36px] py-1"
                        >
                          <span>Call Now</span>
                        </a>
                        <span className="text-slate-300">·</span>
                        <button
                          type="button"
                          onClick={() => copyToClipboard('+919421890104', 'phone')}
                          className="inline-flex items-center gap-1 font-medium text-[#0a1c2f] hover:underline min-h-[36px] py-1"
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
                  <div className="flex items-start gap-3 pt-5 border-t border-slate-100">
                    <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-[#0a1c2f] shrink-0 mt-0.5">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-[#0a1c2f]">Official Email</p>
                      <a
                        href="mailto:info@thinkline.online"
                        className="text-slate-600 hover:text-[#0a1c2f] font-mono mt-0.5 block hover:underline"
                      >
                        info@thinkline.online
                      </a>
                    </div>
                  </div>

                  {/* Hours */}
                  <div className="flex items-start gap-3 pt-5 border-t border-slate-100">
                    <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-[#0a1c2f] shrink-0 mt-0.5">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-[#0a1c2f]">Operational Hours</p>
                      <p className="text-slate-600 mt-0.5">
                        Monday – Saturday: 09:30 AM to 07:30 PM IST
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: WhatsApp Connected Lead Form */}
            <div className="lg:col-span-7">
              <div className="p-6 sm:p-10 rounded-3xl border border-slate-200 bg-white shadow-xs">
                <div className="mb-6">
                  <h2 className="text-xl sm:text-2xl font-bold text-[#0a1c2f]">
                    Commercial Consultation Brief
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    Please submit your brand details below. This generates an instant, structured WhatsApp inquiry.
                  </p>
                </div>

                {isSubmitted && (
                  <div className="mb-6 p-4 rounded-xl bg-[#b4dffc]/30 border border-[#b4dffc] text-xs text-[#0a1c2f] flex items-start gap-3">
                    <Sparkles className="w-4 h-4 text-[#0a1c2f] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold">WhatsApp thread initiated!</p>
                      <p className="text-slate-700 mt-0.5">
                        If your browser did not automatically open WhatsApp, please click the button below or contact info@thinkline.online directly.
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
                        className="w-full px-3.5 py-3 min-h-[44px] text-xs sm:text-sm text-[#0a1c2f] bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a1c2f] focus:border-transparent transition-all placeholder:text-slate-400"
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
                        className="w-full px-3.5 py-3 min-h-[44px] text-xs sm:text-sm text-[#0a1c2f] bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a1c2f] focus:border-transparent transition-all placeholder:text-slate-400"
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
                        placeholder="+91 94218 90104"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className="w-full px-3.5 py-3 min-h-[44px] text-xs sm:text-sm text-[#0a1c2f] bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a1c2f] focus:border-transparent transition-all placeholder:text-slate-400"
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
                        className="w-full px-3.5 py-3 min-h-[44px] text-xs sm:text-sm text-[#0a1c2f] bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a1c2f] focus:border-transparent transition-all placeholder:text-slate-400"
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
                      className="w-full px-3.5 py-3 min-h-[44px] text-xs sm:text-sm text-[#0a1c2f] bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a1c2f] focus:border-transparent transition-all"
                    >
                      {servicesData.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                      <option value="Complete Full-Stack Growth Package (SEO + Web + Ads)">
                        Complete Full-Stack Growth Package (SEO + Web + Ads)
                      </option>
                      <option value="Hospitality Growth Consulting">
                        Hospitality Growth Consulting
                      </option>
                      <option value="Retail & Lifestyle Growth Consulting">
                        Retail & Lifestyle Growth Consulting
                      </option>
                    </select>
                  </div>

                  {/* Project Overview */}
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-semibold text-[#0a1c2f] mb-1.5"
                    >
                      Project Context & Target Commercial Goals
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      placeholder="Share your goals, current challenges, timeline, or scope of inquiry..."
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      className="w-full px-3.5 py-3 text-xs sm:text-sm text-[#0a1c2f] bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a1c2f] focus:border-transparent transition-all placeholder:text-slate-400"
                    />
                  </div>

                  {/* Submit to WhatsApp */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 min-h-[48px] text-xs sm:text-sm font-semibold text-white bg-[#0a1c2f] hover:bg-[#0f2843] active:scale-[0.99] rounded-lg shadow-sm transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a1c2f]"
                    >
                      <Send className="w-4 h-4 text-[#b4dffc]" />
                      <span>Submit to WhatsApp (+91 94218 90104)</span>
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
    </div>
  );
};
