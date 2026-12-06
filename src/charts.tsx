import { ivrModels } from './data'

// Project diagrams and the IVR latency chart. The chart's colour comes from the
// --series-1 token; text always uses text tokens.

// ─── IVR project: model latency and the pipeline diagram ─────────────────────

export function LatencyChart() {
  const max = 30
  return (
    <div className="chart-block">
      <p className="chart-title">Latency per message (batch of 1). All three reached about 99.5% validation macro-F1.</p>
      <div className="hbars">
        {ivrModels.map((m) => (
          <div key={m.model} className={`hbar${m.chosen ? ' is-chosen' : ''}`}>
            <span className="hbar-label">{m.model}<small>{m.params}</small></span>
            <span className="hbar-track">
              <span className="hbar-fill" style={{ width: `${(m.latencyMs / max) * 100}%` }} />
              <span className="hbar-value">{m.latencyMs} ms{m.chosen ? ' · selected' : ''}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

type Step = { title: string; text: string }

function Pipeline({ steps, input, output, compact, label }: { steps: Step[]; input: string; output: string[]; compact: boolean; label: string }) {
  return (
    <div className={`pipeline${compact ? ' pipeline--compact' : ''}`} aria-label={label}>
      <div className="pipeline-input">{input}</div>
      <ol>
        {steps.map((s, i) => (
          <li key={s.title}>
            <span className="pipeline-index">{i + 1}</span>
            <strong>{s.title}</strong>
            {!compact && <small>{s.text}</small>}
          </li>
        ))}
      </ol>
      <div className="pipeline-output">{output.map((o) => <span key={o}>{o}</span>)}</div>
    </div>
  )
}

const ivrSteps: Step[] = [
  { title: 'Data', text: '26,872 support messages, deduplicated' },
  { title: 'Split', text: 'Stratified 70 / 10 / 20' },
  { title: 'Compare', text: 'ELECTRA · MiniLM · DistilBERT' },
  { title: 'Select', text: 'Macro-F1, then latency' },
  { title: 'Compress', text: 'ONNX + INT8, parity-gated' },
  { title: 'Retrain', text: 'Versioned, atomic publish' },
]

export function IvrDiagram({ compact = false }: { compact?: boolean }) {
  return (
    <Pipeline steps={ivrSteps} compact={compact} input="“I want to cancel my order”" output={['cancel_order', '99.75% macro-F1']}
      label="Pipeline: data, split, compare three transformers, select, compress, retrain" />
  )
}

const mipsSteps: Step[] = [
  { title: 'Fetch', text: 'PC addresses instruction memory; PC + 4' },
  { title: 'Decode', text: 'Control unit reads the opcode' },
  { title: 'Registers', text: 'Read two of 32 registers; sign-extend' },
  { title: 'Execute', text: 'ALU control picks add, sub, and, or, nor, slt' },
  { title: 'Memory', text: 'lw reads, sw writes data memory' },
  { title: 'Write back', text: 'Result or loaded word to a register; beq branches' },
]

export function MipsDiagram({ compact = false }: { compact?: boolean }) {
  return (
    <Pipeline steps={mipsSteps} compact={compact} input="add $v0, $a0, $a1" output={['R-type', 'lw', 'sw', 'beq']}
      label="Single-cycle MIPS datapath: fetch, decode, registers, execute, memory, write back" />
  )
}

const sicxeSource = [
  ['FIRST', '+STL', '@RETADR'],
  ['', 'LDB', '#LENGTH'],
  ['', 'BASE', 'LENGTH'],
  ['CLOOP', 'JSUB', 'RDREC'],
  ['', '+LDA', '#4096'],
  ['LENGTH', 'WORD', '5'],
]

const sicxeObject = ['HCOPY  000000 001035', 'T000000 14 16101023 69200A 4B200A …', 'T001023 10 48454C4C4F B840 …', 'M000001 05', 'E000000']

export function SicxeDiagram({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`code-flow${compact ? ' code-flow--compact' : ''}`} aria-label="SIC/XE source program on the left, assembled object program on the right">
      <div className="code-pane">
        <p className="code-pane-title">input.txt · assembly</p>
        <pre>{sicxeSource.map((r) => `${r[0].padEnd(7)}${r[1].padEnd(6)}${r[2]}`).join('\n')}</pre>
      </div>
      <div className="code-arrow" aria-hidden="true">
        <span>Pass 1</span>
        <i>→</i>
        <span>Pass 2</span>
      </div>
      <div className="code-pane">
        <p className="code-pane-title">HTME.txt · object program</p>
        <pre>{sicxeObject.join('\n')}</pre>
      </div>
    </div>
  )
}

export function ProjectDiagram({ kind, compact = false }: { kind: 'ivr' | 'mips' | 'sicxe'; compact?: boolean }) {
  if (kind === 'ivr') return <IvrDiagram compact={compact} />
  if (kind === 'mips') return <MipsDiagram compact={compact} />
  return <SicxeDiagram compact={compact} />
}
