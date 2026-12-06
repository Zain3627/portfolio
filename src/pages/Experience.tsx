import { Link } from 'react-router-dom'
import { Briefcase } from 'lucide-react'
import { FileLinks, Gallery, Layout, PageHeader, Section } from '../components'
import type { Experience } from '../data'
import { internships, leadership, teaching } from '../data'

function ExperienceEntry({ entry }: { entry: Experience }) {
  return (
    <article className="entry entry--large">
      {entry.logo ? (
        <img className={`entry-logo${entry.logoOnDark ? ' entry-logo--dark' : ''}`} src={entry.logo} alt="" />
      ) : (
        <span className="entry-logo entry-logo--icon" aria-hidden="true"><Briefcase size={22} /></span>
      )}
      <div className="entry-body">
        <div className="entry-head">
          <h3>{entry.role}</h3>
          <span className="entry-date">{entry.period}</span>
        </div>
        <p className="entry-org">{entry.organization}</p>
        <p className="entry-summary">{entry.summary}</p>
        <ul className="plain-bullets">
          {entry.points.map((p) => <li key={p}>{p}</li>)}
        </ul>

        {entry.courses && (
          <div className="course-grid">
            {entry.courses.map((course) => (
              <section key={course.title} className="course">
                <p className="course-role">{course.role}</p>
                <h4>{course.title}</h4>
                <p className="course-meta">{course.meta}</p>
                <p>{course.summary}</p>
                <details className="disclosure">
                  <summary>Topics covered</summary>
                  <ol className="topic-list">
                    {course.topics.map((t) => <li key={t}>{t}</li>)}
                  </ol>
                </details>
              </section>
            ))}
          </div>
        )}

        {entry.media && <Gallery media={entry.media} title={entry.organization} />}

        {(entry.links || entry.related) && (
          <div className="entry-links">
            {entry.links && <FileLinks links={entry.links} />}
            {entry.related && <Link className="more-link" to={entry.related.to}>{entry.related.label} →</Link>}
          </div>
        )}
      </div>
    </article>
  )
}

export default function ExperiencePage() {
  return (
    <Layout>
      <PageHeader title="Experience">
        <p className="page-motto">Take what you learn; give back what you know.</p>
        <p>An industry internship, and the communities where I learned and now teach.</p>
      </PageHeader>

      <Section id="internship" title="Internship">
        {internships.map((e) => <ExperienceEntry key={e.organization} entry={e} />)}
      </Section>

      <Section id="extracurricular" title="Extracurricular activities">
        {[...teaching, ...leadership].map((e) => <ExperienceEntry key={e.organization} entry={e} />)}
      </Section>
    </Layout>
  )
}
