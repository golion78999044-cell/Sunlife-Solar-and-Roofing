export const BUSINESS_INFO = {
  name: 'Sunlife Solar and Roofing',
  shortName: 'Sunlife',
  rating: '4.9',
  reviewCount: 34,
  address: '19800 MacArthur Blvd #300, Irvine, CA 92612',
  street: '19800 MacArthur Blvd #300',
  cityStateZip: 'Irvine, CA 92612, United States',
  phoneDisplay: '(949) 377-1451',
  phoneIntl: '+1 (949) 377-1451',
  phoneHref: 'tel:+19493771451',
  hoursShort: 'Mon–Sat: 7:00 AM – 6:00 PM',
  licenseNote: 'CA Licensed Solar & Roofing Contractor',
} as const;

export const GENERATED_IMAGES = {
  heroHome: '/src/assets/images/hero_irvine_solar_home_1797245918762.jpg',
  roofBefore: '/src/assets/images/roof_before_aging_1797245916793.jpg',
  roofAfter: '/src/assets/images/roof_after_solar_cool_1797245916755.jpg',
  batteryGarage: '/src/assets/images/solar_battery_garage_1797245917940.jpg',
  spanishTile: '/src/assets/images/spanish_tile_roof_1797245918131.jpg',
  standingSeam: '/src/assets/images/standing_seam_metal_roof_1797245919854.jpg',
} as const;

export interface ServiceTabSpec {
  id: 'solar_battery' | 'shingle_cool' | 'spanish_tile' | 'standing_seam';
  label: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  warranty: string;
  fireRating: string;
  title24Compliance: string;
  typicalTimeline: string;
  highlights: string[];
  idealFor: string;
}

export const SERVICE_TABS: ServiceTabSpec[] = [
  {
    id: 'solar_battery',
    label: 'Solar + Battery Backup',
    title: 'NEM 3.0 Optimized Solar & Whole-Home Storage',
    subtitle: 'Beat Southern California Edison 4 PM – 9 PM peak rates',
    description:
      'Engineered specifically for California Net Billing Tariff (NEM 3.0). We pair high-efficiency 415W all-black monocrystalline modules with smart LFP home backup batteries that store midday sunshine and automatically power your home during evening peak pricing and grid outages.',
    image: GENERATED_IMAGES.batteryGarage,
    imageAlt: 'Dual minimalist white home backup batteries and smart inverter mounted cleanly inside a modern California garage',
    warranty: '25-Year Panel & Workmanship',
    fireRating: 'UL 9540A / Class-A System',
    title24Compliance: 'Exceeds CA Solar Mandate',
    typicalTimeline: '1–2 Day Installation',
    highlights: [
      'Automatic peak-shaving dispatch from 4 PM to 9 PM SCE TOU windows',
      'Clean concealed conduit routing matched to Irvine HOA guidelines',
      'Seamless failover backup keeping refrigerators, Wi-Fi, and AC online',
      '30% Federal ITC tax credit eligible on both panels and battery storage',
    ],
    idealFor: 'Irvine & OC homeowners with monthly electric bills above $200 or EV charging.',
  },
  {
    id: 'shingle_cool',
    label: 'Architectural Cool Roofs',
    title: 'Class-A Architectural Shingle & Title 24 Cool Roofs',
    subtitle: 'Reflective granule technology built for inland OC heat',
    description:
      'We strip worn roofing down to the decking, inspect for dry rot, install high-temp self-adhered ice and water underlayment, and finish with California Title 24 cool-rated architectural shingles designed to resist Santa Ana wind uplift and wildfire embers.',
    image: GENERATED_IMAGES.roofAfter,
    imageAlt: 'Upgraded two-story Orange County residence with dark charcoal slate Title 24 cool roof and integrated black solar panels',
    warranty: '50-Year Material / 25-Year Labor',
    fireRating: 'Class-A Wildfire Rated',
    title24Compliance: 'Title 24 Part 6 Cool-Roof Certified',
    typicalTimeline: '2–3 Day Tear-Off & Install',
    highlights: [
      'Cool-roof granules lower attic temperatures by up to 20°F in summer',
      'Stainless-steel solar standoffs flashed simultaneously for zero leaks',
      '130 MPH wind-uplift fastening system built for coastal and canyon gusts',
      'Eligible for 15% combined package savings when bundled with solar',
    ],
    idealFor: 'Single-family homes in Irvine, Tustin, and Mission Viejo needing a roof before solar.',
  },
  {
    id: 'spanish_tile',
    label: 'Spanish & Concrete Tile',
    title: 'Classic Terracotta & Concrete Tile Roofing Systems',
    subtitle: 'Restore coastal curb appeal with modern waterproof underlayment',
    description:
      'Orange County tile roofs often look intact while the underlying felt has quietly degraded after 20–30 years. We offer full tile lift-and-relay restoration as well as brand-new concrete and Spanish barrel clay tiles paired with leak-proof tile-hook solar mounts.',
    image: GENERATED_IMAGES.spanishTile,
    imageAlt: 'Newport Beach Mediterranean home featuring newly installed terracotta Spanish barrel tile roof and low-profile black solar array',
    warranty: '25-Year Underlayment & Leak-Free',
    fireRating: 'Class-A Non-Combustible',
    title24Compliance: 'CRRC Cool-Tile Options Available',
    typicalTimeline: '3–5 Day Restoration / Install',
    highlights: [
      'Dual-layer synthetic or SBS modified bitumen underlayment for 30+ years',
      'Precision mortar matching for ridges, hips, and valley flashings',
      'Elevated bird-stop and ember-guard eave protection for hillside zones',
      'Color-matched replacement tiles sourced to match strict HOA palettes',
    ],
    idealFor: 'Newport Beach, Turtle Rock, Woodbridge, and Laguna Niguel tile estates.',
  },
  {
    id: 'standing_seam',
    label: 'Standing Seam Metal',
    title: 'Standing Seam Architectural Metal Cool Roofs',
    subtitle: 'Concealed-fastener durability with rail-less solar clamping',
    description:
      'Our cleanest modern architectural profile. Standing seam metal panels lock tightly with concealed fasteners and allow solar modules to clamp directly onto vertical seams — zero roof penetrations, effortless rain shedding, and exceptional coastal corrosion resistance.',
    image: GENERATED_IMAGES.standingSeam,
    imageAlt: 'Contemporary Laguna Niguel residence with matte-charcoal standing seam metal cool roof and flush frameless black solar panels',
    warranty: '40-Year Finish / 25-Year Labor',
    fireRating: 'Class-A Ember-Proof',
    title24Compliance: 'High SRI Cool-Metal Coatings',
    typicalTimeline: '4–6 Day Custom Fabrication',
    highlights: [
      'Non-penetrating S-5 seam clamps mount solar without drilling holes',
      'Kynar 500 PVDF finish resists salt air fading along the OC coast',
      'Recyclable steel and aluminum assemblies designed for 50+ year service',
      'Ultra-clean minimalist profile favored by modern custom architects',
    ],
    idealFor: 'Custom modern homes in Laguna Niguel, Corona del Mar, and Shady Canyon.',
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Free Satellite & Drone Roof Audit',
    duration: 'Day 1 · Same-Week Scheduling',
    description:
      'Our Irvine field specialist captures high-resolution drone imagery, attic ventilation photos, main electrical panel specs, and shading geometry — no high-pressure sales scripts.',
    deliverable: 'Full roof condition report + panel health check',
  },
  {
    number: '02',
    title: 'Custom NEM 3.0 Savings & Roof Proposal',
    duration: 'Within 48 Hours',
    description:
      'We analyze 12 months of your actual SCE or SDG&E hourly usage to model ideal solar kW sizing, battery storage dispatch, Title 24 roof options, and your 30% Federal ITC credit.',
    deliverable: 'Line-item USD quote + HOA submittal packet',
  },
  {
    number: '03',
    title: 'City of Irvine Permitting & 2-Day Installation',
    duration: 'Permits Handled In-House',
    description:
      'We manage engineering stamps, City of Irvine or local municipal permits, and HOA architectural approvals. Our dedicated crew installs your roof and solar array cleanly in days.',
    deliverable: 'Single-team roof & solar warranty coordination',
  },
  {
    number: '04',
    title: 'SCE Permission to Operate & 25-Year Warranty',
    duration: 'Final Inspection + PTO',
    description:
      'After passing city inspection, we submit utility interconnection paperwork for Permission to Operate (PTO), commission your monitoring app, and activate your 25-year coverage.',
    deliverable: 'Live energy tracking + 25-year workmanship coverage',
  },
];

export interface ProjectCaseStudy {
  id: string;
  title: string;
  neighborhood: string;
  city: string;
  category: 'Solar + Roof Bundle' | 'NEM 3.0 Battery Storage' | 'Tile & Shingle Replacement';
  image: string;
  systemKw: string;
  batteryStorage: string;
  annualSavings: string;
  completionTime: string;
  roofSystem: string;
  utility: string;
  summary: string;
  highlights: string[];
}

export const PORTFOLIO_PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'turtle-rock-bundle',
    title: 'Turtle Rock Modern Cool Roof & Solar Estate',
    neighborhood: 'Turtle Rock',
    city: 'Irvine, CA',
    category: 'Solar + Roof Bundle',
    image: GENERATED_IMAGES.heroHome,
    systemKw: '10.8 kW',
    batteryStorage: '27.0 kWh (2x LFP)',
    annualSavings: '$4,820 / yr',
    completionTime: '4 Days',
    roofSystem: 'Matte Charcoal Cool Roof + Flush Black Array',
    utility: 'SCE TOU-D-PRIME',
    summary:
      'Replaced a 26-year-old weathered roof alongside a 26-panel all-black array and dual backup batteries. Saved 15% by bundling roof and solar under a single City of Irvine permit.',
    highlights: [
      '91% annual SCE electricity offset including EV charger',
      'Full Irvine HOA architectural approval secured in 11 days',
      'Single 25-year penetration-free roof and solar warranty',
    ],
  },
  {
    id: 'woodbridge-solar-upgrade',
    title: 'Woodbridge Two-Story Slate Cool Roof Bundle',
    neighborhood: 'Woodbridge',
    city: 'Irvine, CA',
    category: 'Solar + Roof Bundle',
    image: GENERATED_IMAGES.roofAfter,
    systemKw: '8.7 kW',
    batteryStorage: '13.5 kWh (1x LFP)',
    annualSavings: '$3,940 / yr',
    completionTime: '3 Days',
    roofSystem: 'Title 24 Slate Profile Cool Tile',
    utility: 'SCE TOU-D-4-9PM',
    summary:
      'Upgraded a sun-bleached 1990s tile roof to dark slate cool tiles and flush monocrystalline solar. Dropped summer afternoon AC runtime while cutting monthly electric bills from $390 to $26.',
    highlights: [
      '21 all-black 415W panels split cleanly across south/west faces',
      'Attic peak temperature reduced 18°F via Title 24 cool tiles',
      'Passed City of Irvine final inspection on first walkthrough',
    ],
  },
  {
    id: 'newport-spanish-tile',
    title: 'Newport Beach Coastal Spanish Tile & Solar',
    neighborhood: 'Harbor View Hills',
    city: 'Newport Beach, CA',
    category: 'Tile & Shingle Replacement',
    image: GENERATED_IMAGES.spanishTile,
    systemKw: '9.5 kW',
    batteryStorage: '13.5 kWh (1x LFP)',
    annualSavings: '$4,290 / yr',
    completionTime: '5 Days',
    roofSystem: 'Class-A Terracotta Spanish Barrel Clay Tile',
    utility: 'SCE Coastal',
    summary:
      'Full tile tear-off with corrosion-resistant stainless flashing and marine-grade solar hooks tailored for salt-air longevity overlooking the Newport coast.',
    highlights: [
      'Dual-layer high-temp SBS waterproof underlayment installed',
      'Color-matched barrel clay tiles preserving Mediterranean style',
      'Low-profile bird-stop guards installed across all eaves',
    ],
  },
  {
    id: 'tustin-battery-garage',
    title: 'Tustin Ranch NEM 3.0 Dual Battery Retrofit',
    neighborhood: 'Tustin Ranch',
    city: 'Tustin, CA',
    category: 'NEM 3.0 Battery Storage',
    image: GENERATED_IMAGES.batteryGarage,
    systemKw: '7.9 kW',
    batteryStorage: '27.0 kWh (2x LFP)',
    annualSavings: '$3,610 / yr',
    completionTime: '1.5 Days',
    roofSystem: 'Existing Concrete Tile (Inspected & Flashed)',
    utility: 'SCE TOU-D-PRIME',
    summary:
      'Added dual wall-mounted LFP home backup batteries with concealed interior conduit to eliminate $340+ evening SCE peak bills and protect home office loads during PSPS shutoffs.',
    highlights: [
      'Clean matte-white installation along garage side wall',
      'Instant automatic failover tested under full HVAC load',
      'Captured 30% Federal ITC on complete storage expansion',
    ],
  },
  {
    id: 'laguna-metal-roof',
    title: 'Laguna Niguel Standing Seam Metal & Solar',
    neighborhood: 'Monarch Pointe',
    city: 'Laguna Niguel, CA',
    category: 'Tile & Shingle Replacement',
    image: GENERATED_IMAGES.standingSeam,
    systemKw: '11.6 kW',
    batteryStorage: '27.0 kWh (2x LFP)',
    annualSavings: '$5,180 / yr',
    completionTime: '6 Days',
    roofSystem: 'Kynar 500 Matte-Charcoal Standing Seam Metal',
    utility: 'SDG&E',
    summary:
      'Custom coastal architectural metal cool roof installed with zero-penetration vertical seam clamps supporting a frameless high-efficiency black solar array.',
    highlights: [
      'Zero holes drilled into the standing seam metal roof deck',
      'Class-A wildfire ember protection with enclosed metal soffits',
      'Offset 93% of SDG&E electricity usage including pool pump',
    ],
  },
  {
    id: 'northwood-storage-bundle',
    title: 'Northwood EV-Ready Solar + Battery System',
    neighborhood: 'Northwood',
    city: 'Irvine, CA',
    category: 'NEM 3.0 Battery Storage',
    image: GENERATED_IMAGES.roofAfter,
    systemKw: '9.1 kW',
    batteryStorage: '13.5 kWh (1x LFP)',
    annualSavings: '$4,080 / yr',
    completionTime: '2 Days',
    roofSystem: 'Concrete Tile Lift-and-Seal Under Array',
    utility: 'SCE TOU-D-PRIME',
    summary:
      'Designed around two commuter EVs and heavy summer cooling loads. Replaced aging underlayment beneath the solar array zone while wiring a clean garage Level-2 charging circuit.',
    highlights: [
      'Main electrical panel upgraded to 200A solar-ready busbar',
      'Midday excess solar automatically fills home battery before dusk',
      'Clean attic conduit run with zero visible exterior roof pipes',
    ],
  },
];

export interface ReviewItem {
  id: string;
  author: string;
  neighborhood: string;
  projectLabel: string;
  dateLabel: string;
  rating: number;
  quote: string;
  outcome: string;
}

export const VERIFIED_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'David & Sarah K.',
    neighborhood: 'Woodbridge, Irvine',
    projectLabel: 'Cool Roof + 9.1 kW Solar',
    dateLabel: '2 months ago',
    rating: 5,
    quote:
      'Our 1995 tile roof was leaking around a vent and our SCE bills hit $460 last July. Sunlife handled the Irvine HOA packet, replaced the entire roof, and mounted all-black panels in four clean days. Zero surprise charges.',
    outcome: 'Bill dropped from $460/mo to $24/mo',
  },
  {
    id: 'rev-2',
    author: 'Michelle T.',
    neighborhood: 'Newport Beach',
    projectLabel: 'Spanish Tile + Dual Battery',
    dateLabel: '3 months ago',
    rating: 5,
    quote:
      'The crew matched our terracotta barrel tiles perfectly and hid every single conduit pipe inside the garage wall. When our neighbor’s power flickered during last month’s wind event, our home never even blinked.',
    outcome: '90% annual SCE offset + backup peace of mind',
  },
  {
    id: 'rev-3',
    author: 'Robert H.',
    neighborhood: 'Tustin Ranch',
    projectLabel: 'NEM 3.0 Battery Retrofit',
    dateLabel: '4 months ago',
    rating: 5,
    quote:
      'Other solar companies pushed pushy 2-hour kitchen presentations. Sunlife sent drone photos, clear numbers showing how NEM 3.0 works with a battery, and finished the garage install in a single afternoon.',
    outcome: 'Eliminated 4 PM – 9 PM peak surcharges',
  },
  {
    id: 'rev-4',
    author: 'Jennifer & Kevin L.',
    neighborhood: 'Turtle Rock, Irvine',
    projectLabel: 'Roof + Solar 15% Bundle',
    dateLabel: '5 months ago',
    rating: 5,
    quote:
      'Having one contractor own both the roof warranty and the solar warranty made the entire decision easy. The site stayed spotless every evening at 5 PM and our attic is noticeably cooler.',
    outcome: 'Saved $7,200 bundling roof and solar',
  },
];

export interface OcServiceArea {
  city: string;
  neighborhoods: string[];
  zipCodes: string;
  utility: string;
  permittingNote: string;
}

export const OC_SERVICE_AREAS: OcServiceArea[] = [
  {
    city: 'Irvine',
    neighborhoods: ['Turtle Rock', 'Woodbridge', 'Northwood', 'Great Park', 'Orchard Hills', 'Westpark'],
    zipCodes: '92602 – 92620',
    utility: 'SCE',
    permittingNote: 'Same-week drone audits · Full HOA architectural submittals included',
  },
  {
    city: 'Newport Beach',
    neighborhoods: ['Harbor View Hills', 'Corona del Mar', 'Newport Coast', 'Eastbluff', 'Balboa Peninsula'],
    zipCodes: '92625, 92660, 92663',
    utility: 'SCE',
    permittingNote: 'Coastal salt-air stainless flashing & Kynar 500 cool-metal specs',
  },
  {
    city: 'Tustin',
    neighborhoods: ['Tustin Ranch', 'Old Town Tustin', 'Tustin Legacy', 'Cowan Heights'],
    zipCodes: '92780, 92782',
    utility: 'SCE',
    permittingNote: 'Expedited solar + battery permitting and tile lift-and-relay',
  },
  {
    city: 'Costa Mesa',
    neighborhoods: ['Mesa Verde', 'Eastside Costa Mesa', 'South Coast Metro', 'College Park'],
    zipCodes: '92626, 92627',
    utility: 'SCE',
    permittingNote: 'Class-A shingle cool roofs & 200A main electrical panel upgrades',
  },
  {
    city: 'Laguna Niguel & Aliso Viejo',
    neighborhoods: ['Monarch Pointe', 'Bear Brand', 'Niguel Summit', 'Glenwood'],
    zipCodes: '92656, 92677',
    utility: 'SDG&E / SCE',
    permittingNote: 'High-fire-severity zone ember-resistant eave & ridge compliance',
  },
  {
    city: 'Mission Viejo & Lake Forest',
    neighborhoods: ['Painted Trails', 'Casta del Sol', 'Foothill Ranch', 'Portola Hills'],
    zipCodes: '92610, 92630, 92691, 92692',
    utility: 'SCE / SDG&E',
    permittingNote: 'Title 24 reflective tile & shingle upgrades for inland peak heat',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Do solar panels still make financial sense under California NEM 3.0?',
    answer:
      'Yes — when paired with home battery storage. Under NEM 3.0, utility export rates during midday are lower, while evening electricity from 4 PM to 9 PM is very expensive. Storing your daytime sunshine in a battery and discharging it in the evening typically restores 85%–92% bill offset and locks in strong 25-year savings.',
  },
  {
    question: 'How does the 30% Federal ITC Solar Tax Credit work?',
    answer:
      'Homeowners who purchase or finance their solar panel and home battery system qualify for a dollar-for-dollar federal tax credit equal to 30% of the eligible system cost (consult your tax advisor for eligibility). For a typical $36,000 solar + battery package in Irvine, that reduces your net federal tax bill by roughly $10,800.',
  },
  {
    question: 'Will my Irvine or Orange County HOA approve black solar panels and a new roof?',
    answer:
      'California Civil Code Section 714 protects homeowners’ right to install solar energy systems. Our team handles the complete HOA architectural application packet — including panel layout drawings, conduit routing photos, and matching roof tile/shingle samples — so approval is straightforward.',
  },
  {
    question: 'Why should I replace or restore my roof before installing solar panels?',
    answer:
      'Solar panels are built to last 25–30+ years. If your existing tile underlayment or shingles have fewer than 12–15 years of life remaining, bundling your roof and solar together saves you the $4,000–$7,000 cost of removing and reinstalling panels later — plus unlocks our 15% combined Roof + Solar Bundle discount and a single unified warranty.',
  },
  {
    question: 'Are your roofing systems rated for Southern California wildfire zones and Title 24?',
    answer:
      'Every roof we install carries a Class-A fire rating (the highest wildfire resistance rating available) and meets or exceeds California Title 24 Part 6 cool-roof solar reflectance requirements, lowering attic heat gain during hot Orange County summers.',
  },
  {
    question: 'What happens during the free drone roof audit starting at 7:00 AM?',
    answer:
      'A licensed Sunlife field specialist visits your home during your chosen 2-hour window (starting as early as 7:00 AM Mon–Sat), flies a quiet drone to inspect tiles/shingles and shading without walking fragile tiles, checks your main electrical panel capacity, and leaves you with clear photo documentation and zero sales pressure.',
  },
];
