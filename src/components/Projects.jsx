import { useRef } from 'react'
import { projects } from '../data/cv.js'
import Schematic from './Schematic.jsx'

/* The diagram panel tilts toward the cursor; its layers sit at different depths. */
function TiltPanel({ children, reduced }) {
  const ref = useRef(null)
  const move = (e) => {
    if (reduced || e.pointerType !== 'mouse') return
    const r = ref.current.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    ref.current.style.setProperty('--rx', `${-py * 10}deg`)
    ref.current.style.setProperty('--ry', `${px * 14}deg`)
    ref.current.style.setProperty('--gx', `${(px + 0.5) * 100}%`)
    ref.current.style.setProperty('--gy', `${(py + 0.5) * 100}%`)
  }
  const leave = () => {
    ref.current.style.setProperty('--rx', '0deg')
    ref.current.style.setProperty('--ry', '0deg')
  }
  return (
    <div className="tilt" ref={ref} onPointerMove={move} onPointerLeave={leave} data-cursor="view">
      <div className="tilt-inner">{children}</div>
    </div>
  )
}

export default function Projects({ reduced }) {
  return (
    <section className="section projects" id="projects" aria-labelledby="projects-h">
      <div className="wrap">
        <header className="section-head">
          <h2 id="projects-h" className="h2">Things I've built</h2>
          <p className="body">
            Each one starts with a pile of documents someone dreads reading. Hover a diagram to see how it fits together.
          </p>
        </header>
        <div className="project-list">
          {projects.map((p) => (
            <article className={`project ${p.proof ? 'project-featured' : ''}`} key={p.id} aria-labelledby={`p-${p.id}`}>
              <div className="project-text">
                <p className="project-context">{p.context}</p>
                <h3 className="h3" id={`p-${p.id}`}>
                  {p.title}
                </h3>
                <p className="body">{p.summary}</p>
                {p.proof && (
                  <dl className="proof" aria-label="Measured results">
                    {p.proof.map((m) => (
                      <div key={m.n}>
                        <dt>{m.n}</dt>
                        <dd>{m.label}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                <ul className="tags" aria-label="Stack">
                  {p.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
              <TiltPanel reduced={reduced}>
                <div className="layer layer-grid" aria-hidden="true" />
                <div className="layer layer-diagram">
                  <Schematic data={p.schematic} title={p.title} />
                </div>
                <div className="layer layer-glare" aria-hidden="true" />
              </TiltPanel>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
