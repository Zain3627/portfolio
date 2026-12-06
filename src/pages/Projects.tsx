import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { GitHubIcon, Layout, PageHeader, Section } from '../components'
import { ProjectDiagram } from '../charts'
import { projectAreas, projects, projectSlug } from '../data'

export default function ProjectsPage() {
  return (
    <Layout>
      <PageHeader title="Projects">
        <p className="page-motto">Learning by building.</p>
        <p>
          Each project began with something I wanted to understand and ended with something that works.
        </p>
      </PageHeader>

      {projectAreas.map((area) => (
        <Section key={area.id} id={area.id} title={area.title} note={area.description}>
          <div className="project-grid">
            {projects
              .filter((p) => p.area === area.id)
              .map((project) => {
                const slug = projectSlug(project.title)
                return (
                  <article key={slug} className="project-card">
                    <Link to={`/projects/${slug}`} className="project-thumb" tabIndex={-1} aria-hidden="true">
                      {project.diagram ? <ProjectDiagram kind={project.diagram} compact /> : project.media[0] && <img src={project.media[0].src} alt="" loading="lazy" className={project.media[0].fit === 'contain' ? 'is-contained' : undefined} />}
                    </Link>
                    <div className="project-body">
                      <p className="project-meta">
                        <span>{project.subtitle}{project.team && ` · ${project.team}`}</span>
                        <time>{project.year}</time>
                      </p>
                      <h3>
                        <Link to={`/projects/${slug}`} className="stretched-link">{project.title}</Link>
                      </h3>
                      <p className="project-summary">{project.summary}</p>
                      {project.skills ? (
                        <ul className="tags project-skills" aria-label="Skills learned">
                          {project.skills.slice(0, 5).map((s) => <li key={s}>{s}</li>)}
                        </ul>
                      ) : (
                        <p className="project-tech">{project.tech.slice(0, 5).join(' · ')}</p>
                      )}
                      <p className="project-actions">
                        <span className="more-link">Details <ArrowRight size={14} aria-hidden="true" /></span>
                        {project.github && (
                          <a className="pill-link raised" href={project.github} target="_blank" rel="noreferrer">
                            <GitHubIcon size={13} /> Code
                          </a>
                        )}
                      </p>
                    </div>
                  </article>
                )
              })}
          </div>
        </Section>
      ))}
    </Layout>
  )
}
