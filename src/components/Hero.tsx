import React from 'react';
import { ArrowRight, Sparkles, TrendingUp, ShieldCheck, Zap } from 'lucide-react';
import heroAgencyImg from '../assets/images/hero_creative_agency_1798548611104.jpg';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="relative bg-white pt-8 pb-16 lg:pt-16 lg:pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main 2-Column Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Value Proposition & CTAs */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Editorial Kicker (Zero-Pill: Clean unboxed metadata) */}
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#0a1c2f] uppercase mb-4">
              <span className="w-6 h-[2px] bg-[#0a1c2f]" aria-hidden="true" />
              <span>Media · Marketing · Technology</span>
              <span className="text-slate-300" aria-hidden="true">/</span>
              <span className="text-slate-500 font-normal">Est. 2026</span>
            </div>

            {/* Main Headline */}
            <h1
              className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl/tight xl:text-[3.4rem]/tight font-bold tracking-tight text-[#0a1c2f] mb-6"
              style={{ textWrap: 'balance' }}
            >
              Digital Growth Solutions for Ambitious Businesses
            </h1>

            {/* Sub-copy */}
            <p className="text-base sm:text-lg text-[#334155] leading-relaxed max-w-2xl mb-8">
              We combine strategy, creative design, technology, and performance marketing to
              help businesses build stronger brands, reach the right audience, and grow their
              digital presence with measurable commercial impact.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              {/* Primary CTA */}
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#0a1c2f] hover:bg-[#0f2843] active:scale-[0.99] rounded-lg shadow-sm transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a1c2f]"
              >
                <span>Book a Consultation</span>
                <ArrowRight className="w-4 h-4 text-[#b4dffc]" aria-hidden="true" />
              </a>

              {/* Secondary CTA */}
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#0a1c2f] bg-white border border-[#0a1c2f] hover:bg-[#b4dffc]/20 hover:border-[#0a1c2f] active:scale-[0.99] rounded-lg transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a1c2f]"
              >
                <span>Explore Capabilities</span>
              </a>
            </div>

            {/* Reassurance Micro-Copy */}
            <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-slate-500">
              <span className="flex items-center gap-1.5 font-medium text-slate-700">
                <ShieldCheck className="w-4 h-4 text-[#0a1c2f]" aria-hidden="true" />
                Verified Commercial Deliverables
              </span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span>Fast 24h WhatsApp Response</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span>No Retainer Lock-in</span>
            </div>
          </div>

          {/* Right Column: Visual Frame */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border border-slate-200/90 shadow-sm bg-white p-2">
              <div className="relative aspect-4/3 sm:aspect-16/10 lg:aspect-4/3 rounded-xl overflow-hidden bg-slate-50">
                <img
                  src={heroAgencyImg}
                  alt="ThinkLine Creatives team collaborating on strategic digital campaigns"
                  className="w-full h-full object-cover"
                  loading="eager"
                  referrerPolicy="no-referrer"
                />
                {/* Subtle scrim for contrast */}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#0a1c2f]/70 via-[#0a1c2f]/10 to-transparent"
                  aria-hidden="true"
                />

                {/* Overlaid Context Note */}
                <div className="absolute bottom-4 left-4 right-4 p-3.5 bg-white/95 backdrop-blur-md rounded-lg border border-white/60 shadow-sm">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#0a1c2f]">ThinkLine Creative Lab</span>
                    <span className="text-[#0a1c2f] font-mono text-[11px] font-medium">Strategic Sprint</span>
                  </div>
                  <p className="text-[11px] text-slate-600 mt-0.5">
                    Engineering cross-channel growth architectures for modern consumer and hospitality brands.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-Column KPI Strip */}
        <div className="mt-14 pt-8 border-t border-slate-100">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
            <div className="p-4 rounded-xl border border-slate-100 bg-white">
              <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
                <TrendingUp className="w-3.5 h-3.5 text-[#0a1c2f]" />
                <span>Search & Acquisition</span>
              </div>
              <p className="text-xl sm:text-2xl font-bold text-[#0a1c2f] tabular-nums tracking-tight">
                2.8x
              </p>
              <p className="text-xs text-slate-500 mt-0.5">Average client visibility increase</p>
            </div>

            <div className="p-4 rounded-xl border border-slate-100 bg-white">
              <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
                <Sparkles className="w-3.5 h-3.5 text-[#0a1c2f]" />
                <span>Creative Engineering</span>
              </div>
              <p className="text-xl sm:text-2xl font-bold text-[#0a1c2f] tabular-nums tracking-tight">
                100%
              </p>
              <p className="text-xs text-slate-500 mt-0.5">Custom bespoke design & code</p>
            </div>

            <div className="p-4 rounded-xl border border-slate-100 bg-white">
              <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
                <Zap className="w-3.5 h-3.5 text-[#0a1c2f]" />
                <span>Local Search</span>
              </div>
              <p className="text-xl sm:text-2xl font-bold text-[#0a1c2f] tabular-nums tracking-tight">
                Top 3
              </p>
              <p className="text-xs text-slate-500 mt-0.5">Google Maps pack target placement</p>
            </div>

            <div className="p-4 rounded-xl border border-slate-100 bg-white">
              <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#0a1c2f]" />
                <span>Client Retention</span>
              </div>
              <p className="text-xl sm:text-2xl font-bold text-[#0a1c2f] tabular-nums tracking-tight">
                98.4%
              </p>
              <p className="text-xs text-slate-500 mt-0.5">Commercial impact & trust</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
