import { useEffect, useState } from 'react'
import Lenis from 'lenis'
import Hero from './components/Hero.jsx'
import AskResume from './components/AskResume.jsx'
import Work from './components/Work.jsx'
import Projects from './components/Projects.jsx'
import Record from './components/Record.jsx'
import Contact from './components/Contact.jsx'
import Cursor from './components/Cursor.jsx'
import { profile } from './data/cv.js'

const links = [
  ['Work', '#work'],
  ['Projects', '#projects'],
  ['Ask my résumé', '#ask'],
  ['Record', '#record'],
  ['Contact', '#contact'],
]

function useReducedMotion() {
  const q = '(prefers-reduced-motion: reduce)'
  const [r, setR] = useState(() => window.matchMedia(q).matches)
  useEffect(() => {
    const m = window.matchMedia(q)
    const on = () => setR(m.matches)
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [])
  return r
}

export default function App() {
  const reduced = useReducedMotion()
  const [lenis, setLenis] = useState(null)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    if (reduced) return
    const l = new Lenis({ lerp: 0.1 })
    let raf
    const loop = (t) => {
      l.raf(t)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    setLenis(l)
    return () => {
      cancelAnimationFrame(raf)
      l.destroy()
      setLenis(null)
    }
  }, [reduced])

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  const go = (e, hash) => {
    const el = document.querySelector(hash)
    if (!el) return
    e.preventDefault()
    if (lenis) lenis.scrollTo(el, { offset: -70 })
    else el.scrollIntoView()
    history.replaceState(null, '', hash)
  }

  return (
    <>
      <a href="#work" className="skip">
        Skip to content
      </a>
      <Cursor />
      <nav className={`nav ${scrolled ? 'is-scrolled' : ''}`} aria-label="Main">
        <a href="#top" className="nav-name" onClick={(e) => go(e, '#top')}>
          Ganesh K
        </a>
        <ul className="nav-links">
          {links.map(([label, hash]) => (
            <li key={hash}>
              <a href={hash} onClick={(e) => go(e, hash)}>
                {label}
              </a>
            </li>
          ))}
        </ul>
        <a className="btn btn-line btn-sm" href={profile.resume} target="_blank" rel="noreferrer">
          Résumé
        </a>
      </nav>
      <main>
        <Hero reduced={reduced} />
        <Work />
        <Projects reduced={reduced} />
        <AskResume reduced={reduced} />
        <Record />
      </main>
      <Contact />
    </>
  )
}
