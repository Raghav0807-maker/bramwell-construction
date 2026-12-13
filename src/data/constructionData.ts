export type ProjectCategory = 'all' | 'commercial' | 'residential' | 'structural';

export type ProjectTypeOption =
  | 'Commercial Ground-Up'
  | 'Custom Residential'
  | 'Seismic & Structural Retrofit'
  | 'Tenant Improvement';

export interface ServiceItem {
  id: string;
  number: string;
  category: Exclude<ProjectCategory, 'all'>;
  projectType: ProjectTypeOption;
  title: string;
  summary: string;
  deliverables: string[];
  typicalTimeline: string;
  costRateRange: string;
  featuredSpan?: boolean;
}

export interface CompletedBuild {
  id: string;
  category: Exclude<ProjectCategory, 'all'>;
  title: string;
  location: string;
  year: string;
  areaSqFt: string;
  contractValue: string;
  deliveryOutcome: string;
  visualVariant: 'commercial' | 'residential' | 'structural';
  clientQuote: {
    text: string;
    author: string;
    role: string;
    organization: string;
  };
}

export interface FirmMetric {
  value: string;
  label: string;
  context: string;
}

export const FIRM_INFO = {
  name: 'Bramwell Construction',
  region: 'Portland, OR & Seattle, WA',
  license: 'OR CCB #218490 · WA BRAMWC*804K2',
  address: '740 NW Flanders St, Suite 400, Portland, OR 97209',
  phone: '(503) 555-0194',
  email: 'estimates@bramwellbuild.example',
  hours: 'Mon – Fri, 7:30 AM – 5:30 PM PT',
  turnaround: '48-Hour Preliminary Scope Response',
};

export const HERO_METRICS: FirmMetric[] = [
  {
    value: '142',
    label: 'Permitted Builds Delivered',
    context: 'Commercial & residential since 2011',
  },
  {
    value: '98.4%',
    label: 'On-Schedule Handover',
    context: 'Audited across 2020 – 2025 contracts',
  },
  {
    value: '₹420 Cr',
    label: 'Constructed Volume',
    context: 'Fixed-price & GMP contract delivery',
  },
  {
    value: '0.62',
    label: 'EMR Safety Rating',
    context: '38% below regional industry baseline',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'commercial-ground-up',
    number: '01.',
    category: 'commercial',
    projectType: 'Commercial Ground-Up',
    title: 'Commercial Ground-Up & Mass Timber',
    summary:
      'Turnkey delivery for mid-rise offices, medical clinics, and light industrial warehouses using steel frame and cross-laminated timber systems.',
    deliverables: [
      'Guaranteed Maximum Price (GMP) scheduling',
      'BIM clash detection & MEP coordination',
      'LEED Gold envelope & glazing assemblies',
    ],
    typicalTimeline: '10 – 18 months',
    costRateRange: '₹2,400 – ₹3,800 / sq ft',
    featuredSpan: true,
  },
  {
    id: 'custom-residential',
    number: '02.',
    category: 'residential',
    projectType: 'Custom Residential',
    title: 'Architectural Homes & Multi-Family',
    summary:
      'Precision site work, cast-in-place foundations, and envelope execution for architect-designed residences and infill townhome developments.',
    deliverables: [
      'Hillside shoring & deep pier foundations',
      'High-R thermal envelope & radiant slabs',
      'Weekly site cost-to-complete ledgers',
    ],
    typicalTimeline: '8 – 14 months',
    costRateRange: '₹2,800 – ₹4,600 / sq ft',
    featuredSpan: false,
  },
  {
    id: 'seismic-structural',
    number: '03.',
    category: 'structural',
    projectType: 'Seismic & Structural Retrofit',
    title: 'Seismic Retrofitting & Structural Upgrades',
    summary:
      'ASCE 41 structural strengthening for unreinforced masonry, historic timber warehouses, and active commercial facilities with minimal downtime.',
    deliverables: [
      'Eccentrically braced steel moment frames',
      'Carbon-fiber shear wall reinforcement',
      'Phased off-hours structural erection',
    ],
    typicalTimeline: '4 – 9 months',
    costRateRange: '₹1,100 – ₹2,000 / sq ft',
    featuredSpan: false,
  },
  {
    id: 'tenant-improvement',
    number: '04.',
    category: 'commercial',
    projectType: 'Tenant Improvement',
    title: 'Pre-Construction & Interior Fit-Outs',
    summary:
      'Early constructability reviews, subcontractor bid leveling, and fast-track commercial interior build-outs for laboratories and workplaces.',
    deliverables: [
      'Line-item value engineering matrices',
      'Acoustic partitioning & lab ventilation',
      'Permit expediting & code compliance',
    ],
    typicalTimeline: '8 – 16 weeks',
    costRateRange: '₹1,250 – ₹2,200 / sq ft',
    featuredSpan: true,
  },
];

export const COMPLETED_BUILDS: CompletedBuild[] = [
  {
    id: 'willamette-annex',
    category: 'commercial',
    title: 'Willamette Mass Timber Annex',
    location: 'Portland, OR',
    year: '2025',
    areaSqFt: '48,500 sq ft',
    contractValue: '₹14.2 Cr',
    deliveryOutcome: 'Delivered 11 days ahead of schedule with 1.2% contingency return',
    visualVariant: 'commercial',
    clientQuote: {
      text: 'Before breaking ground, Bramwell flagged three structural steel lead-time conflicts that saved us six weeks. Our tenant move-in happened ahead of our lease deadline without a single change-order surprise.',
      author: 'Hannah Takahashi',
      role: 'VP of Facilities',
      organization: 'Cascadia BioLabs',
    },
  },
  {
    id: 'council-crest-residence',
    category: 'residential',
    title: 'Council Crest Cantilever Residence',
    location: 'Portland, OR',
    year: '2024',
    areaSqFt: '4,200 sq ft',
    contractValue: '₹1.85 Cr',
    deliveryOutcome: 'Zero air-leakage blower-door failure · 0.58 ACH50 passive standard',
    visualVariant: 'residential',
    clientQuote: {
      text: 'Building on a 32-degree basalt slope required exact coordination between shoring engineers and concrete crews. Every weekly cost report matched our final closeout statement to the rupee.',
      author: 'David & Claire Lindholm',
      role: 'Homeowners',
      organization: 'Private Commission',
    },
  },
  {
    id: 'ballard-foundry-retrofit',
    category: 'structural',
    title: 'Ballard Maritime Foundry Seismic Retrofit',
    location: 'Seattle, WA',
    year: '2025',
    areaSqFt: '31,000 sq ft',
    contractValue: '₹4.65 Cr',
    deliveryOutcome: 'Full ASCE 41 Life-Safety compliance while 85% of floorplate stayed active',
    visualVariant: 'structural',
    clientQuote: {
      text: 'We could not shut down fabrication operations during the upgrade. Bramwell sequenced four steel collector frames across weekend windows and kept our production line running uninterrupted.',
      author: 'Marcus Okafor',
      role: 'Director of Operations',
      organization: 'Sound Marine Fabrication',
    },
  },
];

export const ESTIMATE_MULTIPLIERS: Record<
  ProjectTypeOption,
  { minPerSqFt: number; maxPerSqFt: number; leadTime: string; scopeNote: string }
> = {
  'Commercial Ground-Up': {
    minPerSqFt: 2400,
    maxPerSqFt: 3800,
    leadTime: '10 – 18 months construction + 8 weeks pre-construction',
    scopeNote: 'Includes site utilities, core & shell structure, MEP rough-in, and commissioning.',
  },
  'Custom Residential': {
    minPerSqFt: 2800,
    maxPerSqFt: 4600,
    leadTime: '8 – 14 months construction + 6 weeks permitting',
    scopeNote: 'Includes excavation, foundation, structural framing, architectural envelope, and interior finishes.',
  },
  'Seismic & Structural Retrofit': {
    minPerSqFt: 1100,
    maxPerSqFt: 2000,
    leadTime: '4 – 9 months phased execution',
    scopeNote: 'Includes selective demolition, structural steel/concrete strengthening, and finish restoration.',
  },
  'Tenant Improvement': {
    minPerSqFt: 1250,
    maxPerSqFt: 2200,
    leadTime: '8 – 16 weeks build-out',
    scopeNote: 'Includes interior partitions, HVAC distribution, lighting, and commercial finishes.',
  },
};

export const BUDGET_RANGES = [
  '₹25 Lakhs – ₹75 Lakhs',
  '₹75 Lakhs – ₹2 Crore',
  '₹2 Crore – ₹10 Crore',
  '₹10 Crore+',
] as const;

export const START_QUARTERS = [
  'Q1 2027 (Jan – Mar)',
  'Q2 2027 (Apr – Jun)',
  'Q3 2027 (Jul – Sep)',
  'Q4 2027 or Later',
] as const;
