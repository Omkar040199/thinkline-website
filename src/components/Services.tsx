import React from 'react';
import {
  Search,
  MapPin,
  Layout,
  Palette,
  Share2,
  TrendingUp,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { ServiceItem } from '../types.ts';

interface ServicesProps {
  onSelectService: (serviceTitle: string) => void;
}

export const servicesData: ServiceItem[] = [
  {
    id: 'seo',
    title: 'Search Engine Optimization (Organic Visibility)',
    subtitle: 'Sustainable Search Authority & Inbound Demand',
    description:
      'Comprehensive on-page, off-page, and technical SEO architecture designed to capture high-intent organic demand, boost keyword rankings, and establish long-term digital authority.',
    deliverables: [
      'Technical SEO audits & core web vitals optimization',
      'High-intent commercial keyword clustering',
      'Content strategy & semantic search alignment',
      'Authoritative backlink profile development',
    ],
    metricsHighlight: '+160% organic traffic growth within 6 months',
    iconName: 'Search',
  },
  {
    id: 'local-seo',
    title: 'Local SEO & Google Business Profile Optimization',
    subtitle: 'Hyper-Local Map Pack Dominance & Footfall',
    description:
      'Targeted local visibility engineering for hospitality, retail, healthcare, and regional enterprises to dominate Google 3-Pack rankings, boost phone calls, and drive foot traffic.',
    deliverables: [
      'Google Business Profile (GBP) deep-verification & optimization',
      'Local citation hygiene & NAP consistency',
      'Automated review generation & reputation workflows',
      'Geo-targeted localized landing pages',
    ],
    metricsHighlight: 'Top-3 Google Maps placement for core local queries',
    iconName: 'MapPin',
  },
  {
    id: 'web-dev',
    title: 'Website Design & Development',
    subtitle: 'High-Performance, Mobile-First Digital Experiences',
    description:
      'Bespoke digital flagships built with semantic modern frameworks. Lightning-fast page speeds, intuitive mobile UX, and conversion-optimized architectures that turn visitors into paying clients.',
    deliverables: [
      'Custom responsive UI/UX design with Figma rigor',
      'Lightning-fast modern frontend (Vite, React, Tailwind)',
      'Conversion-rate focused landing pages & sales funnels',
      'WCAG AA accessible & search-engine indexable code',
    ],
    metricsHighlight: '< 1.2s load speeds with 99+ Core Web Vitals score',
    iconName: 'Layout',
  },
  {
    id: 'branding',
    title: 'Brand Strategy & Creative Design',
    subtitle: 'Distinctive Visual Identity Systems with Commercial Poise',
    description:
      'Strategic brand positioning, cohesive visual identities, typography, brand guidelines, and high-impact marketing collateral that command premium authority in crowded markets.',
    deliverables: [
      'Brand positioning, mission, voice & messaging guidelines',
      'Logomarks, design systems, color palettes & typography',
      'Marketing collateral, pitch decks & packaging design',
      'Omnichannel digital asset toolkits & templates',
    ],
    metricsHighlight: '100% bespoke corporate identity crafted for longevity',
    iconName: 'Palette',
  },
  {
    id: 'social-media',
    title: 'Social Media Marketing',
    subtitle: 'Authentic Engagement & Community-Driven Brand Equity',
    description:
      'Strategic organic social growth and narrative storytelling across Instagram, LinkedIn, and Facebook that builds genuine community trust and keeps your brand top-of-mind.',
    deliverables: [
      'Strategic monthly content calendar & narrative themes',
      'High-production visual assets, Reels & carousel storytelling',
      'Active community management & audience engagement',
      'Influencer collaborations & brand advocacy networks',
    ],
    metricsHighlight: '3.2x higher organic reach and qualified engagement',
    iconName: 'Share2',
  },
  {
    id: 'performance-marketing',
    title: 'Performance Marketing',
    subtitle: 'High-ROI Paid Acquisition & Precision Targeting',
    description:
      'Data-driven paid media campaigns across Google Ads, Meta Ads (Instagram/Facebook), and retargeting channels engineered for maximum return on ad spend (ROAS).',
    deliverables: [
      'Google Search, Display & Performance Max campaigns',
      'Targeted Meta Ads with creative testing frameworks',
      'Full-funnel retargeting & lead nurturing pipelines',
      'Real-time conversion tracking & transparent attribution',
    ],
    metricsHighlight: '3.8x to 5.2x average ROAS across active client campaigns',
    iconName: 'TrendingUp',
  },
];

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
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
    <section id="services" className="bg-white py-20 lg:py-28 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#0a1c2f] uppercase mb-3">
            <span className="w-6 h-[2px] bg-[#0a1c2f]" aria-hidden="true" />
            <span>Core Capabilities</span>
            <span className="text-slate-300" aria-hidden="true">/</span>
            <span className="text-slate-500 font-normal">What We Deliver</span>
          </div>

          <h2
            className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0a1c2f] mb-4"
            style={{ textWrap: 'balance' }}
          >
            Integrated Capabilities Built for Commercial Impact
          </h2>

          <p className="text-base sm:text-lg text-[#334155] leading-relaxed">
            From technical search foundations to high-touch digital products and precision paid media,
            we deploy disciplined capabilities engineered to accelerate revenue and brand resilience.
          </p>
        </div>

        {/* 6 Services Grid (Pure White surface, Light Azure highlights and subtle borders) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service, idx) => (
            <div
              key={service.id}
              className="group relative bg-white rounded-2xl border border-slate-200 p-8 flex flex-col justify-between transition-all duration-200 hover:border-[#b4dffc] hover:shadow-md"
            >
              <div>
                {/* Header of Card with Icon and Index */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-[#b4dffc]/30 flex items-center justify-center transition-colors group-hover:bg-[#b4dffc]/60">
                    {getIcon(service.iconName)}
                  </div>
                  <span className="text-xs font-mono font-medium text-slate-400">
                    0{idx + 1}
                  </span>
                </div>

                {/* Service Title */}
                <h3 className="text-xl font-bold text-[#0a1c2f] mb-2 group-hover:text-[#0f2843]">
                  {service.title}
                </h3>

                {/* Subtitle */}
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-4">
                  {service.subtitle}
                </p>

                {/* Description */}
                <p className="text-sm text-[#334155] leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Key Deliverables */}
                <div className="pt-4 border-t border-slate-100 mb-6">
                  <p className="text-xs font-bold text-[#0a1c2f] uppercase tracking-wider mb-3">
                    Key Deliverables
                  </p>
                  <ul className="space-y-2 text-xs text-slate-600">
                    {service.deliverables.map((item, dIdx) => (
                      <li key={dIdx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#0a1c2f] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Bottom Card Action */}
              <div className="pt-6 border-t border-slate-100 flex items-center justify-between mt-auto">
                <span className="text-[11px] font-medium text-slate-500">
                  {service.metricsHighlight}
                </span>

                <button
                  type="button"
                  onClick={() => onSelectService(service.title)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0a1c2f] hover:text-blue-900 focus:outline-none transition-colors"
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
  );
};
