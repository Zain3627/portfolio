import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { FileLinks, Gallery, GitHubIcon, Layout, Section, Tags } from '../components'
import { LatencyChart, ProjectDiagram } from '../charts'
import { projectAreas, projects, projectSlug } from '../data'

export default function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const index = projects.findIndex((p) => projectSlug(p.title) === slug)
  if (index === -1) return <Navigate to="/projects" replace />

  const project = projects[index]
  const area = projectAreas.find((a) => a.id === project.area)
  const next = projects[(index + 1) % projects.length]

  return (
    <Layout>
      <article className="project-detail">
        <Link to="/projects" className="back-link"><ArrowLeft size={15} aria-hidden="true" /> All projects</Link>

        <header className="page-header">
          <p className="eyebrow">{project.subtitle}</p>
          <h1>{project.title}</h1>
          <div className="page-lead"><p>{project.summary}</p></div>
        </header>

        <dl className="detail-meta">
          <div><dt>Year</dt><dd>{project.year}</dd></div>
          {project.team && <div><dt>Team</dt><dd>{project.team}</dd></div>}
          {area && <div><dt>Area</dt><dd>{area.title}</dd></div>}
          {project.context && (
            <div><dt>Context</dt><dd><Link to={project.context.to}>{project.context.label}</Link></dd></div>
          )}
          {project.links && (
            <div><dt>Files</dt><dd><FileLinks links={project.links} /></dd></div>
          )}
          {project.github && (
            <div>
              <dt>Source</dt>
              <dd>
                <a className="pill-link" href={project.github} target="_blank" rel="noreferrer">
                  <GitHubIcon size={13} /> GitHub
                </a>
              </dd>
            </div>
          )}
        </dl>

        {project.metrics && (
          <dl className="glance metric-strip" aria-label="Results">
            {project.metrics.map((m) => <div key={m.label}><dt>{m.label}</dt><dd>{m.value}</dd></div>)}
          </dl>
        )}

        {project.diagram && (
          <Section title={project.diagram === 'sicxe' ? 'From source to object program' : project.diagram === 'mips' ? 'Datapath' : 'Pipeline'}>
            <ProjectDiagram kind={project.diagram} />
            {project.diagram === 'ivr' && <LatencyChart />}
          </Section>
        )}

        {project.media.length > 0 && (
          <Section title={project.area === 'capstone' ? 'Poster' : 'Screenshots'}>
            <Gallery media={project.media} title={project.title} />
          </Section>
        )}

        <Section title="What I built">
          <ul className="plain-bullets">
            {project.built.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </Section>

        <Section title="Outcomes">
          <ul className="plain-bullets">
            {project.outcomes.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </Section>

        {project.skills && (
          <Section title="Skills I learned">
            <Tags items={project.skills} label="Skills learned" />
          </Section>
        )}

        <Section title={project.area === 'capstone' ? 'Tools and methods' : 'Stack'}>
          <Tags items={project.tech} label="Technologies" />
        </Section>

        <nav className="next-project" aria-label="Next project">
          <span>Next project</span>
          <Link to={`/projects/${projectSlug(next.title)}`}>{next.title} →</Link>
        </nav>
      </article>
    </Layout>
  )
}
