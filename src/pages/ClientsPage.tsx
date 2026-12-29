import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, CheckCircle2, TrendingUp, Building2, Utensils, ShoppingBag, ArrowRight } from 'lucide-react';
import { clientCollaborations } from '../data/clients.ts';

export const ClientsPage: React.FC = () => {
  const getCategoryIcon = (category: string) => {
    if (category.includes('Resort') || category.includes('Hospitality')) {
      return <Building2 className="w-4 h-4 text-[#0a1c2f]" />;
    }
    if (category.includes('Dining')) {
      return <Utensils className="w-4 h-4 text-[#0a1c2f]" />;
    }
    return <ShoppingBag className="w-4 h-4 text-[#0a1c2f]" />;
  };

  return (
    <div className="bg-white overflow-x-hidden w-full">
      {/* 1. Page Header */}
      <section className="bg-white pt-8 pb-12 sm:pt-14 sm:pb-16 lg:pt-20 lg:pb-24 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#0a1c2f] uppercase mb-3 sm:mb-4">
              <span className="w-6 h-[2px] bg-[#0a1c2f]" aria-hidden="true" />
              <span>Selected Collaborations</span>
              <span className="text-slate-300" aria-hidden="true">/</span>
              <span className="text-slate-500 font-normal">Client Results</span>
            </div>

            <h1
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0a1c2f] mb-4 sm:mb-6 leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Proven Growth Across Hospitality, Dining & Retail
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-[#334155] leading-relaxed">
              We partner with ambitious regional leaders and distinguished brands. Explore our key
              commercial collaborations and verified business outcomes below.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Client Grid (The 4 Specified Brands: 1-col on mobile, 2-col on tablet/desktop) */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 lg:gap-10">
            {clientCollaborations.map((client, idx) => (
              <div
                key={idx}
                className="group bg-white rounded-2xl sm:rounded-3xl border border-slate-200 overflow-hidden flex flex-col justify-between transition-all duration-200 hover:border-[#b4dffc] hover:shadow-md"
              >
                <div>
                  {/* Logo Container on Clean White Background */}
                  {client.imageSrc ? (
                    <div className="bg-white flex items-center justify-center p-4 h-36 border-b border-slate-100">
                      <img
                        src={client.imageSrc}
                        alt={`${client.name} — ${client.category}`}
                        className="max-h-full max-w-full object-contain"
                        loading="lazy"
                      />
                    </div>
                  ) : null}

                  {/* Card Content */}
                  <div className="p-5 sm:p-8">
                    <div className="flex items-center justify-between mb-3">
                      <span className="flex items-center gap-1.5 text-xs font-semibold text-[#0a1c2f] bg-[#b4dffc]/40 px-2.5 py-1 rounded-md">
                        {getCategoryIcon(client.category)}
                        <span>{client.category}</span>
                      </span>
                      <span className="text-[11px] font-mono text-slate-400">Collaboration</span>
                    </div>

                    <h2 className="text-xl sm:text-2xl font-bold text-[#0a1c2f] mb-2 sm:mb-3 group-hover:text-blue-950">
                      {client.name}
                    </h2>

                    <p className="text-xs sm:text-sm text-[#334155] leading-relaxed mb-5 sm:mb-6">
                      {client.description}
                    </p>

                    {/* Result Banner */}
                    <div className="p-3.5 sm:p-4 rounded-xl bg-[#b4dffc]/20 border border-[#b4dffc]/40 mb-5 sm:mb-6">
                      <div className="flex items-start gap-2.5">
                        <TrendingUp className="w-4 h-4 text-[#0a1c2f] shrink-0 mt-0.5" />
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-wider text-[#0a1c2f]">
                            Verified Commercial Impact
                          </p>
                          <p className="text-xs sm:text-sm font-semibold text-[#0a1c2f] mt-0.5 leading-snug">
                            {client.outcome}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Deliverables */}
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2 sm:mb-3">
                        Strategic Scope Delivered
                      </p>
                      <ul className="space-y-1.5 sm:space-y-2 text-xs text-slate-600">
                        {client.deliverables.map((item, dIdx) => (
                          <li key={dIdx} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#0a1c2f] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Footer Action */}
                <div className="px-5 pb-5 pt-2 sm:px-8 sm:pb-8">
                  <Link
                    to={`/contact?service=${encodeURIComponent(client.category)}`}
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 min-h-[44px] text-xs font-semibold text-[#0a1c2f] bg-slate-50 hover:bg-[#b4dffc]/30 active:scale-[0.99] rounded-xl transition-all border border-slate-200"
                  >
                    <span>Discuss a Project in {client.category}</span>
                    <ExternalLink className="w-3 h-3 text-[#0a1c2f]" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Reassurance & Consultation CTA */}
      <section className="bg-slate-50 py-12 sm:py-16 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-2xl sm:text-3xl font-bold text-[#0a1c2f] mb-3">
            Want to See Similar Results for Your Brand?
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto mb-6">
            We partner with category leaders who value commercial accountability, speed, and creative distinction.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3.5 min-h-[48px] text-xs sm:text-sm font-semibold text-white bg-[#0a1c2f] hover:bg-[#0f2843] rounded-lg shadow-sm transition-all"
          >
            <span>Book a Discovery Consultation</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#b4dffc]" />
          </Link>
        </div>
      </section>
    </div>
  );
};
