import { useEffect, useState } from 'react'
import './App.css'

const LINKS = {
  github: 'https://github.com/Md-Imam-Hasan',
  linkedin: 'https://www.linkedin.com/in/muhammad-imam-hasan/',
  medium: 'https://imamhasan0007.medium.com',
  hikmah: 'https://hikmah.net/@imamhasan0007',
  x: 'https://x.com/imamhasan114192',
  awsCert: 'https://www.credly.com/badges/4cde4985-ccce-4b6d-98ba-39ac95b6b87f/public_url',
  gcpCert: 'https://www.credly.com/badges/b4183821-dc48-41b8-8a97-a191f15ed992/public_url',
  resume: encodeURI('/Muhammad Imam Hasan Full Stack Developer.pdf'),
}

// Profile photo in /public (512px square, head and shoulders). Set to null to show a placeholder person.
const PHOTO_URL = '/profile.jpg'

const WORK = [
  {
    company: 'Brain Station 23',
    title: 'Senior Software Engineer',
    period: 'Jun 2021 - Present',
    roles: [
      { title: 'Senior Software Engineer', period: 'Jan 2025 - Present' },
      { title: 'Software Engineer', period: 'Jul 2023 - Dec 2024' },
      { title: 'Associate Software Engineer', period: 'Oct 2021 - Jun 2023' },
      { title: 'Software Engineer Trainee', period: 'Jun 2021 - Sep 2021' },
    ],
    highlights: [
      <>Building a fully serverless <strong>payment processing system</strong> with Lambda, Step Functions, API Gateway and DynamoDB, with idempotent operations and distributed locking.</>,
      <>Implemented a Saga-based rollback workflow in a Go serverless system, eliminating <strong>100% of stale ticket reservations</strong>.</>,
      <>Scoped EventBridge rules to trigger only relevant Lambdas: <strong>9x fewer function invocations</strong>.</>,
      <>Redesigned a DynamoDB schema around streams, making data fetching <strong>5x faster</strong>.</>,
      <>Built a Next.js streaming platform for a Norwegian film festival: <strong>60,000+ hours</strong> of video streamed.</>,
      <>Architecting a Keycloak identity provider for auth across internal applications; mentoring junior engineers and trainees.</>,
    ],
    footer: 'Dhaka, Bangladesh',
  },
  {
    company: 'Euclid Programming Club',
    title: 'Moderator',
    period: 'Apr 2019 - Apr 2021',
    highlights: [
      <>Mentored university juniors in programming.</>,
      <>Organized <strong>5+ programming contests</strong> and quizzes, online and onsite.</>,
    ],
    footer: 'Sylhet, Bangladesh',
  },
]

const EDUCATION = [
  { school: 'Shahjalal University of Science and Technology', degree: "Bachelor's degree in Mathematics", period: '2016 - 2020' },
  { school: 'Government Science College', degree: 'Higher Secondary Certificate, Science', period: '2012 - 2014' },
]

const PROJECTS = [
  {
    name: 'Payment Service',
    meta: 'Python · AWS Lambda · DynamoDB',
    description: 'Serverless payment processing with Stripe integration, Lambda functions and DynamoDB, built around idempotent, failure-safe payment states.',
    url: LINKS.github,
  },
  {
    name: 'Serverless Architecture',
    meta: 'AWS · Event-Driven',
    description: 'Event-driven systems using AWS Step Functions, EventBridge and AppConfig, routing events only to the functions that need them.',
    url: LINKS.github,
  },
  {
    name: 'IoT Data Pipeline',
    meta: 'AWS IoT Core · DocumentDB',
    description: 'Real-time IoT data processing with AWS IoT Core, Lambda and DocumentDB behind a device management portal.',
    url: LINKS.github,
  },
]

const WRITING = [
  {
    source: 'LinkedIn',
    title: 'Flyweight Pattern — One idea, two worlds',
    description: 'Exploring the Flyweight design pattern in both frontend (React) and backend (FastAPI), with practical examples of memory optimization.',
    url: 'https://www.linkedin.com/pulse/flyweight-pattern-one-idea-two-worlds-frontend-backend-hasan-6nlhc/',
  },
  {
    source: 'Medium',
    title: 'Understanding Timing Attacks',
    description: 'A deep dive into timing attacks and how subtle differences in execution time can turn into security vulnerabilities.',
    url: 'https://imamhasan0007.medium.com/understanding-timing-attacks-the-hidden-security-threat-in-your-code-a0dbdace1aca',
  },
]

/* ---------- Icons (lucide-style, 24x24 stroke) ---------- */

const ICONS = {
  home: ['m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z', 'M9 22V12h6v10'],
  file: ['M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z', 'M14 2v4a2 2 0 0 0 2 2h4', 'M10 9H8', 'M16 13H8', 'M16 17H8'],
  grid: ['M3 3h7v7H3z', 'M14 3h7v7h-7z', 'M14 14h7v7h-7z', 'M3 14h7v7H3z'],
  github: ['M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4', 'M9 18c-4.51 2-5-2-7-2'],
  linkedin: ['M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z', 'M2 9h4v12H2z', 'M4 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4z'],
  sun: ['M12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8z', 'M12 2v2', 'M12 20v2', 'm4.93 4.93 1.41 1.41', 'm17.66 17.66 1.41 1.41', 'M2 12h2', 'M20 12h2', 'm6.34 17.66-1.41 1.41', 'm19.07 4.93-1.41 1.41'],
  moon: ['M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z'],
  arrowUpRight: ['M7 7h10v10', 'M7 17 17 7'],
  arrowRight: ['M5 12h14', 'm12 5 7 7-7 7'],
  chevron: ['m9 18 6-6-6-6'],
}

function Icon({ name, size = 16 }) {
  if (name === 'x') {
    return (
      <svg width={size - 2} height={size - 2} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.4l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.15h7.6l5.24 6.93zm-1.29 19.5h2.04L6.49 3.24H4.3z" />
      </svg>
    )
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONS[name].map((d) => <path key={d} d={d} />)}
    </svg>
  )
}

/* ---------- Theme ---------- */

function useTheme() {
  const [theme, setTheme] = useState(() => {
    const saved = document.documentElement.dataset.theme
    if (saved) return saved
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })
  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])
  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    try { localStorage.setItem('theme', next) } catch { /* storage unavailable */ }
  }
  return [theme, toggle]
}

/* ---------- Building blocks ---------- */

const ext = { target: '_blank', rel: 'noopener noreferrer' }

function Fade({ as = 'div', delay = 0, className = '', children, ...rest }) {
  const Tag = as
  return (
    <Tag className={`blur-fade ${className}`} style={{ animationDelay: `${delay}s` }} {...rest}>
      {children}
    </Tag>
  )
}

function Photo() {
  return (
    <span className="photo">
      {PHOTO_URL ? (
        <img src={PHOTO_URL} alt="Muhammad Imam Hasan" width="160" height="160" />
      ) : (
        <svg viewBox="0 0 96 96" role="img" aria-label="Placeholder profile picture">
          <circle cx="48" cy="38" r="17" />
          <path d="M14 96c2-21 16-33 34-33s32 12 34 33z" />
        </svg>
      )}
    </span>
  )
}

/* Hand-drawn "that's me" note: beside the photo on mobile, below it from tablet up. */
function PhotoNote() {
  return (
    <>
      <span className="photo-note photo-note-side" aria-hidden="true">
        <svg viewBox="0 0 52 30" width="52" height="30">
          <path d="M49 10 C 37 3, 21 5, 6 19" />
          <path d="M15 21 L6 19 L9 10" />
        </svg>
        that's me
      </span>
      <span className="photo-note photo-note-below" aria-hidden="true">
        <svg viewBox="0 0 40 40" width="40" height="40">
          <path d="M37 31 C 22 35, 9 26, 12 6" />
          <path d="M5 14 L12 6 L20 13" />
        </svg>
        that's me
      </span>
    </>
  )
}

function Monogram({ text }) {
  return <span className="logo" aria-hidden="true">{text.charAt(0)}</span>
}

function SectionIntro({ badge, title, children }) {
  return (
    <div className="section-intro">
      <div className="badge-row">
        <span className="rule rule-left" />
        <span className="badge">{badge}</span>
        <span className="rule rule-right" />
      </div>
      <h2 className="display">{title}</h2>
      <p className="muted">{children}</p>
    </div>
  )
}

function WorkItem({ job, defaultOpen }) {
  return (
    <details className="work-item" open={defaultOpen}>
      <summary>
        <Monogram text={job.company} />
        <div className="row-main">
          <span className="row-title">
            {job.company}{' '}
            <span className="chevron"><Icon name="chevron" size={14} /></span>
          </span>
          <span className="row-sub">{job.title}</span>
        </div>
        <span className="row-date">{job.period}</span>
      </summary>
      <div className="work-body">
        {job.roles && (
          <ul className="roles">
            {job.roles.map((r) => (
              <li key={r.title}>
                <span>{r.title}</span>
                <span className="row-date">{r.period}</span>
              </li>
            ))}
          </ul>
        )}
        <ul className="highlights">
          {job.highlights.map((h, i) => <li key={i}>{h}</li>)}
        </ul>
        <p className="fine">{job.footer}</p>
      </div>
    </details>
  )
}

/* ---------- Page ---------- */

function App() {
  const [theme, toggleTheme] = useTheme()

  return (
    <>
      <div className="page-glow" aria-hidden="true" />
      <div className="page-grid" aria-hidden="true" />

      <main>
        <section id="hero" className="hero">
          <div className="hero-text">
            <Fade as="h1" className="hero-title">Hi, I'm Imam</Fade>
            <Fade as="p" delay={0.05} className="hero-lede">
              Senior Software Engineer at Brain Station 23. I build serverless systems on AWS,
              payment and booking workflows, and the platforms that keep them reliable.
            </Fade>
            <Fade as="ul" delay={0.1} className="certs" aria-label="Certifications">
              <li className="status">
                <span className="live-dot" />
                <span>
                  AWS Certified{' '}
                  <a href={LINKS.awsCert} className="strong-link" {...ext}>Solutions Architect – Associate</a>
                </span>
              </li>
              <li className="status">
                <span className="live-dot" />
                <span>
                  Google Cloud Certified{' '}
                  <a href={LINKS.gcpCert} className="strong-link" {...ext}>Associate Cloud Engineer</a>
                </span>
              </li>
            </Fade>
          </div>
          <Fade className="hero-photo">
            <div className="photo-wrap">
              <Photo />
              <PhotoNote />
            </div>
          </Fade>
        </section>

        <section id="about" className="stack-4">
          <Fade as="h2" delay={0.15} className="h2">About</Fade>
          <Fade delay={0.2} className="prose">
            <p>
              I'm a <a href={LINKS.linkedin} className="link-sketch" {...ext}>full-stack developer</a> with
              5+ years of experience, focused on using AWS serverless technology to build
              fast web experiences, scale systems efficiently and deliver highly reliable applications.
            </p>
            <p>
              At <a href="https://brainstation-23.com" className="link-sketch" {...ext}>Brain Station 23</a> I
              design payment and booking systems with Lambda, Step Functions, EventBridge and DynamoDB,
              architect identity with Keycloak, and support presales with solution design and estimates.
            </p>
            <p>
              Outside of client work I <a href={LINKS.medium} className="link-sketch" {...ext}>write</a> about
              design patterns and security, and mentor junior developers.
            </p>
          </Fade>
        </section>

        <section id="work" className="stack-6">
          <Fade as="h2" delay={0.25} className="h2">Work Experience</Fade>
          <Fade delay={0.3} className="stack-4">
            {WORK.map((job, i) => <WorkItem key={job.company} job={job} defaultOpen={i === 0} />)}
          </Fade>
        </section>

        <section id="education" className="stack-6">
          <Fade as="h2" delay={0.35} className="h2">Education</Fade>
          <Fade delay={0.4} className="stack-4">
            {EDUCATION.map((e) => (
              <div key={e.school} className="row">
                <Monogram text={e.school} />
                <div className="row-main">
                  <span className="row-title">{e.school}</span>
                  <span className="row-sub">{e.degree}</span>
                </div>
                <span className="row-date">{e.period}</span>
              </div>
            ))}
          </Fade>
        </section>

        <section id="projects">
          <SectionIntro badge="Projects" title="Things I've built">
            Serverless systems and experiments, mostly around payments, events and data.
          </SectionIntro>
          <div className="cards">
            {PROJECTS.map((p) => (
              <article key={p.name} className="card">
                <div className="card-head">
                  <h3><a href={p.url} className="card-link" {...ext}>{p.name}</a></h3>
                  <span className="card-arrow"><Icon name="arrowUpRight" size={14} /></span>
                </div>
                <p className="fine">{p.meta}</p>
                <p className="card-desc">{p.description}</p>
                <div className="pills">
                  <a href={p.url} className="pill" {...ext}><Icon name="github" size={12} />Source</a>
                </div>
              </article>
            ))}
          </div>
          <a href={LINKS.github} className="more" {...ext}>
            All projects on GitHub <Icon name="arrowRight" size={14} />
          </a>
        </section>

        <section id="writing">
          <SectionIntro badge="Writing" title="Notes from building">
            Design patterns, security and what I learn shipping serverless systems.
          </SectionIntro>
          <ol className="timeline">
            {WRITING.map((w) => (
              <li key={w.title}>
                <span className="timeline-dot" />
                <p className="fine">{w.source}</p>
                <h3>
                  <a href={w.url} className="post-link" {...ext}>
                    {w.title} <Icon name="arrowUpRight" size={13} />
                  </a>
                </h3>
                <p className="post-desc">{w.description}</p>
              </li>
            ))}
          </ol>
          <a href={LINKS.medium} className="more" {...ext}>
            All writing <Icon name="arrowRight" size={14} />
          </a>
        </section>

        <section id="contact" className="contact">
          <span className="badge contact-badge">Contact</span>
          <div className="contact-grid" aria-hidden="true" />
          <h2 className="display">Get in Touch</h2>
          <p className="muted">
            Want to talk about serverless, AWS or system design? Message me
            on <a href={LINKS.linkedin} className="link" {...ext}>LinkedIn</a> or{' '}
            <a href={LINKS.x} className="link" {...ext}>X</a>, or find me
            on <a href={LINKS.hikmah} className="link" {...ext}>Hikmah</a>.
          </p>
        </section>
      </main>

      <nav className="dock-wrap" aria-label="Site">
        <div className="dock">
          <a href="#hero" className="dock-item" aria-label="Home" title="Home"><Icon name="home" /></a>
          <a href={LINKS.resume} className="dock-item" aria-label="Resume" title="Resume" {...ext}><Icon name="file" /></a>
          <a href="#projects" className="dock-item" aria-label="Projects" title="Projects"><Icon name="grid" /></a>
          <span className="dock-sep" />
          <a href={LINKS.github} className="dock-item" aria-label="GitHub" title="GitHub" {...ext}><Icon name="github" /></a>
          <a href={LINKS.linkedin} className="dock-item" aria-label="LinkedIn" title="LinkedIn" {...ext}><Icon name="linkedin" /></a>
          <a href={LINKS.x} className="dock-item" aria-label="X" title="X" {...ext}><Icon name="x" /></a>
          <span className="dock-sep" />
          <button
            type="button"
            className="dock-item"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title="Toggle theme"
          >
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
          </button>
        </div>
      </nav>
    </>
  )
}

export default App
