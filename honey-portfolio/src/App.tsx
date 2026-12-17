import { useRef, useState } from 'react'
import SkillCircle from './SkillCircle'
import {
  areas, certificates, education, experience, profile, projects, skills,
  type Area, type Project,
} from './data'

const sections = [
  ['about', 'About'],
  ['skills', 'Skills'],
  ['projects', 'Projects'],
  ['background', 'Background'],
  ['certificates', 'Certificates'],
  ['contact', 'Contact'],
]

function ThemeButton() {
  const [theme, setTheme] = useState(document.documentElement.dataset.theme ?? 'light')
  const next = theme === 'dark' ? 'light' : 'dark'
  return (
    <button
      type="button"
      className="theme"
      aria-label={`Switch to ${next} mode`}
      onClick={() => {
        document.documentElement.dataset.theme = next
        try {
          localStorage.setItem('theme', next)
        } catch {
          // Storage is blocked: the choice still lasts for this visit.
        }
        setTheme(next)
      }}
    >
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor" />
      </svg>
      {next === 'dark' ? 'Dark' : 'Light'}
    </button>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="top" onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      <a className="brand" href="#home">Honey Grace</a>
      <nav id="menu" className={open ? 'shown' : ''} aria-label="Main">
        {sections.map(([id, label]) => (
          <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>
        ))}
      </nav>
      <ThemeButton />
      <button
        type="button" className="menu-button"
        aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}
      >
        {open ? 'Close' : 'Menu'}
      </button>
    </header>
  )
}

function Links({ project }: { project: Project }) {
  return (
    <p className="links">
      <a href={project.live} target="_blank" rel="noreferrer" aria-label={`Visit ${project.title}`}>Visit site</a>
      {project.code && (
        <a href={project.code} target="_blank" rel="noreferrer" aria-label={`Code for ${project.title}`}>View code</a>
      )}
    </p>
  )
}

function Projects() {
  return (
    <section id="projects">
      <h2>Projects</h2>
      <div className="featured">
        {projects.filter((p) => p.featured).map((p) => (
          <article key={p.title}>
            <img src={p.image} alt={`Screenshot of ${p.title}`} width="1120" height="700" loading="lazy" />
            <div>
              <h3>{p.title}</h3>
              <p>{p.about}</p>
              <p className="note">{p.note}</p>
              <Links project={p} />
            </div>
          </article>
        ))}
      </div>
      <div className="more">
        {projects.filter((p) => !p.featured).map((p) => (
          <article key={p.title}>
            {p.image ? (
              <img src={p.image} alt={`Screenshot of ${p.title}`} width="1120" height="700" loading="lazy" />
            ) : (
              <div className="no-image" aria-hidden="true">{p.title}</div>
            )}
            <h3>{p.title}</h3>
            <p>{p.about}</p>
            <p className="note">{p.note}</p>
            <Links project={p} />
          </article>
        ))}
      </div>
    </section>
  )
}

function Certificates() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [shown, setShown] = useState(certificates[0])
  return (
    <section id="certificates">
      <h2>Certificates</h2>
      <ul className="certs">
        {certificates.map((c) => (
          <li key={c.title}>
            <button
              type="button"
              onClick={() => {
                setShown(c)
                dialog.current?.showModal()
              }}
            >
              <img src={c.small} alt="" loading="lazy" />
              <span>
                <strong>{c.title}</strong>
                <span>{c.by}</span>
                <span>{c.date}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog} aria-label={shown.title}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      >
        <img src={shown.image} alt={`Certificate: ${shown.title}`} />
        <form method="dialog"><button>Close</button></form>
      </dialog>
    </section>
  )
}

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <section id="home">
          <div className="intro">
            <h1>{profile.name}</h1>
            <p className="role">{profile.role}</p>
            <p>{profile.intro}</p>
            <p className="actions">
              <a className="button" href="#projects">See my projects</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            </p>
          </div>
          <SkillCircle />
        </section>

        <section id="about" className="split">
          <h2>About me</h2>
          <div>
            {profile.about.map((text) => <p key={text} className="lead">{text}</p>)}
            <dl>
              {profile.facts.map(([label, value]) => (
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
          </div>
        </section>

        <section id="skills" className="split">
          <h2>Skills</h2>
          <div className="groups">
            {(Object.keys(areas) as Area[]).map((area) => (
              <div key={area} className={area}>
                <h3>{areas[area]}</h3>
                <ul>
                  {skills.filter((s) => s.area === area).map((s) => <li key={s.name}>{s.name}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <Projects />

        <section id="background" className="split">
          <h2>Background</h2>
          <div className="background">
            <div>
              <h3>Education</h3>
              <ol>
                {education.map((e) => (
                  <li key={e.school}>
                    <strong>{e.school}</strong>
                    <span>{e.level}</span>
                    {e.years && <span>{e.years}</span>}
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h3>Work and training</h3>
              <ol>
                {experience.map((e) => (
                  <li key={e.role}>
                    <strong>{e.role}</strong>
                    {e.detail && <span>{e.detail}</span>}
                  </li>
                ))}
                <li>
                  <strong>Electrical Installation NC II</strong>
                  <span>National Certificate</span>
                </li>
              </ol>
            </div>
          </div>
        </section>

        <Certificates />

        <section id="contact">
          <h2>Have a website in mind?</h2>
          <p>Send me a message on LinkedIn, or look through my code on GitHub.</p>
          <p className="actions">
            <a className="button" href={profile.linkedin} target="_blank" rel="noreferrer">Message me on LinkedIn</a>
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            {profile.email && <a href={`mailto:${profile.email}`}>{profile.email}</a>}
          </p>
        </section>
      </main>
      <footer>
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <a href="#home">Back to top</a>
      </footer>
    </>
  )
}
