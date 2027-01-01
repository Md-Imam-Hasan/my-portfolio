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
  email: 'mailto:imamhasan0007@gmail.com',
  resume: '/Muhammad-Imam-Hasan-Resume.pdf',
}

// Profile photo in /public (512px square, head and shoulders). Set to null to show a placeholder person.
const PHOTO_URL = '/profile.jpg'

const WORK = [
  {
    company: 'Brain Station 23',
    title: 'Senior Software Engineer',
    period: 'Jun 2021 - Present',
    roles: [
      { title: 'Software Engineer', period: 'Jul 2023 - Dec 2024' },
      { title: 'Associate Software Engineer', period: 'Oct 2021 - Jun 2023' },
      { title: 'Software Engineer Trainee', period: 'Jun 2021 - Sep 2021' },
    ],
    highlights: [
      <>Building a fully serverless <strong>payment processing system</strong> with Lambda, Step Functions, API Gateway and DynamoDB, with idempotent operations, distributed locking and failure-safe payment states.</>,
      <>Implemented a Saga-based rollback workflow in a Go serverless system, eliminating <strong>100% of stale ticket reservations</strong> and cutting support complaints.</>,
      <>Scoped EventBridge rules to trigger only relevant Lambdas: <strong>9× fewer function invocations</strong>.</>,
      <>Redesigned a DynamoDB schema around streams, making data fetching <strong>5× faster</strong>.</>,
      <>Led a team of <strong>4 backend engineers</strong> building a multi-vendor e-commerce platform with Django.</>,
      <>Automated syncing of <strong>4,000 trips</strong> across three tables with Python and MongoDB aggregation for a B2B SaaS serving bus companies in Norway.</>,
      <>Built a Next.js and Django streaming platform for a Norwegian film festival: <strong>60,000+ hours</strong> of video for 1,000+ viewers.</>,
      <>Cut API response latency <strong>20×</strong> through query optimization and removing over-fetching.</>,
    ],
    footer: 'Dhaka, Bangladesh',
  },
]

const ACTIVITIES = [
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

const SKILLS = [
  { group: 'Languages', items: ['Python', 'Go', 'JavaScript'] },
  { group: 'Databases', items: ['SQL', 'PostgreSQL', 'NoSQL', 'DynamoDB'] },
  { group: 'Cloud', items: ['AWS', 'AWS Serverless', 'Docker'] },
]

// Page sections in order. Headings and the side menu both number from this list.
const SECTIONS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'work', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'writing', label: 'Writing' },
  { id: 'activities', label: 'Extracurricular' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]
const sectionIndex = (id) => String(SECTIONS.findIndex((s) => s.id === id) + 1).padStart(2, '0')

const EDUCATION = [
  { school: 'Shahjalal University of Science and Technology', degree: "Bachelor's degree in Mathematics", period: '2016 - 2020', logo: '/logos/sust.png' },
  { school: 'Government Science College', degree: 'Higher Secondary Certificate, Science', period: '2012 - 2014', logo: '/logos/gsc.png' },
]

// Results from my own work, shown as a strip under About.
const IMPACT = [
  { value: '9×', label: 'fewer Lambda invocations after scoping EventBridge rules' },
  { value: '20×', label: 'lower API latency from query optimization' },
  { value: '60k+', label: 'hours of festival video streamed on a platform I built' },
  { value: '1,000+', label: 'competitive programming problems solved across 6+ judges' },
]

// Competitive programming profiles (best ratings, not current ones).
const CP_PROFILES = [
  { platform: 'Codeforces', handle: 'JEXPER', solved: '720', best: 'Max rating 1393 · Pupil', url: 'https://codeforces.com/profile/JEXPER' },
  { platform: 'LeetCode', handle: 'Jexper', solved: '199', best: 'Contest 1,537 · top 35.7%', detail: '64 easy · 117 medium · 18 hard', url: 'https://leetcode.com/u/Jexper/' },
  { platform: 'CodeChef', handle: 'jexper', solved: '78', best: 'Rating 1668 · 3★', url: 'https://www.codechef.com/users/jexper' },
]

const GH = 'https://github.com/Md-Imam-Hasan'

const PROJECTS = [
  {
    name: 'Payment Service on AWS Serverless',
    meta: 'Go · Terraform · Stripe',
    description: 'Stripe payment links, processing and webhooks on Go Lambdas, orchestrated with Step Functions and stored in DynamoDB. All infrastructure is Terraform, deployed from GitHub Actions through Terraform Cloud with AWS OIDC.',
    flow: ['API Gateway', 'Lambda', 'Step Functions', 'DynamoDB'],
    url: `${GH}/serverless-architecture-with-terraform`,
  },
  {
    name: 'Username Checker',
    meta: 'Ruby on Rails · PostgreSQL',
    description: 'Username availability at scale: an in-memory Bloom filter answers most checks without touching the database, and only a "maybe" falls through to PostgreSQL. Includes a batch generator that inserts users 1,000 rows at a time.',
    flow: ['Request', 'Bloom filter', 'PostgreSQL'],
    url: `${GH}/username-checker`,
  },
  {
    name: 'GNOME Shell Extensions',
    meta: 'JavaScript · GNOME 45+',
    description: 'Extensions I use every day: a top-bar system monitor for uptime, CPU, RAM, disk and network, and a searchable clipboard history with categories and optional encrypted persistence.',
    url: `${GH}/my-gnome-extensions`,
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
  mail: ['M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z', 'm22 7-10 5L2 7'],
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
  // Dark by default; index.html applies a saved choice before first paint.
  const [theme, setTheme] = useState(() =>
    document.documentElement.dataset.theme === 'light' ? 'light' : 'dark',
  )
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
        <img src={PHOTO_URL} alt="Muhammad Imam Hasan" width="184" height="184" />
      ) : (
        <svg viewBox="0 0 96 96" role="img" aria-label="Placeholder profile picture">
          <circle cx="48" cy="38" r="17" />
          <path d="M14 96c2-21 16-33 34-33s32 12 34 33z" />
        </svg>
      )}
    </span>
  )
}

/* Live local time in Dhaka, shown under the photo. */
const dhakaTime = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Dhaka', hour: 'numeric', minute: '2-digit' })

function LocalTime() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30000)
    return () => clearInterval(id)
  }, [])
  return <time dateTime={now.toISOString()}>{dhakaTime.format(now)}</time>
}

/*
 * Location pin for the land drawn into the background grid (see .page-land).
 * Dhaka is placed at the horizontal center of the page.
 */
function LocationPin() {
  return (
    <figure className="map-pin" aria-label="Based in Dhaka, Bangladesh">
      <span className="map-pin-pulse" aria-hidden="true" />
      <span className="map-pin-dot" aria-hidden="true" />
      <figcaption className="map-label">
        <strong>Dhaka, Bangladesh</strong>
        <LocalTime />
      </figcaption>
    </figure>
  )
}

/* Quick menu beside the content on wide screens; highlights the section in view. */
function SideNav() {
  const [active, setActive] = useState(null)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])
  return (
    <nav className="side-nav" aria-label="Sections">
      <ol>
        {SECTIONS.map(({ id, label }) => (
          <li key={id}>
            <a href={`#${id}`} className={active === id ? 'is-active' : undefined} aria-current={active === id ? 'true' : undefined}>
              <span className="side-index">{sectionIndex(id)}</span>
              <span className="side-line" aria-hidden="true" />
              <span className="side-label">{label}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}

/* An institution's logo when we have one, otherwise its first letter. */
function Monogram({ text, logo }) {
  if (logo) {
    return (
      <span className="logo logo-img" aria-hidden="true">
        <img src={logo} alt="" width="40" height="40" loading="lazy" />
      </span>
    )
  }
  return <span className="logo" aria-hidden="true">{text.charAt(0)}</span>
}

function SectionHeading({ index, title, children, delay = 0 }) {
  return (
    <Fade delay={delay} className="section-head">
      <h2 className="section-title">
        <span className="section-index">{index}</span>
        {title}
      </h2>
      {children && <p className="section-sub">{children}</p>}
    </Fade>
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
      <div className="page-land" aria-hidden="true" />
      <div className="page-country" aria-hidden="true" />
      <LocationPin />
      <SideNav />

      <main>
        <div className="map-band" aria-hidden="true" />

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
                  <span className="cert-date">May 2024</span>
                </span>
              </li>
              <li className="status">
                <span className="live-dot" />
                <span>
                  Google Cloud Certified{' '}
                  <a href={LINKS.gcpCert} className="strong-link" {...ext}>Associate Cloud Engineer</a>
                  <span className="cert-date">Jul 2026</span>
                </span>
              </li>
            </Fade>
            <Fade as="ul" delay={0.15} className="contact-row" aria-label="Contact">
              <li><a href={LINKS.email} className="pill pill-lg pill-accent"><Icon name="mail" size={14} />imamhasan0007@gmail.com</a></li>
              <li><a href={LINKS.linkedin} className="pill pill-lg is-linkedin" {...ext}><Icon name="linkedin" size={14} />LinkedIn</a></li>
              <li><a href={LINKS.resume} className="pill pill-lg" {...ext}><Icon name="file" size={14} />Résumé</a></li>
            </Fade>
          </div>
          <Fade className="hero-photo">
            <div className="photo-wrap">
              <Photo />
            </div>
          </Fade>
        </section>

        <section id="about" className="stack-4">
          <SectionHeading index={sectionIndex('about')} title="About" delay={0.15} />
          <Fade delay={0.2} className="prose">
            <p>
              I'm a <a href={LINKS.linkedin} className="link-mark" {...ext}>full-stack developer</a> with
              5+ years of experience, focused on using AWS serverless technology to build
              fast web experiences, scale systems efficiently and deliver highly reliable applications.
            </p>
            <p>
              At <a href="https://brainstation-23.com" className="link-mark" {...ext}>Brain Station 23</a> I
              design payment and booking systems with Lambda, Step Functions, EventBridge and DynamoDB,
              architect identity with Keycloak, and support presales with solution design and estimates.
            </p>
            <p>
              Outside of client work I <a href={LINKS.medium} className="link-mark" {...ext}>write</a> about
              design patterns and security, and mentor junior developers. I studied Mathematics,
              which is still how I like to reason about systems: invariants first.
            </p>
          </Fade>
          <Fade as="ul" delay={0.25} className="impact" aria-label="Impact in numbers">
            {IMPACT.map((item) => (
              <li key={item.label}>
                <span className="impact-value">{item.value}</span>
                <span className="impact-label">{item.label}</span>
              </li>
            ))}
          </Fade>
        </section>

        <section id="skills" className="stack-6">
          <SectionHeading index={sectionIndex('skills')} title="Skills" />
          <dl className="skills">
            {SKILLS.map(({ group, items }) => (
              <div key={group} className="skill-row">
                <dt>{group}</dt>
                <dd>
                  <ul className="flow skill-list">
                    {items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="work" className="stack-6">
          <SectionHeading index={sectionIndex('work')} title="Experience" delay={0.3} />
          <Fade delay={0.35} className="stack-4">
            {WORK.map((job, i) => <WorkItem key={job.company} job={job} defaultOpen={i === 0} />)}
          </Fade>
        </section>

        <section id="projects" className="stack-6">
          <SectionHeading index={sectionIndex('projects')} title="Projects">
            Side projects on GitHub: serverless payments, fast lookups at scale, and tools for my own desktop.
          </SectionHeading>
          <div className="cards">
            {PROJECTS.map((p) => (
              <article key={p.name} className="card">
                <div className="card-head">
                  <h3><a href={p.url} className="card-link" {...ext}>{p.name}</a></h3>
                  <span className="card-arrow"><Icon name="arrowUpRight" size={14} /></span>
                </div>
                <p className="card-desc">{p.description}</p>
                {p.flow && (
                  <ol className="flow" aria-label="Architecture">
                    {p.flow.map((step) => <li key={step}>{step}</li>)}
                  </ol>
                )}
                <div className="card-foot">
                  <span className="fine">{p.meta}</span>
                  <a href={p.url} className="pill" {...ext}><Icon name="github" size={12} />Source</a>
                </div>
              </article>
            ))}
          </div>
          <a href={`${GH}?tab=repositories`} className="more" {...ext}>
            All projects on GitHub <Icon name="arrowRight" size={14} />
          </a>
        </section>

        <section id="writing" className="stack-6">
          <SectionHeading index={sectionIndex('writing')} title="Writing">
            Design patterns, security and what I learn shipping serverless systems.
          </SectionHeading>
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

        <section id="activities" className="stack-6">
          <SectionHeading index={sectionIndex('activities')} title="Extracurricular Activities" />
          <div className="cp">
            <div className="cp-head">
              <h3>Problem Solving</h3>
              <p className="section-sub">1,000+ problems solved across Codeforces, LeetCode, CodeChef, LightOJ, AtCoder and more.</p>
            </div>
            <ul className="cp-grid">
              {CP_PROFILES.map((p) => (
                <li key={p.platform} className="cp-card">
                  <div className="cp-card-head">
                    <a href={p.url} className="card-link cp-platform" {...ext}>{p.platform}</a>
                    <span className="card-arrow"><Icon name="arrowUpRight" size={14} /></span>
                  </div>
                  <p className="cp-solved"><span>{p.solved}</span> solved</p>
                  <p className="cp-best">{p.best}</p>
                  {p.detail && <p className="fine">{p.detail}</p>}
                  <p className="fine cp-handle">@{p.handle}</p>
                </li>
              ))}
            </ul>
            <p className="cp-more fine">
              Solutions on GitHub:{' '}
              <a href="https://github.com/Md-Imam-Hasan/codeforces" className="link" {...ext}>Codeforces</a>,{' '}
              <a href="https://github.com/Md-Imam-Hasan/leetcode-problem-solving" className="link" {...ext}>LeetCode</a>,{' '}
              <a href="https://github.com/Md-Imam-Hasan/CSES-problems" className="link" {...ext}>CSES</a>
            </p>
          </div>
          <div className="stack-4">
            {ACTIVITIES.map((item) => <WorkItem key={item.company} job={item} defaultOpen />)}
          </div>
        </section>

        <section id="education" className="stack-6">
          <SectionHeading index={sectionIndex('education')} title="Education" />
          <div className="stack-4">
            {EDUCATION.map((e) => (
              <div key={e.school} className="row">
                <Monogram text={e.school} logo={e.logo} />
                <div className="row-main">
                  <span className="row-title">{e.school}</span>
                  <span className="row-sub">{e.degree}</span>
                </div>
                <span className="row-date">{e.period}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="stack-6">
          <SectionHeading index={sectionIndex('contact')} title="Contact" />
          <div className="signoff">
            <p className="signoff-title">Have a system that needs to scale, or a design to argue about?</p>
            <p className="muted">
              I'm always happy to talk serverless, AWS, system design or mentoring.
              Email me, or send a message on LinkedIn.
            </p>
            <div className="signoff-links">
              <a href={LINKS.email} className="pill pill-lg pill-accent"><Icon name="mail" size={14} />Email</a>
              <a href={LINKS.linkedin} className="pill pill-lg is-linkedin" {...ext}><Icon name="linkedin" size={14} />LinkedIn</a>
              <a href={LINKS.x} className="pill pill-lg is-x" {...ext}><Icon name="x" size={14} />X</a>
              <a href={LINKS.hikmah} className="pill pill-lg" {...ext}><Icon name="arrowUpRight" size={14} />Hikmah</a>
              <a href={LINKS.resume} className="pill pill-lg" {...ext}><Icon name="file" size={14} />Résumé</a>
            </div>
          </div>
        </section>

        <footer className="site-footer">
          <span>© {new Date().getFullYear()} Muhammad Imam Hasan</span>
        </footer>
      </main>

      <nav className="dock-wrap" aria-label="Site">
        <div className="dock">
          <a href="#hero" className="dock-item" aria-label="Home" title="Home"><Icon name="home" /></a>
          <a href="#projects" className="dock-item is-projects" aria-label="Projects" title="Projects"><Icon name="grid" /></a>
          <span className="dock-sep" />
          <a href={LINKS.github} className="dock-item is-github" aria-label="GitHub" title="GitHub" {...ext}><Icon name="github" /></a>
          <a href={LINKS.linkedin} className="dock-item is-linkedin" aria-label="LinkedIn" title="LinkedIn" {...ext}><Icon name="linkedin" /></a>
          <a href={LINKS.x} className="dock-item is-x" aria-label="X" title="X" {...ext}><Icon name="x" /></a>
          <span className="dock-sep" />
          <button
            type="button"
            className="dock-item is-theme"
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
