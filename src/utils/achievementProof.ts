import { awards, type Award } from '../data/awards';

export const internationalFirst = (award: Award) =>
  award.rank === '1st' && award.metrics.some((metric) => /international/i.test(metric));
export const orderedAwards = [...awards].sort((a, b) =>
  Number(internationalFirst(b)) - Number(internationalFirst(a)) || b.year - a.year,
);
export const proofItems = (item: { title: string; issuer: string; proof?: { src: string; alt: string }[] }) =>
  (item.proof ?? []).map((proof) => ({ ...proof, caption: `${item.title} · ${item.issuer}` }));
