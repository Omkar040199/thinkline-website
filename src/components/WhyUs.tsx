import React from 'react';
import { Target, MessageSquare, Sparkles, Terminal, Award, LineChart } from 'lucide-react';

export const WhyUs: React.FC = () => {
  const pillars = [
    {
      title: 'Business-First Strategy',
      subtitle: 'Commercial outcomes over vanity metrics',
      description:
        'We anchor every initiative in bottom-line revenue, customer acquisition cost (CAC), and customer lifetime value (LTV). We prioritize what moves the commercial needle rather than chasing empty impressions.',
      icon: Target,
    },
    {
      title: 'Clear Communication',
      subtitle: 'Radical transparency, zero agency jargon',
      description:
        'No mysterious retainer black-boxes. You get a dedicated strategic point of contact, concise weekly progress reports, direct WhatsApp coordination, and executive summaries that speak the language of business.',
      icon: MessageSquare,
    },
    {
      title: 'Thoughtful Creative Execution',
      subtitle: 'Distinction that commands industry authority',
      description:
        'We refuse boilerplate templates and AI slop. Every brand identity, digital layout, and advertising creative is thoughtfully bespoke, positioning your company as the obvious premium choice.',
      icon: Sparkles,
    },
    {
      title: 'Technical Foundations',
      subtitle: 'Modern code, speed & architectural integrity',
      description:
        'Under the hood, our platforms are engineered for extreme performance. Semantic HTML5, sub-second Core Web Vitals, enterprise security, and clean modern frameworks ready for long-term scale.',
      icon: Terminal,
    },
    {
      title: 'Measurable Objectives',
      subtitle: 'Hard commercial KPIs agreed upfront',
      description:
        'From day one, we establish benchmarked KPIs: organic keyword rankings, local phone inquiries, form leads, and return on ad spend (ROAS). You always know exactly what is being accomplished.',
      icon: Award,
    },
    {
      title: 'Continuous Improvement',
      subtitle: 'Relentless testing and compounding advantage',
      description:
        'Digital markets are dynamic. We continually test landing page variations, audit search algorithm updates, refine targeting parameters, and defend your hard-earned local dominance.',
      icon: LineChart,
    },
  ];

  return (
    <section id="why-us" className="bg-white py-20 lg:py-28 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#0a1c2f] uppercase mb-3">
            <span className="w-6 h-[2px] bg-[#0a1c2f]" aria-hidden="true" />
            <span>Why Partner With Us</span>
            <span className="text-slate-300" aria-hidden="true">/</span>
            <span className="text-slate-500 font-normal">The ThinkLine Advantage</span>
          </div>

          <h2
            className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0a1c2f] mb-4"
            style={{ textWrap: 'balance' }}
          >
            Built for Founders & Marketing Leaders Who Demand Accountability
          </h2>

          <p className="text-base sm:text-lg text-[#334155] leading-relaxed">
            We partner with ambitious enterprises seeking an agile, commercially focused media,
            marketing, and technology partner that treats your capital with the discipline of an owner.
          </p>
        </div>

        {/* 6 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-slate-200 p-8 flex flex-col justify-between transition-all duration-200 hover:border-[#b4dffc] hover:shadow-sm"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#b4dffc]/30 flex items-center justify-center text-[#0a1c2f] mb-6">
                    <Icon className="w-6 h-6 text-[#0a1c2f]" />
                  </div>

                  <h3 className="text-xl font-bold text-[#0a1c2f] mb-1">
                    {pillar.title}
                  </h3>
                  <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-4">
                    {pillar.subtitle}
                  </p>

                  <p className="text-sm text-[#334155] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-6 border-t border-slate-100 mt-6 flex items-center justify-between text-xs text-slate-400 font-mono">
                  <span>PILLAR // 0{idx + 1}</span>
                  <span className="text-[#0a1c2f] font-semibold">Verified Standard</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
