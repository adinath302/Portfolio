import React, { useMemo, useState } from 'react'
import Tilt from './Tilt'
import { ExternalLinkIcon, GithubIcon } from './icons'
import { projectFilters, projects } from './data'

const matchesFilter = (project, filter) => {
  if (filter === 'featured') return project.featured
  if (filter === 'archive') return !project.featured
  return true
}

const Chip = ({ active, onClick, children }) => (
  <button
    type="button"
    aria-pressed={active}
    onClick={onClick}
    className="rounded-full border px-3 py-1.5 font-mono text-[0.6rem] uppercase tracking-[0.16em] transition-colors duration-150"
    style={{
      borderColor: active ? 'var(--c-accent)' : 'var(--c-border)',
      background: active ? 'var(--c-accent-soft)' : 'transparent',
      color: active ? 'var(--c-text)' : 'var(--c-text-muted)',
    }}
  >
    {children}
  </button>
)

const ProjectsPanel = ({ navigate }) => {
  const [filter, setFilter] = useState('all')

  const counts = useMemo(
    () => ({
      all: projects.length,
      featured: projects.filter((project) => project.featured).length,
      archive: projects.filter((project) => !project.featured).length,
    }),
    [],
  )

  const visible = useMemo(
    () => projects.filter((project) => matchesFilter(project, filter)),
    [filter],
  )

  const open = (to) => (event) => {
    event.preventDefault()
    navigate(to)
  }

  return (
    <section className="min-w-0">
      <section className="panel-flat relative isolate overflow-hidden rounded-[2rem] p-5 sm:p-6">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[3px]"
          style={{ background: 'linear-gradient(90deg, var(--c-accent), transparent 80%)' }}
        />

        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2
            data-text="projects"
            className="glitch-hover select-none font-doto text-[1.75rem] font-black uppercase leading-none tracking-normal sm:text-[2.6rem]"
            style={{ color: 'var(--c-text)' }}
          >
            projects
          </h2>
          <p
            className="font-mono text-[0.6rem] uppercase tracking-[0.2em] sm:tracking-[0.26em]"
            style={{ color: 'var(--c-accent)' }}
          >
            build log
          </p>
        </div>

        <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {projectFilters.map((option) => (
            <Chip
              key={option.key}
              active={filter === option.key}
              onClick={() => setFilter(option.key)}
            >
              {option.label} <span style={{ color: 'var(--c-text-muted)' }}>{counts[option.key]}</span>
            </Chip>
          ))}
        </div>

        <div className="mt-5 grid gap-3">
          {visible.map((project) => (
            <Tilt key={project.slug}>
              <article
                className="group relative grid gap-4 overflow-hidden rounded-[1.35rem] p-4 ring-1 transition-colors duration-300 sm:grid-cols-[9rem_minmax(0,1fr)] sm:items-start sm:gap-5 sm:p-5"
                style={{
                  background: 'var(--c-surface-flat)',
                  borderColor: 'var(--c-border)',
                }}
                onMouseEnter={(event) => {
                  event.currentTarget.style.borderColor = 'var(--c-accent)'
                }}
                onMouseLeave={(event) => {
                  event.currentTarget.style.borderColor = 'var(--c-border)'
                }}
              >
                <a
                  href={`/work/${project.slug}`}
                  onClick={open(`/work/${project.slug}`)}
                  aria-label={`${project.title} case study`}
                  className="relative block overflow-hidden rounded-[0.9rem]"
                  style={{ background: 'var(--c-overlay)' }}
                >
                  <img
                    src={project.image}
                    alt=""
                    width="1392"
                    height="752"
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <span
                    className="absolute left-2 top-2 rounded-full px-2 py-0.5 font-doto text-[0.7rem] font-black leading-none"
                    style={{ background: 'rgba(0,0,0,0.62)', color: 'var(--c-text)' }}
                  >
                    {String(projects.indexOf(project) + 1).padStart(2, '0')}
                  </span>
                </a>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[0.58rem] uppercase tracking-[0.18em]">
                    <span style={{ color: 'var(--c-accent)' }}>{project.kind}</span>
                    <span aria-hidden="true" style={{ color: 'var(--c-text-faint)' }}>
                      /
                    </span>
                    <span style={{ color: 'var(--c-text-muted)' }}>{project.year}</span>
                    <span aria-hidden="true" style={{ color: 'var(--c-text-faint)' }}>
                      /
                    </span>
                    <span style={{ color: 'var(--c-text-muted)' }}>{project.status}</span>
                  </div>

                  <h3
                    className="mt-2 break-words font-doto text-[1.2rem] font-black uppercase leading-none tracking-normal sm:text-[1.5rem]"
                    style={{ color: 'var(--c-text)' }}
                  >
                    <a
                      href={`/work/${project.slug}`}
                      onClick={open(`/work/${project.slug}`)}
                      className="transition-colors group-hover:text-[var(--c-accent)]"
                    >
                      {project.title}
                    </a>
                  </h3>

                  <p
                    className="mt-2.5 font-mono text-[0.74rem] leading-6 sm:text-[0.78rem]"
                    style={{ color: 'var(--c-text-sec)' }}
                  >
                    {project.summary}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border px-2 py-0.5 font-mono text-[0.56rem] uppercase tracking-[0.12em]"
                        style={{
                          borderColor: 'var(--c-border)',
                          color: 'var(--c-text-muted)',
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <a
                      href={`/work/${project.slug}`}
                      onClick={open(`/work/${project.slug}`)}
                      className="font-mono text-[0.62rem] font-semibold uppercase tracking-[0.16em] transition-opacity hover:opacity-70"
                      style={{ color: 'var(--c-text)' }}
                    >
                      case study →
                    </a>
                    <span
                      aria-hidden="true"
                      className="h-3 w-px"
                      style={{ background: 'var(--c-border)' }}
                    />
                    {project.liveUrl && (
                      <a
                        aria-label={`${project.title} live site`}
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-full p-1.5 transition-transform duration-200 hover:-translate-y-0.5"
                        style={{ color: 'var(--c-text-sec)' }}
                      >
                        <ExternalLinkIcon className="h-4 w-4" />
                      </a>
                    )}
                    <a
                      aria-label={`${project.title} source`}
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full p-1.5 transition-transform duration-200 hover:-translate-y-0.5"
                      style={{ color: 'var(--c-text-sec)' }}
                    >
                      <GithubIcon className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </article>
            </Tilt>
          ))}

          {visible.length === 0 && (
            <p
              className="py-8 text-center font-mono text-[0.78rem]"
              style={{ color: 'var(--c-text-muted)' }}
            >
              nothing in this filter yet.
            </p>
          )}
        </div>
      </section>
    </section>
  )
}

export default ProjectsPanel
