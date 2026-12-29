import React from 'react';
import { ExternalLink, CheckCircle2, TrendingUp, Building2, Utensils, ShoppingBag } from 'lucide-react';
import { clientCollaborations } from '../data/clients.ts';

export const Clients: React.FC = () => {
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
    <section id="clients" className="bg-white py-20 lg:py-28 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-16">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#0a1c2f] uppercase mb-3">
            <span className="w-6 h-[2px] bg-[#0a1c2f]" aria-hidden="true" />
            <span>Selected Collaborations</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0a1c2f] mb-4">
            Trusted by Forward-Thinking Brands Across Hospitality, Dining & Retail
          </h2>

          <p className="text-base sm:text-lg text-[#334155] leading-relaxed">
            We partner with regional category leaders and ambitious enterprises to engineer durable
            digital advantages.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {clientCollaborations.map((client, idx) => (
            <div
              key={idx}
              className="group bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col justify-between transition-all duration-200 hover:border-[#b4dffc] hover:shadow-md p-6"
            >
              <div>
                {/* Logo Container on Clean White Background */}
                {client.imageSrc && (
                  <div className="bg-white flex items-center justify-center p-4 h-36 border-b border-slate-100 mb-6 -mx-6 -mt-6">
                    <img
                      src={client.imageSrc}
                      alt={`${client.name} — ${client.category}`}
                      className="max-h-full max-w-full object-contain"
                      loading="lazy"
                    />
                  </div>
                )}

                <div className="flex items-center justify-between mb-4">
                  <span className="flex items-center gap-1.5 text-xs font-medium text-slate-600 bg-slate-50 px-2.5 py-1 rounded-md">
                    {getCategoryIcon(client.category)}
                    <span>{client.category}</span>
                  </span>
                  <span className="text-xs font-mono text-slate-400">Collaboration</span>
                </div>

                <h3 className="text-xl font-bold text-[#0a1c2f] mb-2">
                  {client.name}
                </h3>

                <p className="text-sm text-[#334155] leading-relaxed mb-4">
                  {client.description}
                </p>

                <div className="p-3.5 rounded-xl bg-[#b4dffc]/20 border border-[#b4dffc]/40 mb-4">
                  <div className="flex items-start gap-2">
                    <TrendingUp className="w-4 h-4 text-[#0a1c2f] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#0a1c2f]">
                        Verified Commercial Result
                      </p>
                      <p className="text-xs font-semibold text-[#0a1c2f] mt-0.5">
                        {client.outcome}
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <ul className="space-y-1.5 text-xs text-slate-600">
                    {client.deliverables.map((item, dIdx) => (
                      <li key={dIdx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#0a1c2f] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100 mt-6">
                <a
                  href="#contact"
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-semibold text-[#0a1c2f] bg-slate-50 hover:bg-[#b4dffc]/30 rounded-lg transition-colors border border-slate-100"
                >
                  <span>Discuss a Similar Project</span>
                  <ExternalLink className="w-3 h-3 text-[#0a1c2f]" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
