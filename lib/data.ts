import bakuHeroSkyline from '@/src/assets/images/baku_hero_skyline_1797053315453.jpg';
import bakuHeroVilla from '@/src/assets/images/baku_hero_villa_1797053315965.jpg';
import bakuHeroOldcity from '@/src/assets/images/baku_hero_oldcity_1797053317259.jpg';
import bakuBusiness from '@/src/assets/images/baku_opportunity_business_1797053316528.jpg';
import bakuGreenhouse from '@/src/assets/images/baku_opportunity_greenhouse_1797053317463.jpg';
import bakuTransport from '@/src/assets/images/baku_opportunity_transport_1797053316292.jpg';

export const GOLDMINE_LOGO_SRC = '/assets/aistudio/logo-full_93fab890.png';

export const TEAM_MEMBERS = [
  {
    name: 'Sarfraz Ahmed Gondal',
    role: 'Founder & Chairman',
    image: '/assets/team/sarfraz.png',
  },
  {
    name: 'Shahnawaz Ahmed Gondal',
    role: 'Director of Land & Development',
    image: '/assets/team/shahnawaz.png',
  },
  {
    name: 'Mishal Anwar',
    role: 'Head of Legal Affairs',
    image: '/assets/team/mishal.png',
  },
  {
    name: 'Sheikh Muhammad Waseem',
    role: 'Director of Coordination & Sales',
    image: '/assets/team/waseem.png',
  },
  {
    name: 'Shahryar Ahmad',
    role: 'Director of Finance',
    image: '/assets/team/shahryar.png',
  },
  {
    name: 'Aryan Ahmed',
    role: 'Director of Overseas Coordination',
    image: '/assets/team/aryan.png',
  },
  {
    name: 'Syed Masood Rizvi',
    role: 'Director of Marketing',
    image: '/assets/team/masood.png',
  },
];

export interface HeroSlide {
  id: number;
  image: string;
  objectPosition: string;
  titleLines: string[];
  isTwoLine?: boolean;
  captionTitle: string;
  captionDesc: string;
  thumbLabel: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 0,
    image: bakuHeroSkyline.src,
    objectPosition: 'center 58%',
    titleLines: ['WELCOME TO BAKU'],
    isTwoLine: false,
    captionTitle: 'Invest in Baku',
    captionDesc:
      'Your gateway to business, real estate, agriculture and transport in Azerbaijan with Goldmine Developers.',
    thumbLabel: 'Baku Skyline',
  },
  {
    id: 1,
    image: bakuHeroVilla.src,
    objectPosition: 'center 55%',
    titleLines: ['OWN YOUR FUTURE'],
    isTwoLine: false,
    captionTitle: 'Own a Villa',
    captionDesc:
      'Caspian-view villas, residential plots and bespoke residences selected for lifestyle and rental yield.',
    thumbLabel: 'Caspian Villas',
  },
  {
    id: 2,
    image: bakuHeroOldcity.src,
    objectPosition: 'center 42%',
    titleLines: ['BUILD. INVEST.', 'GROW.'],
    isTwoLine: true,
    captionTitle: 'Explore Azerbaijan',
    captionDesc:
      'Structured opportunities across Port Baku business setup, Shirvan greenhouses and executive transport.',
    thumbLabel: 'Old City Baku',
  },
];

// Right rail thumbnails ordered top -> bottom, matching slides 3 (top), 2 (middle), 1 (bottom)
export const RAIL_THUMB_ORDER = [2, 1, 0] as const;

export type OpportunityCategory = 'All' | 'Business' | 'Real Estate' | 'Agriculture' | 'Transport';

export interface OpportunityItem {
  id: string;
  indexLabel: string;
  name: string;
  area: string;
  category: Exclude<OpportunityCategory, 'All'>;
  priceLabel: string;
  priceUnit: string;
  rating: string;
  reviewCount: number;
  image: string;
  objectPosition?: string;
  gallery: string[];
  summary: string;
  detailDescription: string;
  advisorName: string;
  highlights: {
    label: string;
    detail: string;
    icon: 'building' | 'shield' | 'file' | 'landmark' | 'compass' | 'headphones';
  }[];
  minInvestment: string;
}

export const OPPORTUNITIES: OpportunityItem[] = [
  {
    id: 'own-your-business',
    indexLabel: '01',
    name: 'Own Your Business',
    area: 'Port Baku, Azerbaijan',
    category: 'Business',
    priceLabel: '$15,000',
    priceUnit: '/setup',
    rating: '4.9',
    reviewCount: 142,
    image: bakuBusiness.src,
    objectPosition: 'center center',
    gallery: [bakuBusiness.src, bakuHeroSkyline.src, bakuHeroOldcity.src],
    summary:
      'Establish your own company in Azerbaijan with assistance covering business consultation, company registration, corporate banking and applicable TRC processes.',
    detailDescription:
      'Launch a legally structured LLC or subsidiary in Baku with coordinated guidance from Goldmine Developers. Our local team manages corporate registry filings, tax registration, corporate bank account onboarding, and Temporary Residence Card (TRC) advisory so you can operate commercially from day one.',
    advisorName: 'Sarfraz Ahmed Gondal · Goldmine Group of Companies',
    minInvestment: 'From $15,000 Setup Capital',
    highlights: [
      { label: 'Company Registration', detail: 'Full LLC charter & tax ID', icon: 'building' },
      { label: 'Corporate Banking', detail: 'Multi-currency account support', icon: 'landmark' },
      { label: 'TRC Advisory', detail: 'Residency documentation guidance', icon: 'file' },
      { label: 'Legal Governance', detail: 'Clear contractual structure', icon: 'shield' },
      { label: 'Baku Local Desk', detail: 'Dedicated bilingual coordination', icon: 'compass' },
      { label: 'Ongoing Compliance', detail: 'Accounting & operational support', icon: 'headphones' },
    ],
  },
  {
    id: 'own-a-villa',
    indexLabel: '02',
    name: 'Own a Villa',
    area: 'Bilgah Coast, Baku',
    category: 'Real Estate',
    priceLabel: '$420,000',
    priceUnit: '/villa',
    rating: '4.9',
    reviewCount: 118,
    image: bakuHeroVilla.src,
    objectPosition: 'center center',
    gallery: [bakuHeroVilla.src, bakuHeroSkyline.src, bakuBusiness.src],
    summary:
      'Explore villa and plot opportunities in Azerbaijan for personal use, long-term investment or potential rental income.',
    detailDescription:
      'Acquire architectural limestone villas and prime land plots along Baku’s Caspian coastline and green residential districts. Ideal for family residence, executive retreats, or managed long-term and seasonal rental yields backed by verified title deeds (Kupcha).',
    advisorName: 'Goldmine Real Estate Desk',
    minInvestment: 'Villas & Plots from $180,000',
    highlights: [
      { label: 'Verified Title Deeds', detail: 'Clear ownership documentation', icon: 'file' },
      { label: 'Caspian Proximity', detail: 'Prime coastal & suburban belts', icon: 'compass' },
      { label: 'Rental Management', detail: 'Optional yield coordination', icon: 'building' },
      { label: 'Structured Contracts', detail: 'Transparent milestone escrow', icon: 'shield' },
      { label: 'Banking Guidance', detail: 'Cross-border settlement support', icon: 'landmark' },
      { label: 'Site Inspection', detail: 'Hosted Baku viewing tours', icon: 'headphones' },
    ],
  },
  {
    id: 'green-house-baku-shirvan',
    indexLabel: '03',
    name: 'Green House Baku — Shirvan',
    area: 'Shirvan Region, Azerbaijan',
    category: 'Agriculture',
    priceLabel: '50,000 AZN',
    priceUnit: '/0.5 acre share',
    rating: '4.8',
    reviewCount: 112,
    image: bakuGreenhouse.src,
    objectPosition: 'center center',
    gallery: [bakuGreenhouse.src, bakuHeroOldcity.src, bakuBusiness.src],
    summary:
      'Participate in Green House Baku — Shirvan through a 0.5-acre investor share from 50,000 AZN or full commercial greenhouse parcels.',
    detailDescription:
      'Green House Baku — Shirvan is a structured agricultural investment project built around fertile land, climate-controlled hydroponic production, and regional market sales. Enter via an accessible 0.5-acre investor share starting from 50,000 AZN or acquire full-scale greenhouse bays with turnkey agronomy management.',
    advisorName: 'Shirvan Agrotech Operations',
    minInvestment: '0.5 Acre Shares from 50,000 AZN · Full Parcels Available',
    highlights: [
      { label: '0.5 Acre & Full Parcels', detail: 'Flexible greenhouse ownership', icon: 'building' },
      { label: 'Managed Agronomy', detail: 'Turnkey cultivation & staff', icon: 'compass' },
      { label: 'Market Offtake', detail: 'Domestic & export distribution', icon: 'landmark' },
      { label: 'Clear Accounting', detail: 'Quarterly harvest reporting', icon: 'file' },
      { label: 'Land Security', detail: 'Registered agricultural lease', icon: 'shield' },
      { label: 'Investor Visits', detail: 'Scheduled Shirvan site tours', icon: 'headphones' },
    ],
  },
  {
    id: 'invest-in-transport',
    indexLabel: '04',
    name: 'Invest in Transport',
    area: 'Baku Boulevard & Airport',
    category: 'Transport',
    priceLabel: '$28,000',
    priceUnit: '/vehicle',
    rating: '4.8',
    reviewCount: 109,
    image: bakuTransport.src,
    objectPosition: 'center center',
    gallery: [bakuTransport.src, bakuHeroSkyline.src, bakuBusiness.src],
    summary:
      'Invest in vehicles and participate in rental and ride-hailing operations through an agreed operating model.',
    detailDescription:
      'Deploy executive and commercial sedans into Baku’s fast-growing hospitality, corporate transfer, and ride-hailing ecosystem. Vehicles are registered, insured, dispatched, and maintained under a clear operating contract with predictable fleet oversight.',
    advisorName: 'Baku Mobility & Fleet Desk',
    minInvestment: 'From $28,000 per Fleet Unit',
    highlights: [
      { label: 'Fleet Registration', detail: 'Commercial licensing handled', icon: 'file' },
      { label: 'Ride-Hailing & Rental', detail: 'Dual revenue dispatch model', icon: 'compass' },
      { label: 'Maintenance Care', detail: 'Scheduled servicing & GPS', icon: 'shield' },
      { label: 'Corporate Transfers', detail: 'Airport & executive bookings', icon: 'building' },
      { label: 'Settlement Tracking', detail: 'Monthly operational ledger', icon: 'landmark' },
      { label: '24/7 Fleet Ops', detail: 'Local Baku dispatch team', icon: 'headphones' },
    ],
  },
  {
    id: 'caspian-boulevard-residences',
    indexLabel: '05',
    name: 'Flame Towers Skyline Suite',
    area: 'Sabail District, Baku',
    category: 'Real Estate',
    priceLabel: '$295,000',
    priceUnit: '/residence',
    rating: '4.9',
    reviewCount: 74,
    image: bakuHeroSkyline.src,
    objectPosition: 'center 52%',
    gallery: [bakuHeroSkyline.src, bakuHeroVilla.src, bakuBusiness.src],
    summary:
      'Panoramic Caspian-facing apartments in central Baku suited for executive living and high-demand corporate leasing.',
    detailDescription:
      'Positioned overlooking Baku Boulevard and the Flame Towers, these turn-key residences combine prestige urban living with strong expatriate and diplomatic rental demand. Goldmine Developers handles inspection, legal due diligence, and handover.',
    advisorName: 'Goldmine Real Estate Desk',
    minInvestment: 'Turn-Key Units from $295,000',
    highlights: [
      { label: 'Prime Sabail Address', detail: 'Walking distance to Boulevard', icon: 'compass' },
      { label: 'Corporate Demand', detail: 'Strong executive lease profile', icon: 'building' },
      { label: 'Legal Verification', detail: 'Notarized deed transfer', icon: 'file' },
      { label: 'Bank Integration', detail: 'Compliant payment channels', icon: 'landmark' },
      { label: 'Asset Protection', detail: 'Insured property management', icon: 'shield' },
      { label: 'Concierge Handover', detail: 'Furnishing & utility setup', icon: 'headphones' },
    ],
  },
  {
    id: 'icherisheher-heritage-asset',
    indexLabel: '06',
    name: 'Old City Boutique Asset',
    area: 'Icherisheher, Baku',
    category: 'Real Estate',
    priceLabel: '$350,000',
    priceUnit: '/asset',
    rating: '4.8',
    reviewCount: 63,
    image: bakuHeroOldcity.src,
    objectPosition: 'center 45%',
    gallery: [bakuHeroOldcity.src, bakuHeroVilla.src, bakuHeroSkyline.src],
    summary:
      'Rare sandstone hospitality and boutique commercial assets near Baku’s UNESCO-listed Old City.',
    detailDescription:
      'Invest in timeless Icherisheher sandstone architecture adapted for boutique hospitality, private offices, or curated short-stay suites. Benefit from Azerbaijan’s year-round cultural tourism and heritage prestige.',
    advisorName: 'Goldmine Heritage Advisory',
    minInvestment: 'Boutique Assets from $350,000',
    highlights: [
      { label: 'Heritage District', detail: 'UNESCO Old City proximity', icon: 'compass' },
      { label: 'Hospitality Ready', detail: 'High-occupancy tourist zone', icon: 'building' },
      { label: 'Clear Title Review', detail: 'Full municipal clearance', icon: 'file' },
      { label: 'Structured Setup', detail: 'Entity & licensing alignment', icon: 'shield' },
      { label: 'Tax Advisory', detail: 'Optimized holding structure', icon: 'landmark' },
      { label: 'Local Stewardship', detail: 'Baku renovation & ops team', icon: 'headphones' },
    ],
  },
  {
    id: 'gold-mine-corporate-hq',
    indexLabel: '07',
    name: 'Corporate Banking & TRC',
    area: 'Nizami Business Core, Baku',
    category: 'Business',
    priceLabel: '$8,500',
    priceUnit: '/package',
    rating: '4.9',
    reviewCount: 164,
    image: bakuBusiness.src,
    objectPosition: '25% 45%',
    gallery: [bakuBusiness.src, bakuTransport.src, bakuHeroSkyline.src],
    summary:
      'End-to-end corporate registration, banking coordination, and investor residency pathways in Azerbaijan.',
    detailDescription:
      'Designed for international founders and family offices expanding into the Caucasus corridor. We coordinate notary powers, ASAN business filings, corporate bank onboarding, office lease compliance, and applicable TRC applications.',
    advisorName: 'Goldmine Corporate Desk',
    minInvestment: 'Advisory Package from $8,500',
    highlights: [
      { label: 'ASAN & Tax Filing', detail: 'Fast-track entity setup', icon: 'file' },
      { label: 'Banking Liaison', detail: 'Tier-1 Azerbaijan banks', icon: 'landmark' },
      { label: 'TRC Processing', detail: 'Residency compliance support', icon: 'shield' },
      { label: 'Registered Address', detail: 'Central Baku business suite', icon: 'building' },
      { label: 'Cross-Border Desk', detail: 'Pakistan & Azerbaijan offices', icon: 'compass' },
      { label: 'Dedicated Advisor', detail: 'Direct partner guidance', icon: 'headphones' },
    ],
  },
  {
    id: 'white-city-commercial-suite',
    indexLabel: '08',
    name: 'White City Commercial Suite',
    area: 'Baku White City, Azerbaijan',
    category: 'Real Estate',
    priceLabel: '$240,000',
    priceUnit: '/suite',
    rating: '4.9',
    reviewCount: 82,
    image: bakuBusiness.src,
    objectPosition: '75% 42%',
    gallery: [bakuBusiness.src, bakuHeroVilla.src, bakuHeroSkyline.src],
    summary:
      'Modern commercial offices and street-level retail spaces in Baku’s master-planned White City district.',
    detailDescription:
      'Acquire prime commercial units in Baku White City designed for corporate offices, retail showrooms, or long-term commercial tenancy along the growing Caspian business corridor.',
    advisorName: 'Goldmine Commercial Desk',
    minInvestment: 'Commercial Units from $240,000',
    highlights: [
      { label: 'Master-Planned Hub', detail: 'High-footfall retail corridor', icon: 'building' },
      { label: 'Verified Title Deed', detail: 'Full Kupcha transfer support', icon: 'file' },
      { label: 'Corporate Leasing', detail: 'Strong commercial tenant demand', icon: 'landmark' },
      { label: 'Escrow Protection', detail: 'Structured milestone contracts', icon: 'shield' },
      { label: 'Central Boulevard', detail: 'Direct Port Baku access', icon: 'compass' },
      { label: 'Asset Management', detail: 'Turnkey Baku coordination', icon: 'headphones' },
    ],
  },
];

export const WHY_INVEST_PILLARS = [
  {
    title: 'One Platform',
    description: 'Multiple business and investment opportunities under one coordinated platform.',
  },
  {
    title: 'Local Coordination',
    description: 'On-ground support and regulatory coordination for investors operating in Azerbaijan.',
  },
  {
    title: 'End-to-End Support',
    description: 'From initial consultation to legal setup and active operations according to your selected service.',
  },
  {
    title: 'Structured Approach',
    description: 'Clear investment structures, defined responsibilities, and transparent contractual arrangements.',
  },
  {
    title: 'International Vision',
    description: 'Azerbaijan is part of the broader international expansion of Gold Mine Group.',
  },
];

export const INVESTMENT_JOURNEY_STEPS = [
  { num: '01', title: 'Consult', desc: 'Tell us about your objectives, investment budget and preferred sector.' },
  { num: '02', title: 'Explore', desc: 'Review the available business, real estate, agricultural and transport opportunities.' },
  { num: '03', title: 'Select', desc: 'Choose the opportunity that aligns with your capital and timeline.' },
  { num: '04', title: 'Verify', desc: 'Review ownership structures, documentation, costs, responsibilities and requirements.' },
  { num: '05', title: 'Invest', desc: 'Complete the investment through the agreed legal and contractual structure.' },
  { num: '06', title: 'Set Up', desc: 'Develop and establish the selected business, property or project in Azerbaijan.' },
  { num: '07', title: 'Operate', desc: 'Begin commercial or operational activities with local coordination.' },
  { num: '08', title: 'Grow', desc: 'Work toward long-term performance and sustainable portfolio growth.' },
];

export const OFFICE_LOCATIONS = [
  {
    city: 'Baku Office',
    label: 'Azerbaijan Operations',
    phone: '+994 517 860 786',
    address: 'Goldmine Developer, Amey Business Center, 5th Floor, 8-Nov-Ave, Baku 1025, Azerbaijan',
  },
  {
    city: 'Islamabad Office',
    label: 'Pakistan Headquarters',
    phone: '+92 333 010 5100',
    address: 'Plot No. 3 & 4, Near Kiani House, Opposite Attock Petrol Pump, DHA Phase 2, GT Road, Islamabad',
  },
  {
    city: 'Karachi Regional Office',
    label: 'Regional & Sales Offices',
    phone: '',
    address: 'Anum Classic, A Block, 2nd Floor, Office 203-A & Office A-13 Econ Plaza, Main Shahrah-e-Faisal, Karachi',
  },
];

export const REVIEW_AVATARS = [
  bakuHeroOldcity.src,
  bakuHeroSkyline.src,
  bakuBusiness.src,
];
