import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BrainCircuit,
  CodeXml,
  Download,
  FileText,
  FlaskConical,
  GraduationCap,
  Mail,
  MapPin,
  MessageSquareText,
  Phone,
  ScanFace,
} from 'lucide-react'
import { GitHubIcon, Layout, LinkedInIcon, Section } from '../components'
import { IvrDiagram } from '../charts'
import type { Field } from '../data'
import {
  augmentationStudy,
  cvs,
  education,
  fields,
  interests,
  keyFacts,
  onlineProfiles,
  profile,
  profilePhoto,
  researchNotes,
  skillGroups,
} from '../data'

function ProfileIcon({ label }: { label: string }) {
  if (label === 'GitHub') return <GitHubIcon />
  if (label === 'LinkedIn') return <LinkedInIcon />
  return <span className="text-icon" aria-hidden="true">{label === 'Codeforces' ? 'CF' : label === 'Hugging Face' ? 'HF' : 'K'}</span>
}

const fieldIcons: Record<Field['icon'], typeof FlaskConical> = {
  research: FlaskConical,
  nlp: MessageSquareText,
  ml: BrainCircuit,
  vision: ScanFace,
  code: CodeXml,
}

// Decorative self-attention map: one query word attending to the rest of a sentence.
function AttentionArt() {
  const tokens = ['Curiosity', 'is', 'the', 'engine', 'of', 'learning']
  const weights = [1, 0.15, 0.1, 0.8, 0.25, 1]
  const focus = 5
  const W = 720
  const step = W / tokens.length
  const cx = (i: number) => step * i + step / 2
  return (
    <figure className="attention-art" aria-hidden="true">
      <svg viewBox={`0 6 ${W} 106`}>
        {tokens.map((_, i) =>
          i === focus ? null : (
            <path
              key={i}
              d={`M${cx(focus)},78 Q${(cx(focus) + cx(i)) / 2},${78 - 18 - Math.abs(i - focus) * 9} ${cx(i)},78`}
              fill="none"
              stroke="var(--accent)"
              strokeOpacity={0.15 + weights[i] * 0.75}
              strokeWidth={0.75 + weights[i] * 3}
              strokeLinecap="round"
            />
          ),
        )}
        {tokens.map((t, i) => (
          <g key={t + i}>
            <rect x={cx(i) - step / 2 + 5} y={84} width={step - 10} height={24} rx={5}
              fill="var(--accent)" fillOpacity={i === focus ? 1 : weights[i] * 0.22} />
            <text x={cx(i)} y={100} textAnchor="middle" className={i === focus ? 'token token--focus' : 'token'}>{t}</text>
          </g>
        ))}
      </svg>
    </figure>
  )
}

export default function HomePage() {
  return (
    <Layout>
      <section className="hero" aria-labelledby="hero-name">
        <div className="hero-copy">
          <p className="eyebrow">{profile.headline}</p>
          <h1 id="hero-name">{profile.name}</h1>
          <p className="hero-fullname">Full name: {profile.fullName}</p>
          <p className="hero-statement">{profile.statement}</p>
          <ul className="hero-meta">
            <li><GraduationCap size={16} aria-hidden="true" />{profile.affiliation}</li>
            <li><MapPin size={16} aria-hidden="true" />{profile.location}</li>
          </ul>
          <div className="hero-actions">
            <Link className="button button--primary" to="/research">Explore my research <ArrowRight size={16} aria-hidden="true" /></Link>
            <Link className="button" to="/projects">View projects</Link>
            <a className="button" href={`mailto:${profile.email}`}><Mail size={16} aria-hidden="true" /> Email me</a>
          </div>
          <div className="cv-links" aria-label="CV downloads">
            {cvs.map((cv) => (
              <a key={cv.label} className="pill-link" href={cv.href} target="_blank" rel="noreferrer" title={cv.description}>
                <FileText size={13} aria-hidden="true" /> {cv.label}
              </a>
            ))}
          </div>
          <ul className="hero-links">
            {onlineProfiles.map((p) => (
              <li key={p.label}>
                <a href={p.href} target="_blank" rel="noreferrer"><ProfileIcon label={p.label} />{p.label}</a>
              </li>
            ))}
          </ul>
        </div>
        <div className="hero-portrait">
          <img src={profilePhoto} alt={profile.fullName} />
          <p className="hero-status"><span aria-hidden="true" />Applying to NLP master’s programs · open to AI roles</p>
        </div>
        <AttentionArt />
      </section>

      <dl className="facts" aria-label="Key facts">
        {keyFacts.map((fact) => (
          <div key={fact.label}>
            <dt>{fact.to ? <Link to={fact.to}>{fact.label}</Link> : fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>

      <Section id="interests" title="Research interests" note="Each one is backed by work you can open">
        <ol className="interest-grid">
          {interests.map((item, i) => (
            <li key={item.title} className="interest-card">
              <span className="interest-index">{String(i + 1).padStart(2, '0')}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <p className="interest-evidence">
                {item.evidence.map((e) => <Link key={e.label} to={e.to}>{e.label}</Link>)}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="selected" title="Selected work">
        <div className="feature-grid">
          <Link to="/research" className="feature-card feature-card--wide">
            <div className="feature-visual feature-visual--papers" aria-hidden="true">
              {researchNotes.reviewed.map((p) => (
                <span key={p.short}><small>{p.year}</small>{p.short}</span>
              ))}
            </div>
            <div className="feature-body">
              <p className="feature-kicker"><span className="badge badge--live">Ongoing</span> Research · open source</p>
              <h3>{researchNotes.title}</h3>
              <p>In-depth, critical reviews of the papers behind modern language models, from Word2Vec to the Transformer, BERT, Mixture-of-Experts, and Conformer.</p>
            </div>
          </Link>
          <Link to="/projects/ai-aided-ivr-routing-companion" className="feature-card">
            <div className="feature-visual"><IvrDiagram compact /></div>
            <div className="feature-body">
              <p className="feature-kicker">NLP · 2026</p>
              <h3>Transformer intent classifier</h3>
              <p>Three fine-tuned transformers compared under one pipeline; the winner runs in 7.2 ms at 99.75% macro-F1.</p>
            </div>
          </Link>
          <Link to="/research" className="feature-card">
            <div className="feature-visual feature-visual--image">
              <img src={augmentationStudy.figures[1].src} alt="" loading="lazy" />
            </div>
            <div className="feature-body">
              <p className="feature-kicker">Computer vision · 2025</p>
              <h3>Data augmentation on Caltech-101</h3>
              <p>A controlled study of when augmentation helps a CNN from scratch versus a pretrained EfficientNet.</p>
            </div>
          </Link>
        </div>
      </Section>

      <Section id="fields" title="What I work on">
        <div className="field-grid">
          {fields.map((f) => {
            const Icon = fieldIcons[f.icon]
            return (
              <article key={f.title} className="field-card">
                <span className="field-icon" aria-hidden="true"><Icon size={20} /></span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
                <p className="field-highlight">{f.highlight}</p>
                <p className="field-links">
                  {f.work.map((w) => <Link key={w.label} to={w.to}>{w.label}</Link>)}
                </p>
              </article>
            )
          })}
        </div>
      </Section>

      <Section id="education" title="Education">
        <ol className="entry-list">
          {education.map((entry) => (
            <li key={entry.institution} className="entry">
              <img className="entry-logo" src={entry.logo} alt="" />
              <div className="entry-body">
                <div className="entry-head">
                  <h3>{entry.degree}</h3>
                  <span className="entry-date">{entry.period}</span>
                </div>
                <p className="entry-org">{entry.institution}</p>
                <ul className="plain-bullets">
                  {entry.highlights.map((h) => <li key={h}>{h}</li>)}
                </ul>
                {entry.related && <p><Link className="more-link" to={entry.related.to}>{entry.related.label} →</Link></p>}
                {entry.coursework && (
                  <details className="disclosure">
                    <summary>Relevant coursework</summary>
                    <p className="coursework">{entry.coursework.join(' · ')}</p>
                  </details>
                )}
                {entry.transcriptUrl && (
                  <p>
                    <a className="pill-link" href={entry.transcriptUrl} download="Zain-Tamer-unofficial-transcript.pdf">
                      <Download size={13} aria-hidden="true" /> Unofficial transcript
                    </a>
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="skills" title="Skills">
        <div className="skill-table">
          {skillGroups.map((group) => (
            <div key={group.title} className="skill-row">
              <h3>{group.title}</h3>
              <ul>
                {group.skills.map((s) => (
                  <li key={s.name}>
                    {s.icon && <img src={s.icon} alt="" />}
                    {s.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section id="contact" title="Contact">
        <div className="contact-card">
          <p>
            Email is the best way to reach me, for research conversations, graduate study, or AI roles. I am open
            to local, remote, and international opportunities.
          </p>
          <ul className="contact-list">
            <li><Mail size={16} aria-hidden="true" /><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
            <li><Phone size={16} aria-hidden="true" /><a href={profile.phoneHref}>{profile.phone}</a></li>
            <li><MapPin size={16} aria-hidden="true" />{profile.location}</li>
          </ul>
          <div className="cv-links">
            {cvs.map((cv) => (
              <a key={cv.label} className="pill-link" href={cv.href} download={cv.file} title={cv.description}>
                <Download size={13} aria-hidden="true" /> {cv.label}
              </a>
            ))}
          </div>
        </div>
      </Section>
    </Layout>
  )
}
