import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import ProjectMedia from './ProjectMedia.jsx'
import { profile, projects } from './portfolio.js'
import './styles.css'

const sections = ['inicio', 'sobre-mi', 'proyectos']
const labels = {
  es: { nav: ['Inicio', 'Sobre mí', 'Proyectos'], greeting: 'Hola, soy', about: 'Sobre mí', projects: 'Mis proyectos', gallery: 'Una selección de sitios y aplicaciones web.', browse: 'Ver proyectos', skills: 'Tecnologías', all: 'Todos', example: 'Ejemplo', close: 'Cerrar proyecto', filters: 'Filtrar proyectos', theme: 'Modo oscuro', navigation: 'Navegación principal', language: 'Idioma', skip: 'Ir al contenido', demo: 'Ver demo', code: 'Ver código', cv: 'Descargar CV', email: 'Correo', previous: 'Anterior', next: 'Siguiente', page: 'Página', empty: 'Próximamente habrá proyectos en la galería.' },
  en: { nav: ['Home', 'About', 'Projects'], greeting: 'Hi, I’m', about: 'About me', projects: 'My projects', gallery: 'A selection of websites and web applications.', browse: 'View projects', skills: 'Technologies', all: 'All', example: 'Example', close: 'Close project', filters: 'Filter projects', theme: 'Dark mode', navigation: 'Main navigation', language: 'Language', skip: 'Skip to content', demo: 'View demo', code: 'View code', cv: 'Download résumé', email: 'Email', previous: 'Previous', next: 'Next', page: 'Page', empty: 'Projects will be added to the gallery soon.' },
}
const pageSize = 4
const categories = [...new Set(projects.map((project) => project.category))]
const experienceLabels = {
  es: { title: 'Experiencia', years: 'años' },
  en: { title: 'Experience', years: 'years' },
}

function readSection() {
  const section = window.location.hash.slice(1)
  return sections.includes(section) ? section : 'inicio'
}

function publicFile(filename) {
  return `${import.meta.env.BASE_URL}${filename}`
}

function ProfileIcon({ name }) {
  return <span className="profile-icon" aria-hidden="true" style={{ maskImage: `url("${publicFile(`icons/${name}.svg`)}")` }} />
}

function ProjectGallery({ language, text }) {
  const [category, setCategory] = useState('')
  const [page, setPage] = useState(0)
  const [activeProject, setActiveProject] = useState(null)
  const dialog = useRef(null)
  const galleryHeading = useRef(null)
  const categoryLabel = (value) => projects.find((project) => project.category === value)?.translations?.[language]?.category ?? value
  const matching = category ? projects.filter((project) => project.category === category) : projects
  const visible = matching.slice(page * pageSize, (page + 1) * pageSize)
  const pageCount = Math.ceil(matching.length / pageSize)

  useLayoutEffect(() => {
    if (activeProject && !dialog.current.open) dialog.current.showModal()
  }, [activeProject])

  function changePage(nextPage) {
    setPage(nextPage)
    galleryHeading.current.focus()
  }

  return (
    <section className="work" aria-labelledby="work-title">
      <div className="section-intro">
        <h1 className="gradient-title" id="work-title" ref={galleryHeading} tabIndex={-1}>{text.projects}</h1>
        <p>{text.gallery}</p>
      </div>
      {categories.length > 1 && (
        <div className="filters" role="group" aria-label={text.filters}>
          {[['', text.all], ...categories.map((name) => [name, categoryLabel(name)])].map(([value, label]) => (
            <button key={value} type="button" aria-pressed={category === value} onClick={() => { setCategory(value); setPage(0) }}>
              {label}
            </button>
          ))}
        </div>
      )}
      {visible.length === 0 && <p className="empty-gallery">{text.empty}</p>}
      <div className="project-grid" key={JSON.stringify([category, page])}>
        {visible.map((project, index) => {
          const localized = { ...project, ...project.translations?.[language] }
          return (
            <article className="project-card" key={project.id} style={{ '--card-delay': `${index * 120}ms` }}>
              <img src={project.cover.src} alt={project.cover[language]} loading="lazy" width="960" height="600" />
              <div className="card-caption">
                <p>{categoryLabel(project.category)}{project.example && ` · ${text.example}`}</p>
                <h2>
                  <button type="button" aria-haspopup="dialog" onClick={() => setActiveProject(project)}>
                    {localized.title}
                  </button>
                </h2>
                <p className="card-summary">{localized.summary}</p>
                {!!project.technologies?.length && (
                  <div className="card-technologies" aria-hidden="true">
                    {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
                  </div>
                )}
              </div>
              <span className="card-open" aria-hidden="true">+</span>
            </article>
          )
        })}
      </div>
      {pageCount > 1 && (
        <div className="pagination">
          <button type="button" disabled={page === 0} onClick={() => changePage(page - 1)}>{text.previous}</button>
          <div className="pagination-dots">
            {Array.from({ length: pageCount }, (_, index) => (
              <button key={index} type="button" aria-label={`${text.page} ${index + 1}`} aria-current={index === page ? 'page' : undefined} onClick={() => changePage(index)} />
            ))}
          </div>
          <button type="button" disabled={page === pageCount - 1} onClick={() => changePage(page + 1)}>{text.next}</button>
        </div>
      )}
      <dialog ref={dialog} aria-labelledby="project-title" onClose={() => setActiveProject(null)}>
        {activeProject && <ProjectDetails project={{ ...activeProject, ...activeProject.translations?.[language] }} language={language} text={text} />}
      </dialog>
    </section>
  )
}

function ProjectDetails({ project, language, text }) {
  return (
    <>
      <form method="dialog" className="dialog-actions">
        <button className="close-button" type="submit" autoFocus aria-label={text.close}>×</button>
      </form>
      <div className="dialog-copy">
        <p className="project-category">{project.category}{project.example && ` · ${text.example}`}</p>
        <h2 id="project-title">{project.title}</h2>
        <p>{project.summary}</p>
        {project.details && <p>{project.details}</p>}
        {project.technologies?.length > 0 && (
          <ul className="tags" aria-label={text.skills}>
            {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
        )}
        {(project.demo || project.repository) && (
          <div className="project-links">
            {project.demo && <a href={project.demo}>{text.demo}</a>}
            {project.repository && <a href={project.repository}>{text.code}</a>}
          </div>
        )}
      </div>
      <ProjectMedia project={project} language={language} text={text} />
    </>
  )
}

function App() {
  const [section, setSection] = useState(readSection)
  const [curtain, setCurtain] = useState('')
  const [language, setLanguage] = useState('es')
  const [dark, setDark] = useState(() => localStorage.getItem('portfolio-theme') !== 'light')
  const main = useRef(null)
  const destination = useRef(null)
  const text = labels[language]
  const personal = { ...profile, ...profile.translations?.[language] }
  const initials = profile.name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join('')

  useEffect(() => {
    function onRouteChange() {
      destination.current = null
      setCurtain('')
      setSection(readSection())
      main.current.focus({ preventScroll: true })
      window.scrollTo(0, 0)
    }

    window.addEventListener('hashchange', onRouteChange)
    return () => window.removeEventListener('hashchange', onRouteChange)
  }, [])

  useEffect(() => {
    const theme = dark ? 'dark' : 'light'
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]').content = dark ? '#152231' : '#f7f9ff'
    localStorage.setItem('portfolio-theme', theme)
  }, [dark])

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  function commitNavigation(nextSection) {
    window.history.pushState(null, '', `#${nextSection}`)
    setSection(nextSection)
    main.current.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }

  function navigate(event, nextSection) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    if (section === nextSection) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      commitNavigation(nextSection)
      return
    }
    destination.current = nextSection
    setCurtain('cover')
  }

  function advanceCurtain() {
    if (curtain === 'cover' && destination.current) {
      commitNavigation(destination.current)
      destination.current = null
      setCurtain('reveal')
    } else {
      setCurtain('')
    }
  }

  return (
    <>
      <div className="ambient" aria-hidden="true" />
      {curtain && <div className={`route-curtain route-curtain--${curtain}`} aria-hidden="true" onAnimationEnd={advanceCurtain} />}
      <a className="skip-link" href="#contenido" onClick={(event) => { event.preventDefault(); main.current.focus() }}>{text.skip}</a>
      <header className="site-header">
        <div className="header-inner">
          <nav aria-label={text.navigation}>
            {sections.map((item, i) => (
              <a key={item} href={`#${item}`} aria-current={section === item ? 'page' : undefined} onClick={(event) => navigate(event, item)}>{text.nav[i]}</a>
            ))}
          </nav>
          <div className="display-options">
            <div className="language-options" role="group" aria-label={text.language}>
              <button type="button" lang="es" aria-label="Español" aria-pressed={language === 'es'} onClick={() => setLanguage('es')}><span className="flag flag-ar" aria-hidden="true" />ES</button>
              <button type="button" lang="en" aria-label="English" aria-pressed={language === 'en'} onClick={() => setLanguage('en')}><span className="flag flag-us" aria-hidden="true" />EN</button>
            </div>
            <button type="button" className="theme-toggle" aria-label={text.theme} aria-pressed={dark} onClick={() => setDark(!dark)}>
              <span className="theme-thumb" aria-hidden="true">{dark ? '☾' : '☀'}</span>
            </button>
          </div>
        </div>
      </header>

      <main ref={main} tabIndex={-1} id="contenido" className="shell">
        {section === 'inicio' && (
          <section className="hero" aria-labelledby="hero-title">
            <div className="avatar">
              {profile.avatar ? <img src={publicFile(profile.avatar)} alt={profile.name} width="200" height="200" /> : <span aria-hidden="true">{initials}</span>}
            </div>
            <div>
              <p className="greeting">{text.greeting}</p>
              <h1 className="gradient-title" id="hero-title">{profile.name}</h1>
              <p className="hero-role">{personal.role}</p>
            </div>
            <div className="hero-actions">
              <a className="primary-link" href="#proyectos" onClick={(event) => navigate(event, 'proyectos')}>{text.browse}</a>
              {personal.cv && <a className="secondary-link" href={publicFile(personal.cv)} download>{text.cv}</a>}
            </div>
            {(profile.email || profile.github || profile.linkedin) && (
              <div className="contact-links">
                {profile.email && <a href={`mailto:${profile.email}`}><ProfileIcon name="email" />{text.email}</a>}
                {profile.github && <a href={profile.github}><ProfileIcon name="github" />GitHub</a>}
                {profile.linkedin && <a href={profile.linkedin}><ProfileIcon name="linkedin" />LinkedIn</a>}
              </div>
            )}
          </section>
        )}

        {section === 'sobre-mi' && (
          <section className="about" aria-labelledby="about-title">
            <div className="section-intro">
              <h1 className="gradient-title" id="about-title">{text.about}</h1>
              <p>{personal.introduction}</p>
            </div>
            <div className="experience-card">
              <h2>{experienceLabels[language].title}</h2>
              <p><ProfileIcon name="experience" />+{profile.experienceYears} {experienceLabels[language].years}</p>
            </div>
            {profile.skills?.length > 0 && (
              <div className="about-skills">
                <h2 className="gradient-title">{text.skills}</h2>
                <ul className="skill-list">
                  {profile.skills.map(({ name, icon }) => (
                    <li key={name}>
                      <span className="skill-icon"><img src={publicFile(`icons/${icon}.svg`)} alt="" width="34" height="34" /></span>
                      <span>{name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        )}

        {section === 'proyectos' && <ProjectGallery language={language} text={text} />}
      </main>
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)
