import { HelpCircle } from 'lucide-react'
import { FileLinks, Gallery, Layout, PageHeader } from '../components'
import { augmentationStudy, researchNotes, selectionStudy } from '../data'

const me = /Zain Tamer/

function Authors({ names }: { names: string[] }) {
  return (
    <p className="pub-authors">
      {names.map((n, i) => (
        <span key={n}>
          {me.test(n) ? <strong>{n}</strong> : n}
          {i < names.length - 1 ? ', ' : ''}
        </span>
      ))}
    </p>
  )
}

function Findings({ items }: { items: string[] }) {
  return (
    <div className="findings">
      <h3>Key findings</h3>
      <ul className="plain-bullets">
        {items.map((f) => <li key={f}>{f}</li>)}
      </ul>
    </div>
  )
}

export default function ResearchPage() {
  const notes = researchNotes

  return (
    <Layout>
      <PageHeader title="Research">
        <blockquote className="page-quote">
          <p>“What I cannot create, I do not understand.”</p>
          <footer>Richard Feynman</footer>
        </blockquote>
        <p>So I read the original papers, rebuild the ideas, and test the claims myself.</p>
      </PageHeader>

      {/* ── Featured: Research Notes ── */}
      <article className="spotlight" aria-labelledby="notes-title">
        <p className="pub-meta">
          <span className="badge badge--live">{notes.status}</span>
          <span className="badge">Open-source review project</span>
          <time>{notes.date}</time>
        </p>
        <h2 id="notes-title" className="spotlight-title">{notes.title}</h2>
        <p className="pub-role">{notes.role}</p>
        <p className="pub-abstract">{notes.abstract}</p>

        <h3 className="spotlight-sub">Important papers reviewed so far</h3>
        <ol className="paper-timeline">
          {notes.reviewed.map((p) => (
            <li key={p.short}>
              <a href={p.href} target="_blank" rel="noreferrer">
                <span className="paper-year">{p.year}</span>
                <span className="paper-dot" aria-hidden="true" />
                <strong>{p.short}</strong>
                <span className="paper-area">{p.area}</span>
                <small>{p.idea}</small>
              </a>
            </li>
          ))}
        </ol>

        <div className="spotlight-grid">
          <div>
            <h3 className="spotlight-sub">How every review is structured</h3>
            <ol className="framework">
              {notes.framework.map((step) => <li key={step}>{step}</li>)}
            </ol>
          </div>
          <aside className="excerpt" aria-label={notes.openQuestion.label}>
            <p className="excerpt-label"><HelpCircle size={16} aria-hidden="true" />{notes.openQuestion.label}</p>
            <p>{notes.openQuestion.text}</p>
            <a href={notes.openQuestion.href} target="_blank" rel="noreferrer">{notes.openQuestion.source} →</a>
          </aside>
        </div>

        <h3 className="spotlight-sub">My contributions</h3>
        <ul className="plain-bullets">
          {notes.contributions.map((c) => <li key={c}>{c}</li>)}
        </ul>

        <FileLinks links={notes.links} />
      </article>

      {/* ── Studies ── */}
      <section className="part" aria-labelledby="studies-title">
      <header className="part-header">
        <p className="part-kicker">Completed research</p>
        <h2 id="studies-title">Studies</h2>
        <p>Controlled experiments, each written up as a report you can read.</p>
      </header>

      <article className="study" aria-labelledby="aug-title">
        <p className="pub-meta">
          <span className="badge">{augmentationStudy.kind}</span>
          <time>{augmentationStudy.date}</time>
        </p>
        <h3 id="aug-title" className="study-title">{augmentationStudy.title}</h3>
        <Authors names={augmentationStudy.authors} />
        <p className="pub-role">{augmentationStudy.supervisor}</p>
        <blockquote className="pub-question">{augmentationStudy.question}</blockquote>
        <p className="pub-abstract">{augmentationStudy.abstract}</p>
        <Findings items={augmentationStudy.findings} />
        <Gallery media={augmentationStudy.figures} title="Augmentation study" />
        <FileLinks links={augmentationStudy.links} />
      </article>

      <article className="study" aria-labelledby="sel-title">
        <p className="pub-meta">
          <span className="badge">{selectionStudy.kind}</span>
          <time>{selectionStudy.date}</time>
        </p>
        <h3 id="sel-title" className="study-title">{selectionStudy.title}</h3>
        <Authors names={selectionStudy.authors} />
        <p className="pub-role">{selectionStudy.context}</p>
        <p className="pub-abstract">{selectionStudy.abstract}</p>
        <Findings items={selectionStudy.findings} />
        <FileLinks links={selectionStudy.links} />
      </article>
      </section>
    </Layout>
  )
}
