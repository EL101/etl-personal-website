import type { Photo, Project } from '../data/types'
import { SectionHeading } from './SectionHeading'

const toPhoto = (p: string | Photo): Photo => (typeof p === 'string' ? { src: p } : p)

/** Phone screenshots side by side, or a single cover image at its own shape. */
function ProjectMedia({ project }: { project: Project }) {
  const shots = (project.images ?? []).map(toPhoto)
  if (shots.length > 0) {
    return (
      <div className="case-media case-media--phones">
        {shots.map((s, i) => (
          <img
            key={`${s.src}-${i}`}
            src={s.src}
            alt={s.alt ?? `${project.name} screenshot ${i + 1}`}
            loading="lazy"
          />
        ))}
      </div>
    )
  }
  if (project.image) {
    return (
      <div className="case-media">
        <img
          className="case-cover"
          src={project.image}
          alt={project.imageAlt ?? `${project.name} preview`}
          loading="lazy"
        />
      </div>
    )
  }
  return null
}

/**
 * "Case files": one full-width row per project, media and writing swapping
 * sides each row. Everything is visible at once, so a project can say as much
 * as it needs to.
 */
export function Projects({ projects }: { projects: Project[] }) {
  if (projects.length === 0) return null
  return (
    <div className="band">
      <div className="container">
        <section id="projects" className="section projects">
          <SectionHeading numeral="III" title="Projects" align="center" />
          <ol className="cases">
            {projects.map((p, i) => {
              const hasMedia = Boolean(p.images?.length || p.image)
              const meta = [String(i + 1).padStart(2, '0'), p.year, p.course, p.team, p.status].filter(Boolean)
              const classes = ['case', i % 2 === 1 ? 'case--flip' : '', hasMedia ? '' : 'case--text-only'].join(' ')
              return (
                <li key={`${p.name}-${i}`} className={classes}>
                  {hasMedia && <ProjectMedia project={p} />}
                  <article className="case-text">
                    <p className="case-meta">{meta.join(' · ')}</p>
                    <h3 className="case-title">
                      {p.icon && <img className="case-icon" src={p.icon} alt="" />}
                      {p.name}
                    </h3>
                    <p className="case-lede">{p.description}</p>
                    {p.details?.map((para, j) => (
                      <p key={j} className="case-para">
                        {para}
                      </p>
                    ))}
                    {p.highlights && p.highlights.length > 0 && (
                      <div className="case-block">
                        <h4 className="case-label">What I built</h4>
                        <ul className="case-highlights">
                          {p.highlights.map((h, j) => (
                            <li key={j}>{h}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {p.learned && (
                      <div className="case-block">
                        <h4 className="case-label">What I learned</h4>
                        <p className="case-para">{p.learned}</p>
                      </div>
                    )}
                    {p.tech.length > 0 && (
                      <ul className="case-tech" aria-label="Built with">
                        {p.tech.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                    )}
                    {p.links && p.links.length > 0 && (
                      <div className="case-links">
                        {p.links.map((l) => (
                          <a key={l.label + l.href} href={l.href} target="_blank" rel="noreferrer">
                            {l.label} ↗
                          </a>
                        ))}
                      </div>
                    )}
                  </article>
                </li>
              )
            })}
          </ol>
        </section>
      </div>
    </div>
  )
}
