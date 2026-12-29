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
    <div className="bg-white">
      {/* 1. Page Header */}
      <section className="bg-white pt-12 pb-16 lg:pt-20 lg:pb-24 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#0a1c2f] uppercase mb-4">
              <span className="w-6 h-[2px] bg-[#0a1c2f]" aria-hidden="true" />
              <span>Selected Collaborations</span>
              <span className="text-slate-300" aria-hidden="true">/</span>
              <span className="text-slate-500 font-normal">Client Results</span>
            </div>

            <h1
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0a1c2f] mb-6"
              style={{ textWrap: 'balance' }}
            >
              Proven Growth Across Hospitality, Dining & Retail
            </h1>

            <p className="text-base sm:text-lg text-[#334155] leading-relaxed">
              We partner with ambitious regional leaders and distinguished brands. Explore our key
              commercial collaborations and verified business outcomes below.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Client Grid (The 4 Specified Brands) */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {clientCollaborations.map((client, idx) => (
              <div
                key={idx}
                className="group bg-white rounded-3xl border border-slate-200 overflow-hidden flex flex-col justify-between transition-all duration-200 hover:border-[#b4dffc] hover:shadow-md"
              >
                <div>
                  {/* Visual Frame */}
                  {client.imageSrc ? (
                    <div className="relative aspect-16/9 sm:aspect-21/9 lg:aspect-16/9 overflow-hidden bg-slate-100">
                      <img
                        src={client.imageSrc}
                        alt={`${client.name} — ${client.category}`}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
                      <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-white text-xs font-medium">
                        <span className="flex items-center gap-1.5 bg-black/50 backdrop-blur-xs px-3 py-1 rounded-md">
                          {getCategoryIcon(client.category)}
                          <span className="text-[11px] text-[#b4dffc] font-semibold">{client.category}</span>
                        </span>
                        <span className="text-[11px] tracking-wider uppercase text-white/90">Case Study</span>
                      </div>
                    </div>
                  ) : (
                    <div className="p-6 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-xs font-semibold text-[#0a1c2f] bg-[#b4dffc]/40 px-3 py-1 rounded-md">
                        {getCategoryIcon(client.category)}
                        <span>{client.category}</span>
                      </span>
                      <span className="text-xs font-mono text-slate-400">Collaborator</span>
                    </div>
                  )}

                  {/* Card Content */}
                  <div className="p-6 sm:p-8">
                    <h2 className="text-2xl font-bold text-[#0a1c2f] mb-3 group-hover:text-blue-950">
                      {client.name}
                    </h2>

                    <p className="text-sm text-[#334155] leading-relaxed mb-6">
                      {client.description}
                    </p>

                    {/* Result Banner */}
                    <div className="p-4 rounded-xl bg-[#b4dffc]/20 border border-[#b4dffc]/40 mb-6">
                      <div className="flex items-start gap-2.5">
                        <TrendingUp className="w-4 h-4 text-[#0a1c2f] shrink-0 mt-0.5" />
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-wider text-[#0a1c2f]">
                            Verified Commercial Impact
                          </p>
                          <p className="text-xs sm:text-sm font-semibold text-[#0a1c2f] mt-0.5">
                            {client.outcome}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Deliverables */}
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                        Strategic Scope Delivered
                      </p>
                      <ul className="space-y-2 text-xs text-slate-600">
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
                <div className="px-6 pb-6 pt-2 sm:px-8 sm:pb-8">
                  <Link
                    to={`/contact?service=${encodeURIComponent(client.category)}`}
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 text-xs font-semibold text-[#0a1c2f] bg-slate-50 hover:bg-[#b4dffc]/30 rounded-xl transition-colors border border-slate-200"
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
      <section className="bg-slate-50 py-16 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-2xl sm:text-3xl font-bold text-[#0a1c2f] mb-3">
            Want to See Similar Results for Your Brand?
          </h3>
          <p className="text-sm text-slate-600 max-w-xl mx-auto mb-6">
            We partner with category leaders who value commercial accountability, speed, and creative distinction.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold text-white bg-[#0a1c2f] hover:bg-[#0f2843] rounded-lg shadow-sm transition-all"
          >
            <span>Book a Discovery Consultation</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#b4dffc]" />
          </Link>
        </div>
      </section>
    </div>
  );
};
