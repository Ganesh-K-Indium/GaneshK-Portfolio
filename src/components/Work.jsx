import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { experience } from '../data/cv.js'

function Role({ e }) {
  const [open, setOpen] = useState(false)
  const shown = open ? e.points : e.points.slice(0, 3)
  const extra = e.points.length - 3
  return (
    <li className="role">
      <div className="role-when">
        <span className="role-year">{e.year}</span>
        <span>{e.when}</span>
        <span>{e.place}</span>
      </div>
      <div className="role-body">
        <h3 className="role-company">{e.company}</h3>
        <p className="role-title">{e.role}</p>
        <p className="role-lead">{e.lead}</p>
        <ul className="role-points">
          <AnimatePresence initial={false}>
            {shown.map((p) => (
              <motion.li
                key={p}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
              >
                <span className="hl">{p}</span>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        {extra > 0 && (
          <button type="button" className="link-btn" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? 'Show fewer' : `Show ${extra} more`}
          </button>
        )}
        <ul className="tags" aria-label="Tools used">
          {e.stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </div>
    </li>
  )
}

export default function Work() {
  return (
    <section className="section work" id="work" aria-labelledby="work-h">
      <div className="wrap">
        <header className="section-head">
          <h2 id="work-h" className="h2">Where I've worked</h2>
          <p className="body">
            Four roles in three years, from front-end dashboards to agent systems that enterprise clients run in
            production.
          </p>
        </header>
        <ol className="roles">
          {experience.map((e) => (
            <Role key={e.company + e.role} e={e} />
          ))}
        </ol>
      </div>
    </section>
  )
}
