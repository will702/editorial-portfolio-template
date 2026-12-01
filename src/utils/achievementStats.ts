import { awards, type Award, type AwardCategory } from '../data/awards';
import { certifications } from '../data/certifications';
import { academics } from '../data/academics';
import { internationalFirst } from './achievementProof';

// Rank is authoritative; title is a fallback. Each award counts once:
// first/Gold → gold, second/Silver → silver, third/Bronze → bronze.
// Top-N, qualifiers, scores and honorable mentions are not podium finishes.
export function podiumTone(award: Award): 'gold' | 'silver' | 'bronze' | undefined {
  const classify = (text: string) => {
    if (/\b(gold|1st|first place)\b/i.test(text)) return 'gold' as const;
    if (/\b(silver|2nd|second place)\b/i.test(text)) return 'silver' as const;
    if (/\b(bronze|3rd|third place)\b/i.test(text)) return 'bronze' as const;
  };
  return classify(award.rank) ?? classify(award.title);
}

// Explicit original-index tie break keeps chronology stable, without changing
// the shared ordering used by Home and the print portfolio.
export const chronologicalAwards = awards.map((award, index) => ({ award, index }))
  .sort((a, b) => b.award.year - a.award.year ||
    Number(a.award.tier === 'more') - Number(b.award.tier === 'more') || a.index - b.index)
  .map(({ award }) => award);
const years = [...awards, ...certifications, ...academics]
  .flatMap((item) => String(item.year).match(/\d{4}/g)?.map(Number) ?? []);
const awardYears = awards.map((award) => award.year);
const firstYear = Math.min(...awardYears);
const lastYear = Math.max(...awardYears);
const issuerNames = ['Microsoft', 'Google', 'IBM', 'HackerRank', 'Dicoding', 'Bank Indonesia', 'University of Michigan'];
const issuers = new Set<string>();
for (const certificate of certifications) {
  const matched = issuerNames.filter((name) => certificate.issuer.toLowerCase().includes(name.toLowerCase()));
  (matched.length ? matched : [certificate.issuer.split(' · ')[0]]).forEach((name) => issuers.add(name));
}
const categories: [AwardCategory, string][] = [['math', 'Math'], ['cs', 'CS'], ['finance', 'Finance'], ['innovation', 'Innovation'], ['academic', 'Academic']];
const photoAwards = chronologicalAwards.filter((award) => award.tier === 'featured' && award.proof?.some((proof) => proof.kind === 'photo'));
const newestPhotoYear = photoAwards[0]?.year;

export const achievementStats = {
  hero: chronologicalAwards.find(internationalFirst),
  // Among equally recent photo awards, lead with the audience-choice result.
  latest: photoAwards.find((award) => award.year === newestPhotoYear && /people['’]s choice/i.test(award.rank)) ?? photoAwards[0],
  awards: awards.length,
  certifications: certifications.length,
  yearSpan: `${Math.min(...years)}–${Math.max(...years)}`,
  awardsPerYear: Array.from({ length: lastYear - firstYear + 1 }, (_, index) => {
    const year = firstYear + index;
    return { year, count: awards.filter((award) => award.year === year).length };
  }),
  podium: (['gold', 'silver', 'bronze'] as const).map((tone) => ({ tone, count: awards.filter((award) => podiumTone(award) === tone).length })),
  categories: categories.map(([category, label]) => ({ category, label, count: awards.filter((award) => award.category === category).length })),
  verified: certifications.filter((certificate) => certificate.credentialId?.trim() || certificate.verify?.href).length,
  issuers: [...issuerNames.filter((name) => issuers.has(name)), ...[...issuers].filter((name) => !issuerNames.includes(name))],
};
