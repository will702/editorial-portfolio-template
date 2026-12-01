import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { awards, type AwardCategory } from '../data/awards';
import { certifications } from '../data/certifications';
import { academics } from '../data/academics';
import { AwardRow } from '../components/AwardRow';
import { CertificationCard } from '../components/CertificationCard';
import { chronologicalAwards } from '../utils/achievementStats';
import { AchievementHighlights } from '../components/AchievementHighlights';
import { site } from '../data/site';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

type Tab = 'awards' | 'certifications' | 'academic';
const fromHash = (hash: string): Tab => hash === '#certifications' ? 'certifications' : hash === '#academic' ? 'academic' : 'awards';
const tabs: [Tab, string, number][] = [['awards', 'Awards', awards.length], ['certifications', 'Certifications', certifications.length], ['academic', 'Academic record', academics.length]];
const categories: [AwardCategory | 'all', string][] = [['all', 'All'], ['math', 'Math'], ['cs', 'CS'], ['finance', 'Finance'], ['innovation', 'Innovation']];

export function Achievements() {
  useDocumentMeta({ title: 'Awards & Certifications', description: site.achievementsLede });
  const location = useLocation();
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>(() => fromHash(location.hash));
  const [category, setCategory] = useState<AwardCategory | 'all'>('all');
  const [syncedHash, setSyncedHash] = useState(location.hash);
  if (syncedHash !== location.hash) {
    setSyncedHash(location.hash);
    setTab(fromHash(location.hash));
  }
  const selectTab = (next: Tab) => {
    setTab(next);
    navigate({ pathname: location.pathname, search: location.search, hash: next === 'awards' ? '' : `#${next}` }, { replace: true, preventScrollReset: true });
  };
  const filtered = chronologicalAwards.filter((a) => category === 'all' || a.category === category);
  return <>
    <header className="page-header shell">
      <h1 className="display">Awards & certifications</h1>
      <p className="lede">{site.achievementsLede}</p>
    </header>
    <div className="shell page-content page-stack achievements">
      <AchievementHighlights category={category} onCategory={(next) => { setCategory(next); selectTab('awards'); }} onAwards={() => { setCategory('all'); selectTab('awards'); }} onCertifications={() => selectTab('certifications')} />
      <div role="tablist" aria-label="Achievement type" className="achievement-tabs">
        {tabs.map(([key, label, count], i) => <button key={key} id={`tab-${key}`} role="tab" aria-selected={tab === key} aria-controls={`panel-${key}`} tabIndex={tab === key ? 0 : -1} type="button" className={`achievement-tab${tab === key ? ' is-active' : ''}`} onClick={() => selectTab(key)}
          onKeyDown={(event) => {
            let next: number | undefined;
            if (event.key === 'ArrowRight') next = (i + 1) % tabs.length;
            if (event.key === 'ArrowLeft') next = (i + tabs.length - 1) % tabs.length;
            if (event.key === 'Home') next = 0;
            if (event.key === 'End') next = tabs.length - 1;
            if (next !== undefined) { event.preventDefault(); selectTab(tabs[next][0]); document.getElementById(`tab-${tabs[next][0]}`)?.focus(); }
          }}>{label} <span className="numeral">({count})</span></button>)}
      </div>
      <section id={`panel-${tab}`} role="tabpanel" aria-labelledby={`tab-${tab}`} tabIndex={0}>
        {tab === 'awards' && <>
          <div className="award-filters" aria-label="Award categories">{categories.filter(([key]) => key === 'all' || awards.some((a) => a.category === key)).map(([key, label]) => <button type="button" className="filter-chip" key={key} aria-pressed={category === key} onClick={() => setCategory(key)}>{label}</button>)}</div>
          {filtered.length > 0 && <ul className="ruled">{filtered.map((a) => <li key={a.slug}><AwardRow award={a} expanded={a.tier === 'featured'} compact={a.tier === 'more'} /></li>)}</ul>}
        </>}
        {tab === 'certifications' && <div className="cert-grid">{[...certifications].sort((a, b) => b.year - a.year).map((c) => <CertificationCard key={c.slug} certification={c} />)}</div>}
        {tab === 'academic' && <ul className="ruled">{academics.map((a) => <li key={a.slug} className="ruled-row academic-row"><span className="numeral footnote">{a.year}</span><div><h2 className="headline">{a.title}</h2><p className="footnote">{a.issuer}</p><p className="body">{a.note}</p></div></li>)}</ul>}
      </section>
    </div>
  </>;
}
