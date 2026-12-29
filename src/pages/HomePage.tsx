import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles, TrendingUp, ShieldCheck, Zap } from 'lucide-react';
import { servicesData } from '../data/services.ts';
import { clientCollaborations } from '../data/clients.ts';
import heroAgencyImg from '../assets/images/hero_creative_agency_1798548611104.jpg';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-white overflow-x-hidden w-full">
      {/* 1. Hero Section on Pure White Background */}
      <section className="relative bg-white pt-6 pb-12 sm:pt-10 sm:pb-16 lg:pt-16 lg:pb-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-12">
            {/* Left Column: Value Proposition & CTAs */}
            <div className="w-full lg:w-7/12 flex flex-col justify-center">
              {/* Editorial Kicker (Zero-Pill: Clean unboxed metadata) */}
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#0a1c2f] uppercase mb-3 sm:mb-4">
                <span className="w-6 h-[2px] bg-[#0a1c2f]" aria-hidden="true" />
                <span>Media · Marketing · Technology</span>
                <span className="text-slate-300" aria-hidden="true">/</span>
                <span className="text-slate-500 font-normal">ThinkLine Creatives</span>
              </div>

              {/* H1 Headline: Responsive text-3xl sm:text-4xl lg:text-6xl */}
              <h1
                className="text-3xl sm:text-4xl lg:text-6xl font-bold tracking-tight text-[#0a1c2f] mb-4 sm:mb-6 leading-[1.15]"
                style={{ textWrap: 'balance' }}
              >
                Digital Growth Solutions for Ambitious Businesses
              </h1>

              {/* Sub-copy */}
              <p className="text-sm sm:text-base lg:text-lg text-[#334155] leading-relaxed max-w-2xl mb-6 sm:mb-8">
                We combine strategy, creative design, technology, and performance marketing to
                help businesses build stronger brands, reach the right audience, and grow their
                digital presence with measurable commercial impact.
              </p>

              {/* Action Buttons: Stacked full-width on mobile, horizontal on tablet/desktop */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full">
                {/* Primary CTA */}
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3.5 min-h-[48px] text-sm font-semibold text-white bg-[#0a1c2f] hover:bg-[#0f2843] active:scale-[0.99] rounded-lg shadow-sm transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a1c2f]"
                >
                  <span>Book a Consultation</span>
                  <ArrowRight className="w-4 h-4 text-[#b4dffc]" aria-hidden="true" />
                </Link>

                {/* Secondary CTA */}
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3.5 min-h-[48px] text-sm font-semibold text-[#0a1c2f] bg-white border border-[#0a1c2f] hover:bg-[#b4dffc]/20 hover:border-[#0a1c2f] active:scale-[0.99] rounded-lg transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a1c2f]"
                >
                  <span>Explore Capabilities</span>
                </Link>
              </div>

              {/* Reassurance Micro-Copy */}
              <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-slate-100 flex flex-wrap items-center gap-y-2 gap-x-4 sm:gap-x-6 text-xs text-slate-500">
                <span className="flex items-center gap-1.5 font-medium text-slate-700">
                  <ShieldCheck className="w-4 h-4 text-[#0a1c2f] shrink-0" aria-hidden="true" />
                  Verified Commercial Deliverables
                </span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span>Fast 24h WhatsApp Response</span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span>No Retainer Lock-in</span>
              </div>
            </div>

            {/* Right Column: Visual Frame */}
            <div className="w-full lg:w-5/12 relative">
              <div className="relative rounded-2xl overflow-hidden border border-slate-200/90 shadow-sm bg-white p-2">
                <div className="relative aspect-4/3 sm:aspect-16/10 lg:aspect-4/3 rounded-xl overflow-hidden bg-slate-50">
                  <img
                    src={heroAgencyImg}
                    alt="ThinkLine Creatives team collaborating on strategic digital campaigns"
                    className="w-full h-full object-cover"
                    loading="eager"
                    referrerPolicy="no-referrer"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#0a1c2f]/70 via-[#0a1c2f]/10 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 p-3 sm:p-3.5 bg-white/95 backdrop-blur-md rounded-lg border border-white/60 shadow-sm">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#0a1c2f]">ThinkLine Creative Lab</span>
                      <span className="text-[#0a1c2f] font-mono text-[10px] sm:text-[11px] font-medium">Strategic Sprint</span>
                    </div>
                    <p className="text-[10px] sm:text-[11px] text-slate-600 mt-0.5 leading-snug">
                      Engineering cross-channel growth architectures for modern consumer and hospitality brands.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column KPI Strip */}
          <div className="mt-10 sm:mt-14 pt-6 sm:pt-8 border-t border-slate-100">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 lg:gap-8">
              <div className="p-3.5 sm:p-4 rounded-xl border border-slate-100 bg-white shadow-2xs">
                <div className="flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs text-slate-500 mb-1">
                  <TrendingUp className="w-3.5 h-3.5 text-[#0a1c2f] shrink-0" />
                  <span className="truncate">Search & Acquisition</span>
                </div>
                <p className="text-xl sm:text-2xl font-bold text-[#0a1c2f] tabular-nums tracking-tight">
                  2.8x
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5 leading-tight">Average client visibility increase</p>
              </div>

              <div className="p-3.5 sm:p-4 rounded-xl border border-slate-100 bg-white shadow-2xs">
                <div className="flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs text-slate-500 mb-1">
                  <Sparkles className="w-3.5 h-3.5 text-[#0a1c2f] shrink-0" />
                  <span className="truncate">Creative Engineering</span>
                </div>
                <p className="text-xl sm:text-2xl font-bold text-[#0a1c2f] tabular-nums tracking-tight">
                  100%
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5 leading-tight">Custom bespoke design & code</p>
              </div>

              <div className="p-3.5 sm:p-4 rounded-xl border border-slate-100 bg-white shadow-2xs">
                <div className="flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs text-slate-500 mb-1">
                  <Zap className="w-3.5 h-3.5 text-[#0a1c2f] shrink-0" />
                  <span className="truncate">Local Search</span>
                </div>
                <p className="text-xl sm:text-2xl font-bold text-[#0a1c2f] tabular-nums tracking-tight">
                  Top 3
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5 leading-tight">Google Maps pack target placement</p>
              </div>

              <div className="p-3.5 sm:p-4 rounded-xl border border-slate-100 bg-white shadow-2xs">
                <div className="flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs text-slate-500 mb-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#0a1c2f] shrink-0" />
                  <span className="truncate">Client Retention</span>
                </div>
                <p className="text-xl sm:text-2xl font-bold text-[#0a1c2f] tabular-nums tracking-tight">
                  98.4%
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5 leading-tight">Commercial impact & trust</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Overview of Services: Responsive Grid (1 on mobile, 2 on tablet, 3 on desktop) */}
      <section className="bg-white py-12 sm:py-16 lg:py-24 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-4 sm:gap-6">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#0a1c2f] uppercase mb-2 sm:mb-3">
                <span className="w-6 h-[2px] bg-[#0a1c2f]" aria-hidden="true" />
                <span>Capabilities Overview</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0a1c2f] tracking-tight">
                Integrated Capabilities Built for Commercial Impact
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 min-h-[44px] text-sm font-semibold text-[#0a1c2f] hover:text-blue-900 group shrink-0"
            >
              <span>View All 6 Core Services</span>
              <ArrowRight className="w-4 h-4 text-[#0a1c2f] group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {servicesData.slice(0, 3).map((service, idx) => (
              <div
                key={service.id}
                className="group bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between transition-all duration-200 hover:border-[#b4dffc] hover:shadow-sm"
              >
                <div>
                  <span className="text-xs font-mono font-medium text-slate-400 block mb-3">
                    0{idx + 1}
                  </span>
                  <h3 className="text-lg font-bold text-[#0a1c2f] mb-2">
                    {service.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    {service.description}
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] text-slate-400 font-medium">
                    {service.metricsHighlight}
                  </span>
                  <Link
                    to={`/contact?service=${encodeURIComponent(service.title)}`}
                    className="text-xs font-semibold text-[#0a1c2f] hover:underline min-h-[44px] inline-flex items-center"
                  >
                    Inquire &rarr;
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Strategic Differentiator Teaser */}
      <section className="bg-slate-50/70 py-12 sm:py-16 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
            <div className="lg:col-span-8">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0a1c2f] mb-2 block">
                The ThinkLine Philosophy
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0a1c2f] tracking-tight mb-3">
                Why Ambitious Businesses Partner With Us
              </h2>
              <p className="text-sm sm:text-base text-[#334155] leading-relaxed max-w-3xl">
                We operate as an extension of your leadership team. Combining rigorous business-first strategy,
                radical transparency, and high-velocity execution to deliver measurable return on capital.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <Link
                to="/about"
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3.5 min-h-[48px] text-xs font-semibold text-white bg-[#0a1c2f] hover:bg-[#0f2843] rounded-lg shadow-sm transition-all"
              >
                <span>Read Our Full Story & Pillars</span>
                <ArrowRight className="w-4 h-4 text-[#b4dffc]" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Client Collaborations Spotlight: Responsive 1 on mobile, 2 on tablet, 4 on desktop */}
      <section className="bg-white py-12 sm:py-16 lg:py-24 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-4 sm:gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#0a1c2f] uppercase mb-2 sm:mb-3">
                <span className="w-6 h-[2px] bg-[#0a1c2f]" aria-hidden="true" />
                <span>Selected Portfolio</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0a1c2f] tracking-tight">
                Demonstrated Impact Across Key Sectors
              </h2>
            </div>
            <Link
              to="/clients"
              className="inline-flex items-center gap-2 min-h-[44px] text-sm font-semibold text-[#0a1c2f] hover:text-blue-900 group shrink-0"
            >
              <span>Explore All 4 Brand Collaborations</span>
              <ArrowRight className="w-4 h-4 text-[#0a1c2f] group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {clientCollaborations.map((client, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col justify-between transition-all hover:border-[#b4dffc] hover:shadow-sm"
              >
                <div>
                  {/* Client Logo Container: Centered on white with object-contain */}
                  {client.imageSrc && (
                    <div className="bg-white flex items-center justify-center p-4 h-36 border-b border-slate-100">
                      <img
                        src={client.imageSrc}
                        alt={`${client.name} — ${client.category}`}
                        className="max-h-full max-w-full object-contain"
                        loading="lazy"
                      />
                    </div>
                  )}

                  <div className="p-5">
                    <span className="text-[11px] font-semibold text-[#0a1c2f] bg-[#b4dffc]/30 px-2 py-0.5 rounded-md inline-block mb-2 sm:mb-3">
                      {client.category}
                    </span>
                    <h3 className="text-base font-bold text-[#0a1c2f] mb-1.5 sm:mb-2">
                      {client.name}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-3 mb-3 leading-relaxed">
                      {client.description}
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-5 pt-3 border-t border-slate-100">
                  <p className="text-[11px] font-semibold text-[#0a1c2f]">
                    {client.outcome}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Bottom Conversion Banner */}
      <section className="bg-[#0a1c2f] text-white py-12 sm:py-16 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 sm:mb-4">
            Ready to Accelerate Your Digital Growth?
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-slate-300 max-w-2xl mx-auto mb-6 sm:mb-8 leading-relaxed">
            Connect directly with our strategy directors to discuss your commercial goals,
            audit your existing presence, and map out a tailored roadmap.
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 max-w-md sm:max-w-none mx-auto">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3.5 min-h-[48px] text-xs sm:text-sm font-semibold text-[#0a1c2f] bg-[#b4dffc] hover:bg-[#cbeaff] rounded-lg transition-colors shadow-sm"
            >
              <span>Schedule Strategic Consultation</span>
              <ArrowRight className="w-4 h-4 text-[#0a1c2f]" />
            </Link>
            <a
              href="https://wa.me/919421890104"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3.5 min-h-[48px] text-xs sm:text-sm font-semibold text-white bg-white/10 hover:bg-white/20 rounded-lg transition-colors border border-white/20"
            >
              <span>WhatsApp Us: +91 94218 90104</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
