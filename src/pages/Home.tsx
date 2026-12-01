import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import { contact, site } from '../data/site';
import { projects, type Project } from '../data/projects';
import { awards } from '../data/awards';
import { orderedAwards } from '../utils/achievementProof';
import { githubRepos, languageDots } from '../data/github';
import { AutoVideo } from '../components/AutoVideo';
import { ArrowIcon } from '../components/ArrowIcon';
import { AwardRow } from '../components/AwardRow';
import { CopyButton } from '../components/CopyButton';
import { withBase } from '../utils/basePath';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

function ParallaxPortrait() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const image = useRef<HTMLImageElement>(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { bounce: 0, duration: 0.5 });
  const sy = useSpring(py, { bounce: 0, duration: 0.5 });
  const imgX = useTransform(sx, [-1, 1], [-6, 6]);
  const imgY = useTransform(sy, [-1, 1], [-6, 6]);
  const transform = useMotionTemplate`translate3d(${imgX}px, ${imgY}px, 0) scale(1.06)`;

  // Subscribe to the motion template without putting presentation styles in JSX.
  useEffect(() => {
    const coarse = window.matchMedia('(pointer: coarse)');
    const reset = () => {
      px.set(0);
      py.set(0);
      if (image.current) image.current.style.transform = '';
    };
    const unsubscribe = transform.on('change', (value) => {
      if (image.current && !reduce && !coarse.matches) image.current.style.transform = value;
    });
    coarse.addEventListener('change', reset);
    reset();
    return () => {
      unsubscribe();
      coarse.removeEventListener('change', reset);
    };
  }, [transform, reduce, px, py]);

  return (
    <div
      ref={ref}
      className="hero-portrait"
      onPointerMove={(e) => {
        if (reduce || window.matchMedia('(pointer: coarse)').matches) return;
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        px.set(((e.clientX - r.left) / r.width) * 2 - 1);
        py.set(((e.clientY - r.top) / r.height) * 2 - 1);
      }}
      onPointerLeave={() => {
        px.set(0);
        py.set(0);
      }}
    >
      <img ref={image} src={withBase(site.portrait)} alt={`Portrait of ${site.name}`} />
    </div>
  );
}

function WorkTile({ project: p, feature = false }: { project: Project; feature?: boolean }) {
  const tags =
    'tags' in p && Array.isArray(p.tags)
      ? p.tags.filter((tag): tag is string => typeof tag === 'string')
      : [];
  return (
    <Link to={`/work/${p.slug}`} className={`card work-tile${feature ? ' work-feature' : ''}`}>
      <div className="work-media">
        {p.heroVideo ? (
          <AutoVideo src={p.heroVideo} poster={p.heroPoster} />
        ) : (
          <img src={p.heroPoster} alt="" loading="lazy" />
        )}
      </div>
      <div className="work-body">
        {feature ? (
          <>
            <span className="eyebrow numeral">{p.year}</span>
            <h3 className="title">{p.title}</h3>
          </>
        ) : (
          <div className="work-title-row">
            <h3 className="title">{p.title}</h3>
            <span className="eyebrow numeral">{p.year}</span>
          </div>
        )}
        <p className="body">{p.tagline}</p>
        {tags.length > 0 && (
          <div className="cluster">
            {tags.map((tag) => (
              <span className="chip" key={tag}>
                {tag}
              </span>
            ))}
          </div>
        )}
        <span className="link-arrow">
          View project <ArrowIcon />
        </span>
      </div>
    </Link>
  );
}

export function Home() {
  useDocumentMeta();
  const withVideo = projects.filter((p) => p.heroVideo);
  const featured = (withVideo.length >= 3 ? withVideo : projects).slice(0, 3);
  const lead = featured[0];
  const next = projects.find(
    (p) => (p.heroPoster || p.heroVideo) && !featured.some((f) => f.slug === p.slug),
  );
  const selected = featured[1] && featured[2] && next ? [featured[1], featured[2], next] : featured;
  const credential =
    (site.featuredAwardSlug
      ? awards.find((a) => a.slug === site.featuredAwardSlug)
      : undefined) ?? orderedAwards.find((a) => a.tier === 'featured');
  const topAwards = orderedAwards.filter((a) => a.tier === 'featured').slice(0, 3);

  return (
    <>
      <section className="hero">
        <div className="shell hero-grid">
          <div className="hero-copy">
            <h1 className="display-xl">
              {site.firstName}
              <br />
              {site.lastName}
            </h1>
            <p className="headline">{site.title}</p>
            <p className="lede">{site.about[0]}</p>
            {credential && (
              <p className="hero-credential">
                {credential.metrics[0]}: {credential.title} {credential.year}
              </p>
            )}
            <div className="cluster">
              <Link to="/work" className="btn">View selected work</Link>
              <Link to="/contact" className="btn btn-secondary">Get in touch</Link>
            </div>
            <p className="eyebrow hero-status">
              <span className="status-dot" aria-hidden="true" />
              {site.availability} · {site.location} · {site.timezone}
            </p>
          </div>
          {lead && (
            <figure className="hero-stage">
              <Link
                className="media-frame hero-stage-link"
                to={`/work/${lead.slug}`}
                aria-label={`Open ${lead.title}`}
              >
                {lead.heroVideo ? (
                  <AutoVideo src={lead.heroVideo} poster={lead.heroPoster} priority />
                ) : (
                  <img src={lead.heroPoster} alt={lead.title} />
                )}
              </Link>
              <ParallaxPortrait />
              <figcaption className="footnote hero-caption">
                {lead.title}: {lead.tagline}
              </figcaption>
            </figure>
          )}
        </div>
      </section>
      <section className="section shell">
        <div className="section-head">
          <h2 className="display">Selected work</h2>
          <Link to="/work" className="btn btn-secondary btn-sm">
            All {projects.length} projects
          </Link>
        </div>
        <div className="home-work">
          {selected[0] && <WorkTile project={selected[0]} feature />}
          <div className="work-pair">
            {selected.slice(1).map((p) => (
              <WorkTile project={p} key={p.slug} />
            ))}
          </div>
        </div>
      </section>
      {topAwards.length > 0 && (
        <section className="section section-sunken">
          <div className="shell">
            <div className="section-head">
              <h2 className="display">Awards</h2>
              <Link to="/achievements" className="btn btn-secondary btn-sm">
                All awards & certifications
              </Link>
            </div>
            <ul className="ruled home-awards">
              {topAwards.map((a) => (
                <li key={a.slug}>
                  <AwardRow award={a} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      {githubRepos.length > 0 && (
        <section className="section shell">
          <div className="section-head">
            <div>
              <h2 className="display">Also on GitHub</h2>
              <p className="footnote home-repo-count">{githubRepos.length} smaller experiments</p>
            </div>
            <a className="btn btn-secondary btn-sm" href={contact.github}>View GitHub profile</a>
          </div>
          <ul className="home-repos">
            {githubRepos.map((repo) => (
              <li key={repo.name}>
                <a
                  href={repo.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="home-repo-row"
                  aria-label={`${repo.name} on GitHub (opens in new tab)`}
                >
                  <div className="home-repo-copy">
                    <h3 className="mono">{repo.name}</h3>
                    <p className="footnote">{repo.description}</p>
                  </div>
                  <span className="home-repo-meta">
                    <span
                      className="home-repo-dot"
                      style={{ background: languageDots[repo.language] ?? 'var(--ink-tertiary)' }}
                      aria-hidden="true"
                    />
                    {repo.language}
                    {repo.stars > 0 && <span>{repo.stars} {repo.stars === 1 ? 'star' : 'stars'}</span>}
                  </span>
                  <span className="home-repo-arrow link-arrow">
                    <ArrowIcon />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
      <section className="section-tight shell">
        <div className="home-contact">
          <h2 className="display">Let’s build something.</h2>
          <p className="lede">
            Currently focused on {contact.focus}. The fastest way to reach me is email. I read
            everything.
          </p>
          <div className="cluster">
            <a href={`mailto:${contact.email}`} className="title home-contact-email">
              {contact.email}
            </a>
            <CopyButton value={contact.email} label="Copy email" />
            <Link to="/contact" className="btn btn-secondary">
              All contact channels
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
