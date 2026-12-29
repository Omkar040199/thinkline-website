import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Layout, Palette, Share2, TrendingUp, ArrowRight, CheckCircle2 } from 'lucide-react';
import { servicesData } from '../data/services.ts';

export const ServicesPage: React.FC = () => {
  const navigate = useNavigate();

  const getIcon = (name: string) => {
    switch (name) {
      case 'Search':
        return <Search className="w-5 h-5 text-[#0a1c2f]" />;
      case 'MapPin':
        return <MapPin className="w-5 h-5 text-[#0a1c2f]" />;
      case 'Layout':
        return <Layout className="w-5 h-5 text-[#0a1c2f]" />;
      case 'Palette':
        return <Palette className="w-5 h-5 text-[#0a1c2f]" />;
      case 'Share2':
        return <Share2 className="w-5 h-5 text-[#0a1c2f]" />;
      case 'TrendingUp':
        return <TrendingUp className="w-5 h-5 text-[#0a1c2f]" />;
      default:
        return <Search className="w-5 h-5 text-[#0a1c2f]" />;
    }
  };

  return (
    <div className="bg-white overflow-x-hidden w-full">
      {/* 1. Page Header */}
      <section className="bg-white pt-8 pb-12 sm:pt-14 sm:pb-16 lg:pt-20 lg:pb-24 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#0a1c2f] uppercase mb-3 sm:mb-4">
              <span className="w-6 h-[2px] bg-[#0a1c2f]" aria-hidden="true" />
              <span>Full Capability Suite</span>
              <span className="text-slate-300" aria-hidden="true">/</span>
              <span className="text-slate-500 font-normal">Services</span>
            </div>

            <h1
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0a1c2f] mb-4 sm:mb-6 leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Strategic, High-Performance Capabilities Tailored for Growth
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-[#334155] leading-relaxed">
              We deploy disciplined capabilities across search engine authority, local dominance,
              modern software engineering, brand design, and high-yield paid acquisition.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Detailed 6 Services Grid (1 on mobile, 2 on tablet, 3 on desktop) */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {servicesData.map((service, idx) => (
              <div
                key={service.id}
                className="group relative bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 flex flex-col justify-between transition-all duration-200 hover:border-[#b4dffc] hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between mb-5 sm:mb-6">
                    <div className="w-12 h-12 rounded-xl bg-[#b4dffc]/30 flex items-center justify-center transition-colors group-hover:bg-[#b4dffc]/60">
                      {getIcon(service.iconName)}
                    </div>
                    <span className="text-xs font-mono font-medium text-slate-400">
                      0{idx + 1}
                    </span>
                  </div>

                  <h2 className="text-lg sm:text-xl font-bold text-[#0a1c2f] mb-1.5 sm:mb-2 group-hover:text-[#0f2843]">
                    {service.title}
                  </h2>

                  <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3 sm:mb-4">
                    {service.subtitle}
                  </p>

                  <p className="text-xs sm:text-sm text-[#334155] leading-relaxed mb-5 sm:mb-6">
                    {service.description}
                  </p>

                  <div className="pt-4 border-t border-slate-100 mb-5 sm:mb-6">
                    <p className="text-[11px] sm:text-xs font-bold text-[#0a1c2f] uppercase tracking-wider mb-2.5 sm:mb-3">
                      Key Deliverables
                    </p>
                    <ul className="space-y-1.5 sm:space-y-2 text-xs text-slate-600">
                      {service.deliverables.map((item, dIdx) => (
                        <li key={dIdx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#0a1c2f] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-5 border-t border-slate-100 flex items-center justify-between mt-auto">
                  <span className="text-[11px] font-medium text-slate-500">
                    {service.metricsHighlight}
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      navigate(`/contact?service=${encodeURIComponent(service.title)}`)
                    }
                    className="inline-flex items-center gap-1.5 min-h-[44px] text-xs font-semibold text-[#0a1c2f] hover:text-blue-900 focus:outline-none transition-colors"
                  >
                    <span>Inquire</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#0a1c2f] group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Comprehensive Package Callout */}
      <section className="bg-slate-50 py-12 sm:py-16 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-6 sm:p-10 lg:p-12 rounded-3xl bg-white border border-slate-200 flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-8 shadow-2xs">
            <div className="max-w-2xl text-center lg:text-left">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0a1c2f] mb-2 block">
                Integrated Digital Growth Engine
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-[#0a1c2f] mb-2 sm:mb-3">
                Need a Full-Stack Retainer Covering SEO, Web & Performance Marketing?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Most clients achieve their highest ROI by deploying our integrated full-stack growth suite,
                ensuring your brand positioning, search visibility, and paid funnel work as one unified system.
              </p>
            </div>
            <div className="shrink-0 w-full sm:w-auto flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() =>
                  navigate(
                    `/contact?service=${encodeURIComponent(
                      'Complete Full-Stack Growth Package (SEO + Web + Ads)'
                    )}`
                  )
                }
                className="w-full sm:w-auto px-6 py-3.5 min-h-[48px] text-xs sm:text-sm font-semibold text-white bg-[#0a1c2f] hover:bg-[#0f2843] active:scale-[0.99] rounded-lg shadow-sm transition-all"
              >
                Inquire About Full Retainer
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
