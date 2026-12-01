import { education, experiences } from '../data/experience';
import { site } from '../data/site';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function Experience() {
  useDocumentMeta({ title: 'Experience', description: site.experienceLede });
  return (
    <>
      <header className="page-header shell">
        <h1 className="display">Where I’ve worked.</h1>
        <p className="lede">{site.experienceLede}</p>
      </header>
      <section className="shell page-content">
        <div>
          <ul className="timeline">
            {experiences.map((experience) => (
              <li key={experience.slug}>
                <div className="content-heading-row">
                  <h2 className="headline">{experience.role}</h2>
                  <span className="footnote experience-date">
                    {experience.period} · {experience.location}
                  </span>
                </div>
                <p className="experience-org">{experience.org}</p>
                <p className="body experience-summary">{experience.summary}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="experience-sections">
          <div>
            <section>
              <h2 className="title">Education</h2>
              <div className="education-list">
                {education.map((item) => (
                  <div key={item.slug}>
                    <div className="content-heading-row">
                      <h3 className="headline">{item.school}</h3>
                      <span className="footnote numeral">{item.period}</span>
                    </div>
                    <p className="body">
                      {item.degree} · {item.location}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>
          <div>
            <section>
              <h2 className="title">Focus areas</h2>
              <p className="body">{site.knowsAbout.join(', ')}</p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
