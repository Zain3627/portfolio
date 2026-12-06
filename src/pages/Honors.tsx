import { BadgeCheck, Cpu, Sigma, Trophy } from 'lucide-react'
import { FileLinks, Layout, PageHeader } from '../components'
import type { HonorCategory } from '../data'
import { honorCategories, honorHighlights, honors } from '../data'

const icons: Record<HonorCategory, typeof Trophy> = {
  cp: Trophy,
  ai: Cpu,
  science: Sigma,
  cert: BadgeCheck,
}

export default function HonorsPage() {
  return (
    <Layout>
      <PageHeader title="Honors & certificates">
        <p>Competitions, awards, and certificates, grouped by field. Each card links to the original certificate.</p>
      </PageHeader>

      <dl className="glance glance--honors" aria-label="Highlights">
        {honorHighlights.map((h) => (
          <div key={h.label}><dt>{h.label}</dt><dd>{h.value}</dd></div>
        ))}
      </dl>

      <nav className="jump-nav" aria-label="Categories">
        {honorCategories.map((c) => {
          const Icon = icons[c.id]
          return (
            <a key={c.id} href={`#${c.id}`}>
              <Icon size={15} aria-hidden="true" />{c.title}
              <span>{honors.filter((h) => h.category === c.id).length}</span>
            </a>
          )
        })}
      </nav>

      {honorCategories.map((c) => {
        const Icon = icons[c.id]
        return (
          <section key={c.id} id={c.id} className="honor-section" aria-labelledby={`${c.id}-title`}>
            <header className="honor-section-head">
              <span className="field-icon" aria-hidden="true"><Icon size={20} /></span>
              <div>
                <h2 id={`${c.id}-title`}>{c.title}</h2>
                <p>{c.description}</p>
              </div>
            </header>
            <div className="honor-grid">
              {honors.filter((h) => h.category === c.id).map((h) => (
                <article key={h.title} className="honor-card">
                  <div className="honor-card-top">
                    <p className="honor-result">{h.result}</p>
                    <time>{h.date}</time>
                  </div>
                  <h3>{h.title}</h3>
                  <p>{h.detail}</p>
                  <FileLinks links={h.files} />
                </article>
              ))}
            </div>
          </section>
        )
      })}
    </Layout>
  )
}
