import React from 'react';
import { Link } from 'react-router-dom';
import { Target, MessageSquare, Sparkles, Terminal, Award, LineChart, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';

export const AboutPage: React.FC = () => {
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
    <div className="bg-white">
      {/* 1. Page Header */}
      <section className="bg-white pt-12 pb-16 lg:pt-20 lg:pb-24 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#0a1c2f] uppercase mb-4">
              <span className="w-6 h-[2px] bg-[#0a1c2f]" aria-hidden="true" />
              <span>About ThinkLine Creatives</span>
              <span className="text-slate-300" aria-hidden="true">/</span>
              <span className="text-slate-500 font-normal">Our Story & Mission</span>
            </div>

            <h1
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0a1c2f] mb-6"
              style={{ textWrap: 'balance' }}
            >
              Building Stronger Brands, Greater Reach, and Measurable Commercial Impact
            </h1>

            <p className="text-base sm:text-lg text-[#334155] leading-relaxed">
              ThinkLine Creatives was founded with a singular conviction: modern businesses deserve a
              growth partner that unites high-taste creative design, robust technology engineering, and
              performance marketing under one accountable roof.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Brand Story & Mission */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0a1c2f]">
                Our Philosophy
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0a1c2f]">
                Where Media, Marketing, and Technology Converge
              </h2>

              <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
                Too often, companies hire an agency for design, a separate contractor for development,
                and another firm for paid ads—resulting in fragmented positioning, finger-pointing, and
                squandered capital.
              </p>

              <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
                At ThinkLine Creatives, we collapse these silos. Our multidisciplinary specialists work
                synchronously—ensuring that every search strategy is backed by high-speed semantic code,
                every marketing campaign is driven by compelling creative assets, and every customer
                touchpoint is tracked with disciplined attribution.
              </p>

              <div className="pt-4 space-y-3 text-xs sm:text-sm text-slate-700">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0a1c2f]" />
                  <span>Based in Sawantwadi, Maharashtra with regional and global reach</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0a1c2f]" />
                  <span>Specialized focus in Hospitality, Retail, and Consumer Enterprises</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0a1c2f]" />
                  <span>Direct founder-led communication and rapid iteration cycles</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-slate-200 overflow-hidden shadow-sm p-2 bg-slate-50">
                <div className="rounded-xl overflow-hidden h-64 sm:h-80 w-full bg-slate-100">
                  <img
                    src="./founders.png"
                    alt="ThinkLine Creatives co-founders strategizing"
                    className="w-full h-full object-cover object-center"
                    loading="eager"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Why Ambitious Businesses Partner With Us (The 6 Core Pillars) */}
      <section className="py-16 sm:py-20 lg:py-28 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 sm:mb-16">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#0a1c2f] uppercase mb-3">
              <span className="w-6 h-[2px] bg-[#0a1c2f]" aria-hidden="true" />
              <span>Core Values</span>
              <span className="text-slate-300" aria-hidden="true">/</span>
              <span className="text-slate-500 font-normal">Our Standards</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0a1c2f] mb-4">
              Why Ambitious Businesses Partner With Us
            </h2>

            <p className="text-sm sm:text-base lg:text-lg text-[#334155] leading-relaxed">
              We operate with the financial discipline of owners and the creative passion of artists.
              These six non-negotiable principles govern every client collaboration.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 flex flex-col justify-between transition-all duration-200 hover:border-[#b4dffc] hover:shadow-sm"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-[#b4dffc]/30 flex items-center justify-center text-[#0a1c2f] mb-6">
                      <Icon className="w-6 h-6 text-[#0a1c2f]" />
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-[#0a1c2f] mb-1">
                      {pillar.title}
                    </h3>
                    <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-4">
                      {pillar.subtitle}
                    </p>

                    <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">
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

      {/* 4. Action Banner */}
      <section className="bg-slate-50 py-12 sm:py-16 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-[#0a1c2f]">
              Ready to learn how we can support your business?
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Explore our execution model or book an introductory strategic call with our team.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
            <Link
              to="/process"
              className="px-5 py-3 text-xs font-semibold text-[#0a1c2f] bg-white border border-slate-200 rounded-lg hover:border-[#0a1c2f] transition-all min-h-[44px] inline-flex items-center justify-center text-center"
            >
              Our Process
            </Link>
            <Link
              to="/contact"
              className="px-5 py-3 text-xs font-semibold text-white bg-[#0a1c2f] hover:bg-[#0f2843] rounded-lg transition-all min-h-[44px] inline-flex items-center justify-center text-center"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
