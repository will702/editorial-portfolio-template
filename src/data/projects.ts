import { withBase } from '../utils/basePath';

export interface ProjectStory {
  problem: string;
  approach: string;
  result: string;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export type GalleryFrame = 'phone' | 'ipad' | 'mac' | 'browser' | 'plain';

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  year: string;
  stack: string[];
  story: ProjectStory;
  statLine: string;
  metrics: [string, string];
  role: string;
  motivation: string;
  heroVideo?: string;
  heroPoster?: string;
  youtubeId?: string;
  gallery?: { src: string; alt: string; frame?: GalleryFrame }[];
  links: ProjectLink[];
  accent: string;
}

const MEDIA = withBase('/media/projects');

export const projects: Project[] = [
  {
    slug: 'pulse-engine',
    title: 'Pulse Engine',
    tagline: 'Sub-millisecond local log search and trace explorer',
    year: '2026',
    stack: ['Rust', 'TypeScript', 'React', 'WebAssembly'],
    story: {
      problem:
        'Searching gigabytes of structured JSON logs during an incident usually meant waiting on cloud ingestion delays or piping through slow shell scripts.',
      approach:
        'Built an indexed columnar log reader in Rust compiled to both native CLI and WebAssembly, paired with a virtualized React timeline that streams results as you type.',
      result:
        'Queries across 2M structured log lines complete in under 18ms locally, with zero external infrastructure or cloud upload required.',
    },
    statLine: '18ms median query across 2M structured log lines locally',
    metrics: ['18ms median query', '2M lines indexed'],
    role: 'Creator & lead engineer',
    motivation: 'Wanted instant, offline-capable log inspection during late-night debugging.',
    heroPoster: `${MEDIA}/pulse-engine.svg`,
    gallery: [
      {
        src: `${MEDIA}/pulse-engine.svg`,
        alt: 'Pulse Engine trace timeline and structured query interface',
        frame: 'browser',
      },
    ],
    links: [
      { label: 'GitHub', href: 'https://github.com/alexrivera/pulse-engine' },
      { label: 'Live site', href: 'https://example.com/pulse-engine' },
    ],
    accent: '#654771',
  },
  {
    slug: 'ledger-ui',
    title: 'Ledger UI',
    tagline: 'Calm financial analytics for multi-currency teams',
    year: '2025',
    stack: ['TypeScript', 'React', 'PostgreSQL', 'Vite'],
    story: {
      problem:
        'Small distributed teams juggle spreadsheets, bank exports, and invoice trackers just to answer one question: what is our real runway this month?',
      approach:
        'Designed a strict double-entry ledger schema with automated FX reconciliation and an editorial web dashboard focused on legibility over chart clutter.',
      result:
        'Cut monthly close prep from two days to twenty minutes for 40+ beta teams with 100% audit-trail coverage.',
    },
    statLine: 'Used by 40+ distributed teams for automated multi-currency close',
    metrics: ['40+ beta teams', '95% faster close'],
    role: 'Product engineer & designer',
    motivation: 'Built after watching friends lose weekends reconciling multi-currency spreadsheets.',
    heroPoster: `${MEDIA}/ledger-ui.svg`,
    gallery: [
      {
        src: `${MEDIA}/ledger-ui.svg`,
        alt: 'Ledger UI cashflow overview and reconciliation table',
        frame: 'browser',
      },
    ],
    links: [
      { label: 'GitHub', href: 'https://github.com/alexrivera/ledger-ui' },
      { label: 'Live site', href: 'https://example.com/ledger-ui' },
    ],
    accent: '#275943',
  },
  {
    slug: 'canvas-notes',
    title: 'Canvas Notes',
    tagline: 'Local-first spatial markdown notebook with instant sync',
    year: '2025',
    stack: ['TypeScript', 'React', 'CRDT', 'IndexedDB'],
    story: {
      problem:
        'Most note tools force a rigid folder tree or lock your writing behind proprietary cloud databases that stall when offline.',
      approach:
        'Combined plain Markdown files with a lightweight CRDT sync engine and an infinite zoomable canvas that renders smoothly at 60fps.',
      result:
        'Zero-latency typing offline, sub-second peer sync across devices, and full plain-text export with no vendor lock-in.',
    },
    statLine: 'Local-first Markdown canvas with 60fps zoom and instant CRDT sync',
    metrics: ['60fps canvas pan', '100% offline-first'],
    role: 'Solo developer',
    motivation: 'Needed a fast thinking space for architecture diagrams and research notes.',
    heroPoster: `${MEDIA}/canvas-notes.svg`,
    gallery: [
      {
        src: `${MEDIA}/canvas-notes.svg`,
        alt: 'Canvas Notes spatial markdown workspace',
        frame: 'mac',
      },
    ],
    links: [{ label: 'GitHub', href: 'https://github.com/alexrivera/canvas-notes' }],
    accent: '#284b8c',
  },
  {
    slug: 'edge-kv',
    title: 'EdgeKV',
    tagline: 'Tiny embedded key-value store with snapshot replication',
    year: '2024',
    stack: ['Rust', 'Raft', 'Linux'],
    story: {
      problem:
        'Testing consensus and snapshot recovery in university labs often relies on sprawling codebases that are hard to trace end to end.',
      approach:
        'Wrote a clean, well-documented Raft-backed key-value store in under 2,500 lines of Rust with deterministic fault-injection tests.',
      result:
        'Adopted as a teaching reference by two distributed-systems study groups with 100% deterministic chaos test pass rate.',
    },
    statLine: 'Under 2,500 lines of Rust with deterministic fault-injection suite',
    metrics: ['2.4k LOC', '100% chaos tests'],
    role: 'Author',
    motivation: 'Built to deeply understand Raft log compaction and network partitions.',
    heroPoster: `${MEDIA}/edge-kv.svg`,
    gallery: [
      {
        src: `${MEDIA}/edge-kv.svg`,
        alt: 'EdgeKV consensus cluster topology and metrics view',
        frame: 'plain',
      },
    ],
    links: [{ label: 'GitHub', href: 'https://github.com/alexrivera/edge-kv' }],
    accent: '#94442b',
  },
];
