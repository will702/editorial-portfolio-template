export interface Certification {
  slug: string;
  title: string;
  issuer: string;
  year: number;
  verify?: { label: string; href: string };
  credentialId?: string;
  proof?: { src: string; alt: string }[];
}

export const certifications: Certification[] = [
  {
    slug: 'cloud-architect-associate',
    title: 'Certified Cloud Solutions Architect',
    issuer: 'Cloud Foundation',
    year: 2025,
    credentialId: 'CSA-2025-0192',
    verify: {
      label: 'Verify credential',
      href: 'https://example.com/verify/csa-2025',
    },
  },
  {
    slug: 'web-accessibility-specialist',
    title: 'Web Accessibility Specialist (WCAG 2.2)',
    issuer: 'IAAP',
    year: 2024,
    credentialId: 'WAS-2024-8841',
    verify: {
      label: 'Verify credential',
      href: 'https://example.com/verify/was-2024',
    },
  },
  {
    slug: 'kubernetes-application-dev',
    title: 'Certified Kubernetes Application Developer',
    issuer: 'CNCF',
    year: 2024,
    credentialId: 'CKAD-2024-4410',
  },
];
