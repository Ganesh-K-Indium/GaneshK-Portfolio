import { useState } from 'react'
import { profile } from '../data/cv.js'
import Magnetic from './Magnetic.jsx'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }
  return (
    <footer className="contact" id="contact" aria-labelledby="contact-h">
      <div className="wrap">
        <h2 id="contact-h" className="contact-title">
          Got a pile of documents nobody wants to read?
        </h2>
        <p className="contact-sub">Send it my way, or just say hello.</p>
        <div className="contact-mail">
          <a href={`mailto:${profile.email}`} className="mail-link">
            {profile.email}
          </a>
          <button type="button" className="btn btn-line btn-sm" onClick={copy} aria-live="polite">
            {copied ? 'Copied' : 'Copy email'}
          </button>
        </div>
        <ul className="contact-links">
          <li>
            <Magnetic>
              <a className="btn btn-line" href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </Magnetic>
          </li>
          <li>
            <Magnetic>
              <a className="btn btn-line" href={profile.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
            </Magnetic>
          </li>
          <li>
            <Magnetic>
              <a className="btn btn-solid" href={profile.resume} target="_blank" rel="noreferrer">
                Open résumé (PDF)
              </a>
            </Magnetic>
          </li>
        </ul>
        <p className="colophon">
          Ganesh K, {profile.location}. Designed and built by hand, {new Date().getFullYear()}.
        </p>
      </div>
    </footer>
  )
}
