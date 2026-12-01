export type AwardCategory = 'math' | 'cs' | 'finance' | 'innovation' | 'academic';
export type AwardTier = 'featured' | 'more';

export interface Proof {
  focus?: string;
  kind: 'certificate' | 'photo' | 'letter' | 'leaderboard';
  src: string;
  alt: string;
}

export interface Award {
  slug: string;
  title: string;
  year: number;
  issuer: string;
  summary: string;
  detail?: string;
  metrics: string[];
  tier: AwardTier;
  category: AwardCategory;
  rank: string;
  proof?: Proof[];
  link?: { label: string; href: string };
}

export const awards: Award[] = [
  {
    slug: 'open-systems-fellowship',
    tier: 'featured',
    category: 'cs',
    rank: 'Fellow',
    title: 'Open Systems Fellowship',
    year: 2025,
    issuer: 'Systems Engineering Collective',
    summary: 'Selected from 400+ applicants for open-source developer tooling work.',
    detail:
      'Awarded a 12-week grant to develop Pulse Engine and publish open benchmarks for browser-based WebAssembly log indexing.',
    metrics: ['Top 3% of 400+ applicants', '2025 cohort'],
  },
  {
    slug: 'global-build-hackathon',
    tier: 'featured',
    category: 'innovation',
    rank: '1st Place',
    title: 'Global Local-First Hackathon',
    year: 2025,
    issuer: 'Local-First Conf',
    summary: 'Won first place overall for Canvas Notes offline CRDT sync engine.',
    detail:
      'Built and shipped a working peer-to-peer Markdown canvas with conflict-free offline editing in 48 hours.',
    metrics: ['1st of 120 teams', 'Best Technical Execution'],
  },
  {
    slug: 'icpc-regional-honors',
    tier: 'featured',
    category: 'math',
    rank: 'Top 10%',
    title: 'Regional Collegiate Programming Contest',
    year: 2024,
    issuer: 'ICPC Regional',
    summary: 'Placed in the top 10% out of 180 university teams.',
    metrics: ['Top 10%', '180 teams', '2024'],
  },
  {
    slug: 'deans-honors-list',
    tier: 'more',
    category: 'academic',
    rank: 'Honors',
    title: 'Dean’s Honors List',
    year: 2024,
    issuer: 'State University',
    summary: 'Recognized for academic distinction in Computer Science.',
    metrics: ['GPA 3.95/4.00', '2024'],
  },
];
