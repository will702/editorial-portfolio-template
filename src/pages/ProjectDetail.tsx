import { Link, useParams } from 'react-router-dom';
import { projects, type Project } from '../data/projects';
import { DeviceFrame } from '../components/DeviceFrame';
import { BrowserFrame } from '../components/BrowserFrame';
import { AutoVideo } from '../components/AutoVideo';
import { YouTubeLite } from '../components/YouTubeLite';
import { ArrowIcon } from '../components/ArrowIcon';
import { NotFound } from './NotFound';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

type GalleryItem = NonNullable<Project['gallery']>[number];

/** Renders a gallery image in the frame that suits its shape — phone, tablet, laptop, browser, or plain card. */
function GalleryFrame({
  item,
  title,
  width,
}: {
  item: GalleryItem;
  title: string;
  width?: number;
}) {
  if (item.frame === 'browser') {
    return (
      <BrowserFrame title={title} width={width}>
        <img src={item.src} alt={item.alt} loading="lazy" decoding="async" />
      </BrowserFrame>
    );
  }
  if (item.frame === 'plain') {
    return (
      <div className="plain-shot" style={width ? { width } : undefined}>
        <img src={item.src} alt={item.alt} loading="lazy" decoding="async" />
      </div>
    );
  }
  if (item.frame === 'ipad') {
    return (
      <DeviceFrame variant="ipad" width={width}>
        <img src={item.src} alt={item.alt} loading="lazy" decoding="async" />
      </DeviceFrame>
    );
  }
  if (item.frame === 'mac') {
    return (
      <DeviceFrame variant="mac" width={width}>
        <img src={item.src} alt={item.alt} loading="lazy" decoding="async" />
      </DeviceFrame>
    );
  }
  return (
    <DeviceFrame width={width}>
      <img src={item.src} alt={item.alt} loading="lazy" decoding="async" />
    </DeviceFrame>
  );
}

type GalleryKind = 'desktop' | 'phone' | 'ipad' | 'plain';
function galleryKind(item: GalleryItem): GalleryKind {
  return item.frame === 'browser' || item.frame === 'mac' ? 'desktop' : item.frame ?? 'phone';
}
const galleryLabels: Record<GalleryKind, string> = { desktop: 'Desktop', phone: 'Mobile', ipad: 'iPad', plain: 'Images' };
function groupGallery(items: GalleryItem[]) {
  const groups = new Map<GalleryKind, GalleryItem[]>();
  for (const item of items) {
    const kind = galleryKind(item);
    const group = groups.get(kind) ?? [];
    group.push(item);
    groups.set(kind, group);
  }
  return [...groups];
}

export function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);
  useDocumentMeta(
    project ? { title: project.title, description: project.tagline } : { title: 'Project not found' },
  );
  if (!project) return <NotFound />;
  const galleryGroups = groupGallery(project.gallery ?? []);
  const others = projects.filter((item) => item.slug !== project.slug).slice(0, 3);

  return (
    <>
      <header className="page-header shell">
        <nav aria-label="Breadcrumb" className="footnote detail-breadcrumb">
          <Link to="/work">Work</Link>
          <span aria-hidden="true"> / </span>
          <span>{project.title}</span>
        </nav>
        <h1 className="display-xl detail-title">{project.title}</h1>
        <p className="lede">{project.tagline}</p>
      </header>
      {(project.youtubeId || project.heroVideo || project.gallery?.length) && (
        <div className="shell detail-media">
          <div>
            {project.youtubeId ? (
              <div className="detail-hero detail-hero-yt">
                <YouTubeLite
                  id={project.youtubeId}
                  title={`${project.title}: full demo video`}
                  poster={project.heroPoster}
                />
              </div>
            ) : project.heroVideo ? (
              <div className="detail-hero">
                <AutoVideo
                  src={project.heroVideo}
                  poster={project.heroPoster}
                  controls
                  label={`${project.title} demo`}
                />
              </div>
            ) : project.heroPoster ? (
              <div className="detail-hero">
                <img src={project.heroPoster} alt={`${project.title} output`} />
              </div>
            ) : (
              <div className="detail-gallery-preview">
                {project.gallery?.slice(0, 3).map((item) => (
                  <div className={`gallery-item gallery-item-${galleryKind(item)}`} key={item.src}><GalleryFrame item={item} title={project.title} /></div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
      <section className="shell detail-layout">
        <aside className="detail-sidebar" aria-label="Project information">
          <dl className="detail-meta">
            <div>
              <dt>Year</dt>
              <dd className="numeral">{project.year}</dd>
            </div>
            <div>
              <dt>Role</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt>Stack</dt>
              <dd>
                {project.stack.map((item) => (
                  <span className="detail-meta-line" key={item}>
                    {item}
                  </span>
                ))}
              </dd>
            </div>
            <div>
              <dt>Links</dt>
              <dd>
                {project.links.map((link) => (
                  <a
                    key={link.href}
                    className="link-arrow"
                    href={link.href}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    {link.label}
                    <ArrowIcon />
                  </a>
                ))}
              </dd>
            </div>
            <div>
              <dt>Metrics</dt>
              <dd>
                {project.metrics.map((metric) => (
                  <p className="headline numeral" key={metric}>
                    {metric}
                  </p>
                ))}
              </dd>
            </div>
          </dl>
        </aside>
        <div className="detail-story">
          {(['problem', 'approach', 'result'] as const).map((key) => (
            <div className="detail-story-block" key={key}>
              <h2 className="title">{key[0].toUpperCase() + key.slice(1)}</h2>
              <p className="body">{project.story[key]}</p>
            </div>
          ))}
          <div className="detail-story-block">
            <h2 className="title">Why it matters</h2>
            <p className="body">{project.motivation}</p>
          </div>
        </div>
      </section>
      <section className="shell detail-followup">
        {project.gallery && project.gallery.length > 0 && (
          <div className="detail-gallery-reveal">
            <h2 className="title">Screenshots</h2>
            <div className="shot-gallery">
              {galleryGroups.map(([kind, items]) => (
                <div className="shot-group" key={kind}>
                  {galleryGroups.length > 1 && <p className="footnote shot-group-label">{galleryLabels[kind]}</p>}
                  <div className={`shot-grid shot-grid-${kind}${kind === 'desktop' && items.length >= 3 && items.length % 2 === 1 ? ' shot-grid-feature' : ''}`}>
                    {items.map((item) => (
                      <div className="gallery-item" key={item.src}>
                        <GalleryFrame item={item} title={project.title} />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        <div>
          <h2 className="title">More work</h2>
          <ul className="ruled">
            {others.map((item) => (
              <li key={item.slug}>
                <Link to={`/work/${item.slug}`} className="ruled-row more-work-row">
                  <span className="footnote numeral">{item.year}</span>
                  <div>
                    <h3 className="headline">{item.title}</h3>
                    <p className="body">{item.tagline}</p>
                  </div>
                  <span className="link-arrow">
                    <ArrowIcon />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
