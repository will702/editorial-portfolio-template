export interface Experience {
  slug: string;
  role: string;
  org: string;
  period: string;
  location: string;
  summary: string;
}

export const experiences: Experience[] = [
  {
    slug: 'northstar-systems',
    role: 'Senior Software Engineer',
    org: 'Northstar Systems',
    period: 'Jun 2025 to Present',
    location: 'San Francisco, hybrid',
    summary:
      'Leading frontend architecture and real-time query tooling for an observability platform serving 12,000+ daily active engineers.',
  },
  {
    slug: 'harbor-labs',
    role: 'Product Engineer',
    org: 'Harbor Labs',
    period: 'Jul 2024 to May 2025',
    location: 'Remote',
    summary:
      'Built collaborative web interfaces, design-system primitives, and high-throughput APIs in TypeScript and Rust.',
  },
  {
    slug: 'cs-teaching-assistant',
    role: 'Teaching Assistant, Operating Systems',
    org: 'State University',
    period: 'Sep 2023 to May 2024',
    location: 'On campus',
    summary:
      'Led weekly lab sections on virtual memory, concurrency, and file systems for 90 undergraduate students.',
  },
];

export interface Education {
  slug: string;
  school: string;
  degree: string;
  period: string;
  location: string;
}

export const education: Education[] = [
  {
    slug: 'state-university',
    school: 'State University',
    degree: 'Bachelor of Science, Computer Science',
    period: 'Sep 2020 to May 2024',
    location: 'San Francisco, CA',
  },
];
