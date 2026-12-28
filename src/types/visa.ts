export type VisaEase = 'visa-free' | 'voa' | 'evisa' | 'embassy';

export type RegionName =
  | 'Asia'
  | 'Europe'
  | 'Middle East'
  | 'North America'
  | 'South America'
  | 'Oceania'
  | 'Africa'
  | 'Caribbean';

export type ProfessionId =
  | 'software-engineer'
  | 'doctor'
  | 'nurse'
  | 'core-engineer'
  | 'finance'
  | 'researcher'
  | 'hospitality-trades';

export type GlobeLens = 'visa-ease' | 'profession' | 'purpose';

export type PurposeFilter = 'all' | 'tourist' | 'student' | 'work' | 'pr-nomad';

export type SmartPresetId =
  | 'none'
  | 'visa-free-trips'
  | 'best-doctors'
  | 'top-tech'
  | 'low-tuition-study'
  | 'fastest-pr';

export interface PortalLink {
  name: string;
  url: string;
  tier: 'official' | 'authorized-vac' | 'third-party';
  notes: string;
}

export interface TimelineStage {
  phase: string;
  durationWeeks: [number, number];
  description: string;
  deliverables: string[];
}

export interface CostBreakdownInr {
  visaFeeInr: number;
  vacServiceInr: number;
  insuranceInr: number;
  proofOfFundsInr: number;
  notes: string;
}

export interface StudentTrack {
  visaName: string;
  intakes: string[];
  totalMonths: [number, number];
  prerequisites: string[];
  exams: string[];
  proofOfFunds: string;
  tuitionRangeInr: string;
  lowTuition?: boolean;
  postStudyWork: string;
  prPathway: string;
  costEstimate: CostBreakdownInr;
  stages: TimelineStage[];
  checklist: string[];
}

export interface JobProfessionTrack {
  professionId: ProfessionId;
  title: string;
  demandForIndians: 'Very High' | 'High' | 'Moderate';
  visaSubclasses: string[];
  licensingAndExams: string[];
  prerequisites: string[];
  totalMonths: [number, number];
  avgSalaryLocal: string;
  avgSalaryInr: string;
  sponsorshipRequired: boolean;
  prPathway: string;
  costEstimate: CostBreakdownInr;
  stages: TimelineStage[];
  checklist: string[];
}

export interface OtherVisaOption {
  type: 'Digital Nomad' | 'Business' | 'Dependent / Spouse' | 'PR / Golden Visa' | 'Job Seeker';
  name: string;
  eligibility: string;
  duration: string;
}

export interface DeepDiveDossier {
  fastPr?: boolean;
  flightHoursFromIndia: string;
  indianDiasporaNote: string;
  scamWarning: string;
  student: StudentTrack;
  jobs: JobProfessionTrack[];
  otherVisas: OtherVisaOption[];
}

export interface CountryVisaProfile {
  iso3: string;
  iso2: string;
  numericCode: string; // Matches world-atlas countries-110m.json feature.id (zero-padded 3 digits)
  name: string;
  region: RegionName;
  lat: number;
  lng: number;
  isMicrostate?: boolean;
  visaEase: VisaEase;
  maxStay: string;
  touristFeeLocal: string;
  touristFeeInr: number;
  processingTime: string;
  touristDocuments: string[];
  indiaSpecificTip: string;
  portals: PortalLink[];
  generalStudentSummary: string;
  generalWorkSummary: string;
  deepDive?: DeepDiveDossier;
}

export const PROFESSION_META: Record<
  ProfessionId,
  { label: string; shortLabel: string; description: string }
> = {
  'software-engineer': {
    label: 'Software Engineer & Tech',
    shortLabel: 'Tech / SWE',
    description: 'Software, AI/ML, Cloud, Data & Cybersecurity roles',
  },
  doctor: {
    label: 'Doctor / Physician (MBBS/MD)',
    shortLabel: 'Doctor',
    description: 'Clinical licensing (USMLE, PLAB, AMC, Approbation, DHA)',
  },
  nurse: {
    label: 'Nurse & Allied Healthcare',
    shortLabel: 'Nurse',
    description: 'Registered Nurses (NCLEX, NMC, AHPRA, DHA, Triple Win)',
  },
  'core-engineer': {
    label: 'Core Engineer (Mech / Civil / Elec)',
    shortLabel: 'Core Eng',
    description: 'Automotive, Semiconductor, Infrastructure, Oil & Gas',
  },
  finance: {
    label: 'Finance, CA & Consulting',
    shortLabel: 'Finance / CA',
    description: 'Chartered Accountants, FinTech, Banking & Advisory',
  },
  researcher: {
    label: 'Researcher, PhD & Academia',
    shortLabel: 'Research / PhD',
    description: 'Postdocs, R&D Labs, University Faculty & STEM Scientists',
  },
  'hospitality-trades': {
    label: 'Hospitality, Culinary & Trades',
    shortLabel: 'Trades / Hosp',
    description: 'Chefs, Hotel Management, Electricians, Technicians & Logistics',
  },
};
