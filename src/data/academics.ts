export interface AcademicRecord {
  slug: string;
  title: string;
  issuer: string;
  year: number | string;
  note: string;
}

export const academics: AcademicRecord[] = [
  {
    slug: 'honors-thesis',
    title: 'Undergraduate Honors Thesis in Distributed Storage',
    issuer: 'Department of Computer Science',
    year: 2024,
    note: 'Evaluated deterministic simulation testing for Raft state machines.',
  },
  {
    slug: 'merit-scholarship',
    title: 'Presidential Merit Scholarship',
    issuer: 'State University',
    year: '2021–2024',
    note: 'Full tuition scholarship for academic excellence.',
  },
];
