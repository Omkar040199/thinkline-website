import React from 'react';
import { Compass, Lightbulb, Rocket, BarChart3, ArrowRight } from 'lucide-react';

export const Process: React.FC = () => {
  const steps = [
    {
      number: '01',
      title: 'Discover',
      tagline: 'Deep-dive audit & commercial diagnostics',
      description:
        'We examine your existing organic visibility, Google Business Profiles, website architecture, audience demographics, and competitor advantages to locate uncaptured market opportunities.',
      highlights: [
        'Complete digital footprint & technical SEO audit',
        'Competitor positioning & keyword gap analysis',
        'Customer journey & friction evaluation',
      ],
      icon: Compass,
    },
    {
      number: '02',
      title: 'Strategize',
      tagline: 'Precision blueprint & commercial KPIs',
      description:
        'We engineer a strategic growth roadmap tailored to your specific commercial objectives—defining core messaging, conversion pathways, content priorities, and targeted acquisition channels.',
      highlights: [
        'Comprehensive multi-channel growth architecture',
        'High-intent keyword clustering & topical authority map',
        'Measurable milestones & baseline KPI setup',
      ],
      icon: Lightbulb,
    },
    {
      number: '03',
      title: 'Execute',
      tagline: 'High-velocity design, code & campaign launch',
      description:
        'Our cross-functional team rolls out pristine creative design, modern web engineering, localized search dominance, and high-converting paid media campaigns with meticulous craftsmanship.',
      highlights: [
        'Bespoke web development & Core Web Vitals optimization',
        'GBP local pack dominance & review acceleration',
        'Compelling multi-platform brand creative & paid ads',
      ],
      icon: Rocket,
    },
    {
      number: '04',
      title: 'Improve',
      tagline: 'Continuous telemetry, testing & market scale',
      description:
        'Growth is iterative. We continuously monitor live search performance, heatmaps, conversion rates, and ROAS—refining creative assets and compounding your digital market share.',
      highlights: [
        'Transparent weekly telemetry & attribution reporting',
        'Conversion rate optimization (CRO) A/B testing',
        'Continuous keyword expansion & organic ranking defense',
      ],
      icon: BarChart3,
    },
  ];

  return (
    <section id="process" className="bg-white py-20 lg:py-28 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#0a1c2f] uppercase mb-3">
            <span className="w-6 h-[2px] bg-[#0a1c2f]" aria-hidden="true" />
            <span>Execution Model</span>
            <span className="text-slate-300" aria-hidden="true">/</span>
            <span className="text-slate-500 font-normal">How We Work</span>
          </div>

          <h2
            className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0a1c2f] mb-4"
            style={{ textWrap: 'balance' }}
          >
            A Rigorous 4-Step Framework Engineered for Repeatable Growth
          </h2>

          <p className="text-base sm:text-lg text-[#334155] leading-relaxed">
            We reject guesswork and vanity metrics. Our delivery follows a disciplined,
            transparent execution framework designed to deliver measurable commercial returns.
          </p>
        </div>

        {/* 4 Process Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="group relative bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between transition-all duration-200 hover:border-[#b4dffc] hover:shadow-sm"
              >
                <div>
                  {/* Step Top Bar */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-10 h-10 rounded-xl bg-[#b4dffc]/40 flex items-center justify-center text-[#0a1c2f] transition-transform group-hover:scale-105">
                      <Icon className="w-5 h-5 text-[#0a1c2f]" />
                    </div>
                    <span className="text-2xl font-bold tracking-tight font-mono text-[#0a1c2f]/20 group-hover:text-[#0a1c2f]/40 transition-colors">
                      {step.number}
                    </span>
                  </div>

                  {/* Title & Tagline */}
                  <h3 className="text-xl font-bold text-[#0a1c2f] mb-1">
                    {step.title}
                  </h3>
                  <p className="text-xs font-medium text-slate-500 mb-4">
                    {step.tagline}
                  </p>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-[#334155] leading-relaxed mb-5">
                    {step.description}
                  </p>
                </div>

                {/* Highlights List */}
                <div className="pt-4 border-t border-slate-100 mt-auto">
                  <ul className="space-y-1.5 text-xs text-slate-600">
                    {step.highlights.map((item, hIdx) => (
                      <li key={hIdx} className="flex items-start gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#0a1c2f] mt-1.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Action Prompt */}
        <div className="mt-12 p-6 rounded-2xl bg-slate-50 border border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-[#0a1c2f]">
              Ready to begin Step 01 with a complimentary digital diagnostics review?
            </p>
            <p className="text-xs text-slate-500 mt-0.5">
              We analyze your organic rankings, local visibility, and site speed with actionable feedback.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#0a1c2f] hover:bg-[#0f2843] rounded-lg shadow-sm transition-all whitespace-nowrap shrink-0"
          >
            <span>Request Initial Diagnostic</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#b4dffc]" />
          </a>
        </div>
      </div>
    </section>
  );
};
