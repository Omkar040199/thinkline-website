import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Lightbulb, Rocket, BarChart3, ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';

export const ProcessPage: React.FC = () => {
  const steps = [
    {
      number: '01',
      title: 'Discover',
      tagline: 'Deep-dive audit & commercial diagnostics',
      timing: 'Week 1 — Diagnostics',
      description:
        'We examine your existing organic visibility, Google Business Profiles, website architecture, audience demographics, and competitor advantages to locate uncaptured market opportunities.',
      inputs: [
        'Existing analytics, Google Search Console & GBP access',
        'Commercial revenue benchmarks & target customer profile',
        'Historical marketing spend and acquisition metrics',
      ],
      deliverables: [
        'Comprehensive 360° Digital Footprint Audit',
        'Competitor Positioning & Keyword Gap Matrix',
        'Conversion Friction & User Journey Diagnostic',
      ],
      icon: Compass,
    },
    {
      number: '02',
      title: 'Strategize',
      tagline: 'Precision blueprint & commercial KPIs',
      timing: 'Week 2 — Architecture',
      description:
        'We engineer a strategic growth roadmap tailored to your specific commercial objectives—defining core messaging, conversion pathways, content priorities, and targeted acquisition channels.',
      inputs: [
        'Discovery insights and gap opportunities',
        'Executive alignment on quarterly targets',
        'Budget allocation & channel prioritization',
      ],
      deliverables: [
        'Multi-Channel Growth Blueprint & Channel Sprints',
        'High-Intent Keyword & Topical Authority Map',
        'Clear Conversion KPIs, Milestones & Attribution Setup',
      ],
      icon: Lightbulb,
    },
    {
      number: '03',
      title: 'Execute',
      tagline: 'High-velocity design, code & campaign launch',
      timing: 'Weeks 3 to 6 — Deployment',
      description:
        'Our cross-functional team rolls out pristine creative design, modern web engineering, localized search dominance, and high-converting paid media campaigns with meticulous craftsmanship.',
      inputs: [
        'Approved strategic blueprints and brand assets',
        'Staging environments and tracking tag containers',
        'Creative copywriting and media schedules',
      ],
      deliverables: [
        'Bespoke Web Development & Core Web Vitals Optimization',
        'Google Business Profile Map Pack Dominance Workflows',
        'Paid Media Campaigns across Google Ads & Meta Channels',
      ],
      icon: Rocket,
    },
    {
      number: '04',
      title: 'Improve',
      tagline: 'Continuous telemetry, testing & market scale',
      timing: 'Ongoing — Optimization & Defense',
      description:
        'Growth is iterative. We continuously monitor live search performance, heatmaps, conversion rates, and ROAS—refining creative assets and compounding your digital market share.',
      inputs: [
        'Real-time user behavior, heatmaps and lead volume',
        'Weekly search algorithm indexing changes',
        'Ad spend efficiency & attribution data',
      ],
      deliverables: [
        'Transparent Weekly Telemetry & Attribution Reporting',
        'Conversion Rate Optimization (CRO) A/B Tests',
        'Continuous Keyword Expansion & Ranking Defense',
      ],
      icon: BarChart3,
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
              <span>Execution Model</span>
              <span className="text-slate-300" aria-hidden="true">/</span>
              <span className="text-slate-500 font-normal">Our Framework</span>
            </div>

            <h1
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0a1c2f] mb-6"
              style={{ textWrap: 'balance' }}
            >
              The 4-Stage Execution Model Engineered for Predictable Scale
            </h1>

            <p className="text-base sm:text-lg text-[#334155] leading-relaxed">
              We eliminate ambiguity through a phased, transparent framework. Every sprint has
              concrete inputs, agreed deliverables, and validated commercial milestones.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Detailed Steps List */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8 sm:space-y-12">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-6 sm:p-10 lg:p-12 transition-all hover:border-[#b4dffc] hover:shadow-xs"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
                    {/* Left: Step Identification */}
                    <div className="lg:col-span-4">
                      <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                        <span className="text-3xl sm:text-4xl font-bold font-mono text-[#0a1c2f]">
                          {step.number}
                        </span>
                        <div className="w-10 h-10 rounded-xl bg-[#b4dffc]/40 flex items-center justify-center text-[#0a1c2f]">
                          <Icon className="w-5 h-5 text-[#0a1c2f]" />
                        </div>
                      </div>

                      <h2 className="text-xl sm:text-2xl font-bold text-[#0a1c2f] mb-1">
                        {step.title}
                      </h2>
                      <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2 sm:mb-3">
                        {step.tagline}
                      </p>
                      <span className="inline-block text-[11px] sm:text-xs font-mono font-medium text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md mb-3 sm:mb-4">
                        {step.timing}
                      </span>
                      <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">
                        {step.description}
                      </p>
                    </div>

                    {/* Right: Inputs & Deliverables Grid (1 on mobile, 2 on tablet/desktop) */}
                    <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 bg-slate-50/70 p-5 sm:p-8 rounded-2xl border border-slate-100">
                      <div>
                        <h3 className="text-xs font-bold uppercase tracking-wider text-[#0a1c2f] mb-2.5 sm:mb-3">
                          Phase Inputs & Analysis
                        </h3>
                        <ul className="space-y-1.5 sm:space-y-2 text-xs text-slate-600">
                          {step.inputs.map((inp, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-1.5 shrink-0" />
                              <span>{inp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h3 className="text-xs font-bold uppercase tracking-wider text-[#0a1c2f] mb-2.5 sm:mb-3">
                          Concrete Deliverables
                        </h3>
                        <ul className="space-y-1.5 sm:space-y-2 text-xs text-slate-700 font-medium">
                          {step.deliverables.map((del, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#0a1c2f] mt-0.5 shrink-0" />
                              <span>{del}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Action Prompt */}
      <section className="bg-slate-50 py-16 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold text-[#0a1c2f]">
              Ready to begin Stage 01 with a complimentary diagnostic audit?
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              We evaluate your search visibility, competitor rankings, and technical foundations.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold text-white bg-[#0a1c2f] hover:bg-[#0f2843] rounded-lg shadow-sm transition-all whitespace-nowrap"
          >
            <span>Request Initial Diagnostic</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#b4dffc]" />
          </Link>
        </div>
      </section>
    </div>
  );
};
