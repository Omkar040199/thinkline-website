import { ClientCollaboration } from '../types.ts';
import resortImg from '../assets/images/resort_hospitality_1798548612431.jpg';
import diningImg from '../assets/images/dining_culinary_1798548612906.jpg';
import retailImg from '../assets/images/retail_lifestyle_1798548613606.jpg';

export const clientCollaborations: ClientCollaboration[] = [
  {
    name: 'Shilpgram Heritage Resort',
    category: 'Resort & Hospitality',
    description:
      'Engineered an end-to-end direct booking ecosystem, luxury hospitality storytelling, and dominant Google local search visibility across high-value tourist search corridors.',
    outcome: '+220% increase in direct commission-free reservations within 5 months',
    deliverables: [
      'Bespoke luxury resort digital flagship & room showcase',
      'Local SEO & Google Business Profile 3-pack dominance',
      'High-resolution visual content & social storytelling',
    ],
    imageSrc: resortImg,
    featured: true,
  },
  {
    name: 'Hotel Sayaji Restaurant',
    category: 'Dining & Hospitality',
    description:
      'Transformed digital presence and culinary visibility through hyper-local Google Maps optimization, menu discovery architecture, and local weekend dining campaigns.',
    outcome: 'Top-3 local map placement driving +185% increase in verified phone directions',
    deliverables: [
      'Google Maps local ranking & active review generation',
      'High-engagement culinary social media campaigns',
      'Digital interactive menu & seasonal event promotion',
    ],
    imageSrc: diningImg,
    featured: true,
  },
  {
    name: 'Ratnesh Premium',
    category: 'Hospitality',
    description:
      'Strategic digital repositioning and luxury guest acquisition for an elite hospitality brand, capturing high-yield corporate and leisure bookings through targeted performance campaigns.',
    outcome: '+195% increase in qualified weekend bookings and corporate inquiries',
    deliverables: [
      'Premium hospitality brand positioning & visual assets',
      'High-conversion landing page & inquiry funnel',
      'Targeted Meta & Google search acquisition campaigns',
    ],
    featured: true,
  },
  {
    name: 'Evom Retail',
    category: 'Retail & Lifestyle',
    description:
      'Omnichannel brand growth, digital catalog architecture, and geo-targeted social acquisition campaigns for a trendsetting retail and lifestyle brand.',
    outcome: '3.4x catalog reach expansion with sustained in-store footfall growth',
    deliverables: [
      'E-commerce & retail visual identity guidelines',
      'Omnichannel social media marketing & lookbooks',
      'Geo-fenced promotional campaigns for seasonal launches',
    ],
    imageSrc: retailImg,
    featured: true,
  },
];
