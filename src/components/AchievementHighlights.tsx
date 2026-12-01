import { useState } from 'react';
import type { Award, AwardCategory } from '../data/awards';
import { achievementStats as stats } from '../utils/achievementStats';
import { proofItems } from '../utils/achievementProof';
import { ProofViewer } from './ProofViewer';

interface Props {
  category: AwardCategory | 'all';
  onCategory: (category: AwardCategory) => void;
  onAwards: () => void;
  onCertifications: () => void;
}

export function AchievementHighlights({ category, onCategory, onAwards, onCertifications }: Props) {
  const [viewer, setViewer] = useState<{ award: Award; index: number } | null>(null);
  const hero = stats.hero;
  const heroIndex = hero?.proof?.findIndex((proof) => proof.kind === 'certificate') ?? -1;
  const heroProof = hero?.proof?.[heroIndex];
  const latest = stats.latest;
  const latestIndex = latest?.proof?.findIndex((proof) => proof.kind === 'photo') ?? -1;
  const latestProof = latest?.proof?.[latestIndex];
  const maxCount = Math.max(1, ...stats.awardsPerYear.map(({ count }) => count));
  const chartSummary = `Awards per year: ${stats.awardsPerYear.map(({ year, count }) => `${year}: ${count}`).join('; ')}.`;
  return <section className="achievement-highlights" aria-labelledby="highlights-title">
    <h2 className="title" id="highlights-title">Highlights</h2>
    <div className="highlights-grid">
      {hero && heroProof && <div className="highlight-hero">
        <button type="button" className="highlight-tile highlight-hero-button" onClick={() => setViewer({ award: hero, index: heroIndex })} aria-label={`View certificate for ${hero.title}, ${hero.rank} internationally`}>
          <span className="highlight-proof"><img src={heroProof.src} alt={heroProof.alt} decoding="async" /></span>
          <span className="highlight-copy"><span className="rank-pill">{hero.rank} internationally</span><span className="title">{hero.title}</span><span className="highlight-caption">{hero.issuer}</span><span>{hero.summary}</span><span className="highlight-action">View certificate</span></span>
        </button>
      </div>}
      <div className="highlight-totals">
        <button type="button" className="highlight-tile" onClick={onAwards} aria-label={`Explore ${stats.awards} awards. ${stats.certifications} certifications. ${chartSummary}`}>
          <span className="highlight-total-row"><span><strong>{stats.awards}</strong> awards</span><span><strong>{stats.certifications}</strong> certifications</span></span>
          <span className="highlight-caption">Across {stats.yearSpan} · Awards by year</span>
          <svg className="highlight-chart" viewBox={`0 0 ${stats.awardsPerYear.length * 60} 140`} role="img" aria-label={chartSummary}>
            <title>{chartSummary}</title>
            {stats.awardsPerYear.map(({ year, count }, index) => {
              const height = count / maxCount * 78;
              const x = index * 60 + 30;
              return <g key={year}><text x={x} y={104 - height} textAnchor="middle">{count}</text><rect x={x - 15} y={112 - height} width="30" height={height} rx="4" className={index === stats.awardsPerYear.length - 1 ? 'is-latest' : ''} /><text x={x} y="134" textAnchor="middle">{year}</text></g>;
            })}
          </svg>
        </button>
      </div>
      <div className="highlight-podium">
        <button type="button" className="highlight-tile" onClick={onAwards} aria-label={`Explore medals and podium finishes: ${stats.podium.map(({ tone, count }) => `${count} ${tone}`).join(', ')}`}>
          <span className="headline">Medals and podium finishes</span>
          <span className="highlight-podium-row">{stats.podium.map(({ tone, count }, index) => <span key={tone}><strong>{count}</strong><span className="highlight-medal-label"><i className={`medal-dot medal-${tone}`} />{['Gold / 1st', 'Silver / 2nd', 'Bronze / 3rd'][index]}</span></span>)}</span>
          <span className="highlight-caption">Medals and first, second or third places</span>
        </button>
      </div>
      <div className="highlight-mix">
        <div className="highlight-tile">
          <h3 className="headline">Across disciplines</h3>
          <div className="highlight-mix-bar" aria-label="Filter awards by discipline">{stats.categories.filter(({ count }) => count > 0).map(({ category: key, label, count }, index) => <button type="button" key={key} className={`mix-tone-${index}`} style={{ flexGrow: count }} aria-label={`Show ${count} ${label} awards`} aria-pressed={category === key} onClick={() => onCategory(key)} />)}</div>
          <div className="highlight-mix-legend">{stats.categories.map(({ category: key, label, count }, index) => <button type="button" key={key} onClick={() => onCategory(key)} aria-pressed={category === key} aria-label={`Show ${count} ${label} awards`}><i className={`mix-tone-${index}`} />{label}<span className="numeral">{count}</span></button>)}</div>
          <p className="highlight-caption">Select a discipline to explore its awards</p>
        </div>
      </div>
      {latest && latestProof && <div className="highlight-latest">
        <button type="button" className="highlight-tile highlight-photo" onClick={() => setViewer({ award: latest, index: latestIndex })} aria-label={`View photo proof for ${latest.title}, ${latest.rank}, ${latest.year}`}>
          <img src={latestProof.src} alt={latestProof.alt} loading="lazy" decoding="async" style={{ objectPosition: latestProof.focus }} />
          <span className="highlight-photo-copy"><span className="highlight-photo-meta"><span className="rank-pill">{latest.rank}</span><span>{latest.year}</span></span><span className="headline">{latest.title}</span><span>{latest.issuer}</span><span className="highlight-action">View latest award</span></span>
        </button>
      </div>}
      <div className="highlight-verified">
        <button type="button" className="highlight-tile" onClick={onCertifications} aria-label={`Explore ${stats.verified} certificates with credential IDs or verify links`}>
          <span className="highlight-verified-heading"><strong>{stats.verified}</strong><span className="headline">certificates with credential IDs or verify links</span></span>
          <span className="highlight-issuers">{stats.issuers.slice(0, 7).map((issuer) => <span key={issuer}>{issuer}</span>)}{stats.issuers.length > 7 && <span>+{stats.issuers.length - 7}</span>}</span>
          <span className="highlight-action">Explore certifications</span>
        </button>
      </div>
    </div>
    {viewer && <ProofViewer items={proofItems(viewer.award)} index={viewer.index} onIndex={(index) => setViewer({ ...viewer, index })} onClose={() => setViewer(null)} />}
  </section>;
}
