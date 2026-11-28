import { papers, certs, honors, education, skills } from '../data/cv.js'

export default function Record() {
  return (
    <section className="section record" id="record" aria-labelledby="record-h">
      <div className="wrap">
        <header className="section-head">
          <h2 id="record-h" className="h2">On paper</h2>
          <p className="body">Research, certifications, and the things I did outside the job description.</p>
        </header>

        <div className="papers">
          {papers.map((p) => (
            <article className="paper" key={p.title}>
              <p className="paper-venue">
                {p.venue}, {p.when}
              </p>
              <h3 className="paper-title">{p.title}</h3>
              <p className="paper-note">{p.note}</p>
            </article>
          ))}
        </div>

        <div className="record-grid">
          <div>
            <h3 className="h4">Certifications</h3>
            <ul className="plain">
              {certs.map((c) => (
                <li key={c.title}>
                  <strong>{c.title}</strong>
                  <span>{c.note}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="h4">Honors and leadership</h3>
            <ul className="plain">
              {honors.map((h) => (
                <li key={h.title}>
                  <strong>{h.title}</strong>
                  <span>{h.note}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="h4">Education</h3>
            <ul className="plain">
              {education.map((e) => (
                <li key={e.school}>
                  <strong>{e.school}</strong>
                  <span>
                    {e.what}, {e.when}. {e.score}.
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="skills">
          <h3 className="h4">Toolbox</h3>
          <dl>
            {skills.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
