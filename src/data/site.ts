export type AccentPreset = 'plum' | 'forest' | 'cobalt' | 'terracotta' | 'slate';

export interface SiteIdentity {
  name: string;
  firstName: string;
  lastName: string;
  monogram: string;
  alias: string;
  title: string;
  tagline: string;
  city: string;
  location: string;
  timezone: string;
  ianaTimezone: string;
  timezoneAbbr: string;
  replyHours: string;
  availability: string;
  portrait: string;
  pdfPath: string;
  themePreset: AccentPreset;
  featuredAwardSlug?: string;
  printFeaturedSlugs?: string[];
  printMoreSlugs?: string[];
  workLede: string;
  achievementsLede: string;
  experienceLede: string;
  about: string[];
  knowsAbout: string[];
  seo: {
    title: string;
    description: string;
  };
}

export const site: SiteIdentity = {
  name: 'Alex Rivera',
  firstName: 'Alex',
  lastName: 'Rivera',
  monogram: 'AR',
  alias: 'alexrivera',
  title: 'Systems Engineer · Full-Stack Developer · Product Builder',
  tagline: 'I build fast, thoughtful software.',
  city: 'San Francisco',
  location: 'San Francisco, CA',
  timezone: 'UTC-8',
  ianaTimezone: 'America/Los_Angeles',
  timezoneAbbr: 'PT',
  replyHours: 'Usually replying between 9:00 and 19:00 PT.',
  availability: 'Open to new roles',
  portrait: '/portrait.svg',
  pdfPath: '/portfolio.pdf',
  /** Switch between 'plum' | 'forest' | 'cobalt' | 'terracotta' | 'slate' */
  themePreset: 'plum',
  featuredAwardSlug: 'open-systems-fellowship',
  printFeaturedSlugs: ['pulse-engine', 'ledger-ui', 'canvas-notes', 'edge-kv'],
  printMoreSlugs: [],
  workLede:
    'Distributed tooling, interactive web interfaces, developer utilities, and local-first software.',
  achievementsLede:
    'Open-source fellowships, hackathon placements, speaking, and verified technical credentials.',
  experienceLede: 'Building infrastructure, developer tools, and web products.',
  about: [
    'I design and engineer software where performance and clarity matter. Recently that has meant a local-first query engine, a real-time observability dashboard, a minimal note canvas, and developer CLIs.',
    'Every project starts from a real bottleneck I wanted to remove. I care about clean architecture, calm interfaces, and measurable speed.',
  ],
  knowsAbout: [
    'TypeScript & React',
    'Distributed systems',
    'Developer tooling',
    'Web performance',
    'Design engineering',
  ],
  seo: {
    title: 'Alex Rivera — Systems & Product Engineer',
    description:
      'Alex Rivera is a systems and product engineer building fast developer tools, local-first apps, and clear web interfaces.',
  },
};

export type ChannelId = 'email' | 'linkedin' | 'github' | 'phone' | 'google-play' | 'x' | 'website';

export interface ContactChannel {
  id: ChannelId;
  label: string;
  value: string;
  href: string;
  /** Hide from print header strip when true. */
  hideInPrint?: boolean;
}

export const contact = {
  email: 'alex@example.com',
  phone: '+1 (415) 555-0142',
  phoneHref: '+14155550142',
  github: 'https://github.com/alexrivera',
  githubHandle: 'alexrivera',
  linkedin: 'https://www.linkedin.com/in/alexrivera/',
  linkedinHandle: 'in/alexrivera',
  focus: 'developer tools and local-first software',
  focusNote: 'Open source, consulting, and full-time roles',
};

export const channels: ContactChannel[] = [
  {
    id: 'email',
    label: 'Email',
    value: contact.email,
    href: `mailto:${contact.email}`,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: contact.linkedinHandle,
    href: contact.linkedin,
  },
  {
    id: 'github',
    label: 'GitHub',
    value: contact.githubHandle,
    href: contact.github,
  },
  {
    id: 'x',
    label: 'X / Twitter',
    value: '@alexrivera',
    href: 'https://x.com/alexrivera',
    hideInPrint: true,
  },
];
