import { useMemo, useRef, useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { corpus, presetQuestions } from '../data/cv.js'

const STOP = new Set(
  'a an the and or of to in on for with by at is are was were be been has have had do does did what which who whom how where when why any he his him she her they them it its this that these those there about from as into can could should would i me my you your know worked work used use does experience'.split(' '),
)
// a few words recruiters type that the CV spells differently
const ALIAS = {
  llm: ['llms', 'gpt-4o', 'langchain', 'groq'],
  llms: ['llm'],
  agent: ['agents', 'agentic', 'multi-agent'],
  agents: ['agent', 'agentic', 'multi-agent'],
  agentic: ['agents'],
  databricks: ['lakehouse', 'delta', 'unity'],
  spark: ['pyspark'],
  python: ['pyspark', 'fastapi', 'flask'],
  research: ['ieee', 'paper', 'published'],
  published: ['ieee', 'paper'],
  papers: ['ieee', 'paper'],
  cloud: ['aws', 'azure'],
  based: ['chennai'],
  location: ['chennai'],
  languages: ['english', 'tamil', 'telugu'],
  vision: ['opencv', 'yolo', 'ocr', 'cnns', 'vision-language'],
  ocr: ['tesseract', 'paddleocr', 'doctr', 'scans', 'scanned'],
  scanned: ['scans', 'ocr', 'tesseract'],
  handwritten: ['handwriting'],
  extraction: ['extract', 'extracted', 'pagewise', 'tables', 'checkboxes'],
  pdf: ['pdfs', 'pymupdf', 'documents'],
  tables: ['table', 'cells'],
  healthcare: ['icd-10', 'npi', 'cpt', 'prior-authorisation'],
  accuracy: ['exact', 'silent', 'errors', 'eval'],
  tests: ['test', 'tested', 'eval'],
  documents: ['document', 'pdf', 'filings'],
  sec: ['filings', '10-k', '10-q', 'edgar'],
  finance: ['financial', 'equity', 'market', 'sec'],
  quant: ['supervisor', 'options', 'technical', 'market'],
  insider: ['form', 'alignment'],
  equity: ['research', 'report', 'scored'],
  scale: ['users', 'workers', 'redis', 'queues'],
  production: ['production-grade', 'shipped', 'deploy'],
  rag: ['retrieval', 'graphrag', 'vector'],
  mcp: ['model', 'context', 'protocol'],
  leadership: ['chairman', 'ieee', 'mentored'],
  degree: ['b.e.', 'cgpa'],
  frontend: ['react', 'angular', 'ui'],
}

const tokenize = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9.+\-/ ]/g, ' ')
    .split(/[\s/]+/)
    .map((w) => w.replace(/^[.\-]+|[.\-]+$/g, ''))
    .filter((w) => w && !STOP.has(w))

function useIndex() {
  return useMemo(() => {
    const docs = corpus.map((c) => {
      const toks = tokenize(c.text + ' ' + c.src)
      const tf = new Map()
      toks.forEach((t) => tf.set(t, (tf.get(t) || 0) + 1))
      return { ...c, tf, len: toks.length }
    })
    const df = new Map()
    docs.forEach((d) => d.tf.forEach((_, t) => df.set(t, (df.get(t) || 0) + 1)))
    const avg = docs.reduce((a, d) => a + d.len, 0) / docs.length
    const N = docs.length
    const search = (q) => {
      const base = tokenize(q)
      const terms = new Map()
      base.forEach((t) => {
        terms.set(t, 1)
        ;(ALIAS[t] || []).forEach((a) => !terms.has(a) && terms.set(a, 0.6))
        // light stemming: "agents" ~ "agent"
        if (t.endsWith('s') && t.length > 3 && !terms.has(t.slice(0, -1))) terms.set(t.slice(0, -1), 0.8)
      })
      const k1 = 1.3
      const b = 0.7
      const scored = docs.map((d) => {
        let s = 0
        const hits = []
        terms.forEach((w, t) => {
          const f = d.tf.get(t)
          if (!f) return
          const idf = Math.log(1 + (N - df.get(t) + 0.5) / (df.get(t) + 0.5))
          s += (d.src.includes(' · ') && !d.src.startsWith('Skills') ? 1.15 : 1) * w * idf * ((f * (k1 + 1)) / (f + k1 * (1 - b + (b * d.len) / avg)))
          hits.push(t)
        })
        return { doc: d, score: s, hits }
      })
      return { terms: base, expanded: terms.size - base.length, results: scored.filter((r) => r.score > 0).sort((a, b) => b.score - a.score).slice(0, 3) }
    }
    return { search, size: N }
  }, [])
}

function Marked({ text, hits, reveal }) {
  const shown = text.slice(0, reveal)
  if (!hits.length) return shown
  const re = new RegExp(`(?<![a-z0-9])(${hits.map((h) => h.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})(?![a-z0-9])`, 'gi')
  const parts = shown.split(re)
  return parts.map((p, i) => (i % 2 ? <mark key={i}>{p}</mark> : p))
}

function Passage({ r, i, reduced }) {
  const [n, setN] = useState(reduced ? r.doc.text.length : 0)
  useEffect(() => {
    if (reduced) return
    let raf
    let start
    const total = r.doc.text.length
    const delay = 250 + i * 350
    const step = (ts) => {
      start ??= ts
      const el = ts - start - delay
      if (el > 0) setN(Math.min(total, Math.floor(el * 0.6)))
      if (el * 0.6 < total) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [r, i, reduced])
  return (
    <motion.li
      className="passage"
      initial={reduced ? false : { opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: i * 0.12 }}
    >
      <div className="passage-meta">
        <span className="passage-src">{r.doc.src}</span>
        <span className="passage-score" title="BM25 relevance score">
          {r.score.toFixed(2)}
        </span>
      </div>
      <blockquote>
        <Marked text={r.doc.text} hits={r.hits} reveal={n} />
        {n < r.doc.text.length && <span className="caret" aria-hidden="true" />}
      </blockquote>
    </motion.li>
  )
}

export default function AskResume({ reduced }) {
  const { search, size } = useIndex()
  const [q, setQ] = useState('')
  const [run, setRun] = useState(null)
  const inputRef = useRef(null)

  const ask = (text) => {
    const query = text.trim()
    if (!query) {
      inputRef.current?.focus()
      return
    }
    setQ(query)
    const t0 = performance.now()
    const out = search(query)
    setRun({ id: Date.now(), query, ...out, ms: performance.now() - t0 })
  }

  return (
    <section className="ask section" id="ask" aria-labelledby="ask-h">
      <div className="wrap ask-grid">
        <div className="ask-intro">
          <h2 id="ask-h" className="h2">Ask my résumé</h2>
          <p className="body">
            Skip the skim. Type a question and a small retriever running in your browser searches {size} passages from my
            CV and returns the three best matches, with its scores. No language model, no made-up answers, just the source
            text.
          </p>
          <ul className="chips" aria-label="Example questions">
            {presetQuestions.map((p) => (
              <li key={p}>
                <button type="button" className="chip" onClick={() => ask(p)}>
                  {p}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="console">
          <form
            className="console-form"
            onSubmit={(e) => {
              e.preventDefault()
              ask(q)
            }}
          >
            <label htmlFor="ask-input" className="console-label">
              Your question
            </label>
            <div className="console-row">
              <input
                id="ask-input"
                ref={inputRef}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="e.g. Has he used LangGraph?"
                autoComplete="off"
              />
              <button type="submit" className="btn btn-solid btn-sm">
                Search
              </button>
            </div>
          </form>

          <div className="console-out" aria-live="polite">
            <AnimatePresence mode="wait">
              {!run && (
                <motion.p key="empty" className="console-empty" exit={{ opacity: 0 }}>
                  Pick an example on the left or ask about a tool, a company or a skill.
                </motion.p>
              )}
              {run && (
                <motion.div key={run.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <ol className="trace" aria-label="Retrieval steps">
                    <li>
                      Read <b>{run.terms.length}</b> key {run.terms.length === 1 ? 'term' : 'terms'}
                      {run.expanded > 0 && <>, plus {run.expanded} related</>}
                      <span className="terms">{run.terms.slice(0, 8).join(', ') || 'none'}</span>
                    </li>
                    <li>
                      Scored {size} passages with BM25 in <b>{run.ms < 1 ? '<1' : run.ms.toFixed(1)} ms</b>
                    </li>
                    <li>
                      Kept the top <b>{run.results.length}</b>
                    </li>
                  </ol>
                  {run.results.length ? (
                    <ol className="passages">
                      {run.results.map((r, i) => (
                        <Passage key={run.id + '-' + i} r={r} i={i} reduced={reduced} />
                      ))}
                    </ol>
                  ) : (
                    <p className="console-empty">
                      No passage contains those words. Try a tool like “LangGraph”, a company like “Zoho”, or a topic
                      like “research”.
                    </p>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
