import React from 'react'
import { education, experience } from './career.js'

const labels = {
  es: { experience: 'Experiencia profesional', education: 'Educación', academic: 'Formación académica' },
  en: { experience: 'Professional experience', education: 'Education', academic: 'Academic background' },
}

export default function CareerSections({ language, onNavigate }) {
  const text = labels[language]

  return (
    <>
      <section className="career-section" aria-labelledby="career-title">
        <h2 className="gradient-title career-heading" id="career-title">{text.experience}</h2>
        <ol className="career-timeline" role="list">
          {experience.map(({ id, organization, projects, [language]: entry }) => (
            <li key={id ?? organization}>
              <p className="career-period">{entry.period}</p>
              <div className="career-entry">
                <h3>{entry.title}</h3>
                {organization && <p className="career-organization">{organization}</p>}
                {entry.description && <p>{entry.description}</p>}
                {projects && (
                  <ul className="career-projects" role="list">
                    {projects.map(({ id: projectId, [language]: project }) => (
                      <li key={projectId}>
                        <h4>
                          <a className="career-project-link" href={`#proyectos/${projectId}`} onClick={(event) => onNavigate(event, `proyectos/${projectId}`)}>
                            {project.title}
                          </a>
                        </h4>
                        <p>{project.description}</p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="career-section education-section" aria-labelledby="education-title">
        <h2 className="gradient-title career-heading" id="education-title">{text.education}</h2>
        <div>
          <h3 className="education-label">{text.academic}</h3>
          <ul className="education-list" role="list">
            {education.map(({ institution, [language]: entry }) => (
              <li key={institution}>
                <div>
                  <h4>{entry.title}</h4>
                  <p className="career-organization">{institution}</p>
                </div>
                <p className="career-period">{entry.period}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
