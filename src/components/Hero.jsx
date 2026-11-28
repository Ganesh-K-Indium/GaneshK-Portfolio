import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { CLUSTERS } from '../data/clusters.js'
import { profile, facts } from '../data/cv.js'
import Magnetic from './Magnetic.jsx'

const PaperScene = lazy(() => import('./PaperScene.jsx'))

const headline = ['I teach machines', 'to read the', 'fine print.']

export default function Hero({ reduced }) {
  const section = useRef(null)
  const progressRef = useRef(0)
  const labelRefs = useRef([])
  const [p, setP] = useState(0)
  const [compact, setCompact] = useState(() => window.innerWidth < 900)

  useEffect(() => {
    const onScroll = () => {
      const el = section.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const span = el.offsetHeight - window.innerHeight
      const v = Math.min(1, Math.max(0, -r.top / span))
      progressRef.current = v
      setP(v)
    }
    const onResize = () => {
      setCompact(window.innerWidth < 900)
      onScroll()
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  const first = Math.max(0, 1 - p * 2.6)
  const second = Math.min(1, Math.max(0, (p - 0.55) * 3.2))

  return (
    <section className="hero" id="top">
      <div className="hero-track" ref={section}>
      <div className="hero-sticky">
        <div className="hero-canvas" data-cursor="highlight">
          <Suspense fallback={null}>
            <PaperScene progressRef={progressRef} labelRefs={labelRefs} reduced={reduced} compact={compact} />
          </Suspense>
          <div className="hero-labels" aria-hidden="true">
            {CLUSTERS.map((c, i) => (
              <span key={c} ref={(el) => (labelRefs.current[i] = el)}>
                {c}
              </span>
            ))}
          </div>
        </div>

        <div className="hero-copy wrap" style={{ opacity: first, transform: `translateY(${-p * 80}px)`, visibility: first ? 'visible' : 'hidden' }}>
          <motion.p
            className="hero-who"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Ganesh K, generative AI engineer in {profile.location}
          </motion.p>
          <h1 className="hero-title">
            {headline.map((line, i) => (
              <span className="line" key={line}>
                <motion.span
                  initial={reduced ? false : { y: '105%' }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.35 + i * 0.12, duration: 1, ease: [0.2, 0.8, 0.2, 1] }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
            {!reduced && (
              <motion.span
                className="hero-swipe"
                aria-hidden="true"
                initial={{ scaleX: 0, originX: 0 }}
                animate={{ scaleX: [0, 1, 1], originX: [0, 0, 1], opacity: [1, 1, 0] }}
                transition={{ delay: 1.3, duration: 1.4, times: [0, 0.55, 1], ease: 'easeInOut' }}
              />
            )}
          </h1>
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.8 }}
          >
            <p className="hero-lede">
              I build RAG pipelines, multi-agent systems and extraction engines that turn SEC filings, contracts, tenders
              and scanned forms into answers people can act on. Currently a Junior Data Scientist at Indium Software.
            </p>
            <div className="hero-ctas">
              <Magnetic>
                <a className="btn btn-solid" href={`mailto:${profile.email}`}>
                  Email me
                </a>
              </Magnetic>
              <Magnetic>
                <a className="btn btn-line" href={profile.resume} target="_blank" rel="noreferrer">
                  Open résumé (PDF)
                </a>
              </Magnetic>
            </div>
          </motion.div>
        </div>

        <div className="hero-copy hero-copy-2 wrap" style={{ opacity: second, transform: `translateY(${(1 - second) * 40}px)`, visibility: second ? 'visible' : 'hidden' }}>
          <p className="hero-big">Every filing is a graph nobody has drawn yet.</p>
          <p className="hero-lede">
            Chunk it, embed it, connect what relates, then let people ask it questions. That is most of my job, and these
            are the clusters I work in.
          </p>
        </div>

        <p className="hero-hint" style={{ opacity: Math.max(0, 1 - p * 5) }}>
          <span className="hint-bar" aria-hidden="true" />
          Move your cursor over the pages. Scroll to break them down.
        </p>
      </div>
      </div>

      <dl className="facts wrap" aria-label="At a glance">
        {facts.map((f) => (
          <div key={f.k}>
            <dt>{f.k}</dt>
            <dd>{f.v}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
