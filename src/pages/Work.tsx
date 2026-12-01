import { useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { projects, type Project } from '../data/projects';
import { contact, site } from '../data/site';
import { AutoVideo } from '../components/AutoVideo';
import { ArrowIcon } from '../components/ArrowIcon';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const videoProjects = projects.filter((project) => project.heroVideo || project.youtubeId);
const featured = (videoProjects.length > 0 ? videoProjects : projects).slice(0, 3);
const frequency = new Map<string, number>();
projects.forEach((project) => new Set(project.stack).forEach((tech) => frequency.set(tech, (frequency.get(tech) ?? 0) + 1)));
const filters = [...frequency].sort((a, b) => b[1] - a[1]).slice(0, 5).map(([tech]) => tech);
const years = projects.flatMap((project) => project.year.match(/\d{4}/g)?.map(Number) ?? []);

function Stack({ project, max }: { project: Project; max: number }) {
  return <div className="work-chips">{project.stack.slice(0, max).map((tech) => <span className="work-chip" key={tech}>{tech}</span>)}{project.stack.length > max && <span className="work-chip">+{project.stack.length - max}</span>}</div>;
}

function Metric({ text }: { text: string }) {
  const match = text.match(/^(\d[\d,.]*(?:[%×x])?)\s+(.+)$/);
  return <div className="work-metric">{match ? <><strong className="numeral">{match[1]}</strong><span>{match[2]}</span></> : <strong className="work-metric-text numeral">{text}</strong>}</div>;
}

export function Work() {
  useDocumentMeta({ title: 'Work', description: site.workLede });
  const [filter, setFilter] = useState('All');
  const matching = projects.filter((project) => filter === 'All' || project.stack.includes(filter));
  const selected = featured.filter((project) => matching.includes(project));
  const remaining = matching.filter((project) => !selected.includes(project));

  return <>
    <header className="page-header shell">
      <h1 className="display">Work</h1>
      <p className="lede">{site.workLede}</p>
      <div className="work-stats footnote">
        <span><b className="numeral">{projects.length}</b> projects</span>
        <span className="numeral">{Math.min(...years)}–{Math.max(...years)}</span>
        <span><b className="numeral">{frequency.size}</b> technologies</span>
        <span><b className="numeral">{projects.filter((project) => project.links.some((link) => link.label === 'Live site')).length}</b> live sites</span>
      </div>
    </header>
    <div className="shell page-content work-page">
      <div className="work-filter-bar">
        <div className="work-filters" role="group" aria-label="Filter projects by technology">{['All', ...filters].map((tech) => <button type="button" key={tech} aria-pressed={filter === tech} onClick={() => setFilter(tech)}>{tech}</button>)}</div>
        <p className="footnote" aria-live="polite" aria-atomic="true">{matching.length} {matching.length === 1 ? 'project' : 'projects'}</p>
      </div>
      {selected.length > 0 && <section className="work-featured" aria-label="Featured projects">{selected.map((project, index) => <div key={project.slug}>
        <Link to={`/work/${project.slug}`} aria-label={project.title} className={`work-showcase${index % 2 ? ' work-showcase-reverse' : ''}`} style={{ '--project-accent': project.accent } as CSSProperties}>
          <div className="work-feature-media">{project.heroVideo ? <AutoVideo src={project.heroVideo} poster={project.heroPoster} /> : <img src={project.heroPoster} alt="" />}</div>
          <div className="work-feature-copy">
            <h2 className="display">{project.title}</h2>
            <p className="work-tagline">{project.tagline}</p>
            <p className="work-statline">{project.statLine}</p>
            <div className="work-metrics">{project.metrics.slice(0, 2).map((metric) => <Metric key={metric} text={metric} />)}</div>
            <Stack project={project} max={5} />
            <div className="work-card-bottom"><span className="work-year numeral"><i aria-hidden="true" />{project.year}</span><span className="link-arrow">View case study <ArrowIcon /></span></div>
          </div>
        </Link>
      </div>)}</section>}
      {remaining.length > 0 && <section aria-label="More projects" className="work-grid">{remaining.map((project) => <div key={project.slug}>
        <Link to={`/work/${project.slug}`} aria-label={project.title} className="work-tile">
          <div className="work-tile-media"><img src={project.heroPoster ?? project.gallery?.[0]?.src} alt="" loading="lazy" decoding="async" /></div>
          <div className="work-tile-copy"><h2 className="title">{project.title}</h2><p className="work-tile-tagline">{project.tagline}</p><Stack project={project} max={3} /><div className="work-card-bottom"><span className="footnote numeral">{project.year}</span><span className="link-arrow" aria-hidden="true"><ArrowIcon /></span></div></div>
        </Link>
      </div>)}</section>}
      <div className="work-closing"><div><a href={contact.github} target="_blank" rel="noreferrer noopener">GitHub <ArrowIcon /></a><a href={`mailto:${contact.email}`}>Contact <ArrowIcon /></a></div><Link to="/achievements">See awards and certifications <ArrowIcon /></Link></div>
    </div>
  </>;
}
