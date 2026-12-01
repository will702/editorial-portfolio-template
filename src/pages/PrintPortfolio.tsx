import { useEffect, useState } from 'react';
import { site, contact, channels } from '../data/site';
import { projects, type Project } from '../data/projects';
import { experiences, education } from '../data/experience';
import { awards } from '../data/awards';
import { orderedAwards } from '../utils/achievementProof';
import { certifications } from '../data/certifications';
import { githubRepos } from '../data/github';
import { withBase } from '../utils/basePath';
import '../styles/print.css';

const bySlug = <T extends { slug: string }>(list: T[], slugs: string[]) =>
  slugs.map((s) => list.find((x) => x.slug === s)).filter((x): x is T => Boolean(x));

const PDF_HREF = withBase(site.pdfPath);

/** Resolves once web fonts and every <img> on the page have finished (or failed) loading. */
async function pageReady() {
  await document.fonts.ready;
  const pending = Array.from(document.images).filter((img) => !img.complete);
  await Promise.all(
    pending.map(
      (img) =>
        new Promise<void>((resolve) => {
          img.addEventListener('load', () => resolve(), { once: true });
          img.addEventListener('error', () => resolve(), { once: true });
        }),
    ),
  );
}

const bare = (href: string) => href.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

function Links({ links }: { links: Project['links'] }) {
  return (
    <p className="pp-links">
      {links.map((l) => (
        <a key={l.href} href={l.href}>
          <strong>{l.label}</strong> {bare(l.href)}
        </a>
      ))}
    </p>
  );
}

function ProjectPage({ project, index }: { project: Project; index: number }) {
  // Phone shots are too narrow to read at A4 width — prefer wide frames.
  const shots = (project.gallery ?? []).filter((g) => g.frame !== 'phone').slice(0, 2);
  return (
    <section className="pp-page pp-project">
      <header className="pp-project-head">
        <span className="pp-eyebrow">
          Project {String(index + 1).padStart(2, '0')} · {project.year}
        </span>
        <h2>{project.title}</h2>
        <p className="pp-tagline">{project.tagline}</p>
        <p className="pp-meta">
          <strong>Role:</strong> {project.role}
        </p>
        <ul className="pp-chips">
          {project.stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </header>

      <div className="pp-shots">
        {shots.map((g) => (
          <figure key={g.src}>
            <img src={g.src} alt={g.alt} />
            <figcaption>{g.alt}</figcaption>
          </figure>
        ))}
      </div>

      <div className="pp-story">
        <div>
          <h3>Problem</h3>
          <p>{project.story.problem}</p>
        </div>
        <div>
          <h3>Approach</h3>
          <p>{project.story.approach}</p>
        </div>
        <div>
          <h3>Result</h3>
          <p>{project.story.result}</p>
        </div>
      </div>

      <div className="pp-project-foot">
        <ul className="pp-metrics">
          {project.metrics.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
        <Links links={project.links} />
      </div>
    </section>
  );
}

/** Print-only portfolio for job applications — exported to PDF by scripts/export-pdf.mjs. */
export function PrintPortfolio() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    document.title = `${site.name}, Portfolio`;
  }, []);

  // Open the browser's print dialog (Save as PDF) once everything is laid out.
  // `?noprint` skips it — scripts/export-pdf.mjs and anyone who just wants to preview.
  useEffect(() => {
    let cancelled = false;
    const auto = !new URLSearchParams(window.location.search).has('noprint');
    pageReady().then(() => {
      if (cancelled) return;
      setReady(true);
      // Two frames so the final layout is painted before the dialog snapshots it.
      if (auto) requestAnimationFrame(() => requestAnimationFrame(() => !cancelled && window.print()));
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const featured = site.printFeaturedSlugs?.length
    ? bySlug(projects, site.printFeaturedSlugs)
    : projects.slice(0, 4);
  const more = site.printMoreSlugs?.length
    ? bySlug(projects, site.printMoreSlugs)
    : projects.filter((p) => !featured.some((f) => f.slug === p.slug)).slice(0, 5);
  const topAwards = orderedAwards.filter((a) => a.tier === 'featured');
  const skills = Array.from(new Set(featured.concat(more).flatMap((p) => p.stack))).slice(0, 18);

  return (
    <>
    <nav className="pp-toolbar" aria-label="Print options">
      <a href="/">← Back to site</a>
      <span className="pp-toolbar-actions">
        <a href={PDF_HREF} download>
          Download PDF
        </a>
        <button type="button" onClick={() => window.print()} disabled={!ready}>
          {ready ? 'Print / Save as PDF' : 'Preparing…'}
        </button>
      </span>
    </nav>
    <div className="pp">
      <section className="pp-page pp-cover">
        <header className="pp-cover-head">
          <img className="pp-portrait" src={withBase(site.portrait)} alt={site.name} />
          <div>
            <h1>{site.name}</h1>
            <p className="pp-title">{site.title}</p>
            <p className="pp-meta">
              {site.location} · {site.availability}
            </p>
          </div>
        </header>

        <ul className="pp-contact">
          {channels
            .filter((c) => !c.hideInPrint)
            .map((c) => (
              <li key={c.id}>
                <span>{c.label}</span>
                <a href={c.href}>{c.value}</a>
              </li>
            ))}
        </ul>

        <div className="pp-summary">
          {site.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <div className="pp-grid-2">
          <div>
            <h3>Education</h3>
            {education.map((e) => (
              <div key={e.slug} className="pp-item">
                <strong>{e.school}</strong>
                <span>{e.degree}</span>
                <span className="pp-muted">
                  {e.period} · {e.location}
                </span>
              </div>
            ))}

            <h3>Skills</h3>
            <ul className="pp-chips">
              {skills.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3>Selected awards</h3>
            {topAwards.slice(0, 3).map((a) => (
              <div key={a.slug} className="pp-item">
                <strong>
                  {a.title} <span className="pp-muted">· {a.year}</span>
                </strong>
                <span>{a.summary}</span>
              </div>
            ))}
          </div>
        </div>

        <h3>Featured projects</h3>
        <ol className="pp-toc">
          {featured.map((p) => (
            <li key={p.slug}>
              <strong>{p.title}</strong>. {p.statLine}
            </li>
          ))}
        </ol>
      </section>

      {featured.map((p, i) => (
        <ProjectPage key={p.slug} project={p} index={i} />
      ))}

      <section className="pp-page">
        <h2>More projects</h2>
        <div className="pp-more">
          {more.map((p) => (
            <article key={p.slug} className="pp-card">
              {p.heroPoster && <img src={p.heroPoster} alt={p.title} />}
              <div>
                <strong>
                  {p.title} <span className="pp-muted">· {p.year}</span>
                </strong>
                <p>{p.statLine}</p>
                <p className="pp-muted">{p.stack.join(' · ')}</p>
                <Links links={p.links.slice(0, 2)} />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="pp-page pp-awards">
        <h2>Awards & results</h2>
        {topAwards.map((a) => <article className="pp-item pp-award" key={a.slug}>
          <strong>{a.title} · {a.rank}</strong>
          <span className="pp-muted">{a.issuer} · {a.year}</span>
          <p>{a.summary}</p>
          {a.detail && a.detail !== a.summary && <p>{a.detail}</p>}
          <p className="pp-small">{a.metrics.join(' · ')}</p>
          {a.proof?.length ? <a href={a.proof[0].src}>View proof</a> : <span className="pp-small">Proof on request</span>}
        </article>)}
        <h3>More results</h3>
        <ul className="pp-list">{awards.filter((a) => a.tier === 'more').map((a) => <li key={a.slug}>{a.year} · {a.title} · {a.issuer} · {a.rank}</li>)}</ul>
      </section>

      <section className="pp-page">
        <h2>Experience</h2>
        {experiences.map((e) => (
          <div key={e.slug} className="pp-item pp-exp">
            <strong>
              {e.role}, {e.org}
            </strong>
            <span className="pp-muted">
              {e.period} · {e.location}
            </span>
            <p>{e.summary}</p>
          </div>
        ))}

        <div className="pp-grid-2">
          <div className="pp-certifications">
            <h3>Certifications</h3>
            <ul className="pp-list">
              {certifications.map((c) => (
                <li key={c.slug}>
                  {c.verify ? <a href={c.verify.href}>{c.title}</a> : c.title}
                  <span className="pp-muted"> · {c.issuer}, {c.year}</span>
                  {c.credentialId && <div className="pp-credential">ID: {c.credentialId}</div>}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Open source</h3>
            <ul className="pp-list">
              {githubRepos.slice(0, 6).map((r) => (
                <li key={r.name}>
                  <a href={r.href}>{r.name}</a>
                  <span className="pp-muted"> · {r.language}</span>
                  <br />
                  <span className="pp-small">{r.description}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="pp-closing">
          More work, demos and source: <a href={contact.github}>{bare(contact.github)}</a> ·{' '}
          <a href={contact.linkedin}>{bare(contact.linkedin)}</a>
        </p>
      </section>
    </div>
    </>
  );
}
