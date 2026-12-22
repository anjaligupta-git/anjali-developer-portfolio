import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Icon } from './Icons'
import { OrbitArt } from './OrbitArt'
import { profile, skillGroups, projects, learning } from './profile'
import './styles.css'

const navigation = [
  ['about', 'About'], ['skills', 'Skills'], ['projects', 'Projects'],
  ['journey', 'Journey'], ['contact', 'Contact'],
]

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('')
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id) })
    }, { rootMargin: '-20% 0px -65% 0px' })
    navigation.forEach(([id]) => { const el = document.getElementById(id); if (el) observer.observe(el) })
    return () => observer.disconnect()
  }, [])
  return <header className="site-header">
    <div className="nav-inner">
      <a href="#top" className="brand" aria-label="Anjali Gupta, back to top" onClick={() => {setActive(''); setMenuOpen(false)}}>
        <span className="brand-mark">AG</span><span className="brand-name">Anjali<span>Gupta</span></span>
      </a>
      <button className="menu-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
        aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
        <Icon name={menuOpen ? 'close' : 'menu'} />
      </button>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
        {navigation.map(([id, label]) => <a key={id} href={'#' + id}
          className={active === id ? 'active' : ''} onClick={() => setMenuOpen(false)}>{label}</a>)}
      </nav>
    </div>
  </header>
}

function Hero() {
  return <section className="hero" aria-labelledby="hero-title">
    <div className="hero-copy">
      <div className="eyebrow"><span className="tiny-dot"/> DEVELOPER PORTFOLIO</div>
      <h1 id="hero-title">{profile.name}<span className="period">.</span></h1>
      <p className="hero-role">{profile.role} <span className="role-divider">/</span> {profile.subtitle}</p>
      <p className="hero-description">B.Tech IT student exploring Generative AI, software development, and practical applications that solve real-world problems.</p>
      <div className="hero-actions">
        <a className="button primary" href="#projects">Explore projects <Icon name="arrow" size={18}/></a>
        <a className="button secondary" href={profile.github} target="_blank" rel="noreferrer"><Icon name="github" size={18}/> GitHub</a>
        {profile.linkedin
          ? <a className="button secondary" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <Icon name="external" size={16}/></a>
          : <button className="button secondary muted" disabled title="LinkedIn link can be added in src/profile.js">LinkedIn</button>}
        <a className="text-link" href="#contact">Contact <Icon name="arrow" size={16}/></a>
        {profile.resume && <a className="button secondary" href={profile.resume} download>Resume</a>}
      </div>
      <div className="hero-meta"><Icon name="cap" size={18}/> NSEC, Kolkata <span className="meta-separator"/> Class of {profile.education.graduation}</div>
    </div>
    <OrbitArt/>
  </section>
}

function SectionTitle({ number, label, title, description }) {
  return <div className="section-heading">
    <div className="section-kicker"><span>{number}</span><i/> {label}</div>
    <h2>{title}</h2>
    {description && <p>{description}</p>}
  </div>
}

function About() {
  return <section id="about" className="section">
    <SectionTitle number="01" label="INTRODUCTION" title="About me"/>
    <div className="about-grid">
      <div className="panel about-copy">
        <p>I'm a third-year B.Tech Information Technology student at Netaji Subhash Engineering College, Kolkata, affiliated with MAKAUT. I'm interested in building practical software and understanding how AI can make applications more useful.</p>
        <p>My learning journey includes Python and Java fundamentals, web development, and exploring Generative AI. I enjoy solving problems and collaborating on project ideas.</p>
      </div>
      <div className="panel education-card" id="education">
        <div className="icon-box"><Icon name="cap" size={23}/></div>
        <div><span className="overline">EDUCATION</span><h3>{profile.education.degree}</h3>
          <p>{profile.education.college} ({profile.education.shortName})</p>
          <p className="subtle">{profile.education.university} · {profile.education.location}</p>
          <span className="tag accent">Expected {profile.education.graduation}</span>
        </div>
      </div>
    </div>
  </section>
}

function Skills() {
  return <section id="skills" className="section">
    <SectionTitle number="02" label="TOOLKIT" title="Technical skills" description="A snapshot of familiar technologies and areas I’m learning."/>
    <div className="skills-grid">
      {skillGroups.map(group => <article className="panel skill-card" key={group.title}>
        <div className="icon-box"><Icon name={group.icon}/></div>
        <h3>{group.title}</h3>
        <div className="skill-list">{group.items.map(([name, status]) => <div className="skill-row" key={name}>
          <span>{name}</span><small className={['Learning','Exploring'].includes(status) ? 'learning-status' : ''}>{status}</small>
        </div>)}</div>
      </article>)}
    </div>
  </section>
}

function Projects() {
  return <section id="projects" className="section">
    <SectionTitle number="03" label="SELECTED WORK" title="Projects" description="Desktop development and sustainability-focused hackathon ideas."/>
    <div className="projects-grid">
      {projects.map((project, i) => <article className="panel project-card" key={project.title}>
        <div className={'project-visual visual-' + i}>
          <div className="visual-grid"/><div className="visual-icon"><Icon name={project.icon} size={36}/></div>
          <span className="project-number">0{i + 1}</span>
        </div>
        <div className="project-body">
          <span className="overline">{project.category}</span><h3>{project.title}</h3>
          <p>{project.description}</p>
          <div className="tags">{project.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div>
          {project.url
            ? <a className="project-link" href={project.url} target="_blank" rel="noreferrer">View repository <Icon name="external" size={16}/></a>
            : <span className="pending-link">Repository link pending</span>}
        </div>
      </article>)}
    </div>
  </section>
}

function Journey() {
  return <section id="journey" className="section">
    <SectionTitle number="04" label="DIRECTION" title="Learning & career goals"/>
    <div className="journey-grid">
      <article className="panel journey-card">
        <div className="icon-box"><Icon name="spark"/></div>
        <h3>Currently learning</h3>
        <div className="tags learning-tags">{learning.map(item => <span className="tag" key={item}>{item}</span>)}</div>
      </article>
      <article className="panel journey-card">
        <div className="icon-box"><Icon name="target"/></div>
        <h3>Career direction</h3>
        <p>I’m working toward a career in Generative AI and AI application development. My focus is strengthening programming and problem-solving skills, exploring AI tools, and seeking internship opportunities to gain practical experience.</p>
      </article>
    </div>
  </section>
}

function Contact() {
  return <section id="contact" className="section">
    <SectionTitle number="05" label="CONNECT" title="Get in touch"/>
    <div className="contact-panel panel">
      <div><h3>Let’s connect</h3><p>Interested in collaborating or discussing an internship? Find me on GitHub.</p></div>
      <div className="contact-actions">
        <a className="button primary" href={profile.github} target="_blank" rel="noreferrer"><Icon name="github" size={18}/> GitHub</a>
        {profile.linkedin ? <a className="button secondary" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          : <span className="placeholder">LinkedIn · link pending</span>}
        {profile.email ? <a className="button secondary" href={'mailto:' + profile.email}><Icon name="mail" size={18}/> Email</a>
          : <span className="placeholder">Email · pending</span>}
      </div>
    </div>
  </section>
}

function App() {
  return <div id="top">
    <a className="skip-link" href="#main">Skip to content</a>
    <Header/>
    <main id="main" className="container">
      <Hero/><About/><Skills/><Projects/><Journey/><Contact/>
    </main>
    <footer className="footer"><div className="container"><span>© {new Date().getFullYear()} {profile.name}</span><a href="#top">Back to top ↑</a></div></footer>
  </div>
}

createRoot(document.getElementById('root')).render(<App/>)

