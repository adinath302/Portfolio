import React from 'react'
import { ExternalLinkIcon, GithubIcon } from './icons'
import { projects } from './data'

const Meta = ({ label, value }) => (
  <div>
    <dt
      className="font-mono text-[0.6rem] uppercase tracking-[0.22em]"
      style={{ color: 'var(--c-text-muted)' }}
    >
      {label}
    </dt>
    <dd
      className="mt-1 font-mono text-[0.85rem]"
      style={{ color: 'var(--c-text)' }}
    >
      {value}
    </dd>
  </div>
)

const ProjectPage = ({ slug, navigate }) => {
  const project = projects.find((entry) => entry.slug === slug)

  if (!project) {
    return (
      <section className="flex min-h-[70svh] flex-col items-center justify-center px-4 text-center font-mono">
        <p className="font-doto text-4xl font-black uppercase">missing project</p>
        <a
          href="/work"
          onClick={(event) => {
            event.preventDefault()
            navigate('/work')
          }}
          className="mt-5 text-sm uppercase tracking-[0.2em] underline"
          style={{ color: 'var(--c-text-sec)' }}
        >
          back to work
        </a>
      </section>
    )
  }

  const index = projects.findIndex((entry) => entry.slug === project.slug)
  const nextProject = projects[(index + 1) % projects.length]
  const caseStudy = project.caseStudy

  return (
    <div className="pb-[calc(var(--site-nav-height)+3rem+env(safe-area-inset-bottom))]">
      <a
        href="/work"
        onClick={(event) => {
          event.preventDefault()
          navigate('/work')
        }}
        className="inline-flex items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.22em] transition-colors"
        style={{ color: 'var(--c-text-muted)' }}
      >
        <span aria-hidden="true">←</span> all work
      </a>

      <header className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.72fr)] lg:items-end">
        <div>
          <p
            className="font-mono text-[0.6rem] uppercase tracking-[0.24em]"
            style={{ color: 'var(--c-accent)' }}
          >
            {project.kind} / {project.year}
          </p>
          <h1
            className="glitch-hover mt-4 font-doto text-[clamp(2.4rem,7vw,5.2rem)] font-black uppercase leading-[0.86]"
            data-text={project.title}
            style={{ color: 'var(--c-text)' }}
          >
            {project.title}
          </h1>
          <p
            className="mt-6 max-w-[62ch] font-mono text-[0.92rem] leading-7"
            style={{ color: 'var(--c-text-sec)' }}
          >
            {project.summary}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 lg:justify-end">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-[0.64rem] font-semibold uppercase tracking-[0.16em] transition-transform hover:-translate-y-0.5"
              style={{ background: 'var(--c-text)', color: 'var(--c-bg)' }}
            >
              live site <ExternalLinkIcon className="h-3.5 w-3.5" />
            </a>
          )}
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-[0.64rem] font-semibold uppercase tracking-[0.16em] transition-transform hover:-translate-y-0.5"
            style={{
              borderColor: 'var(--c-border-strong)',
              color: 'var(--c-text)',
            }}
          >
            <GithubIcon className="h-3.5 w-3.5" /> source
          </a>
        </div>
      </header>

      <div className="mt-8 overflow-hidden rounded-[1.25rem] border" style={{ borderColor: 'var(--c-border)' }}>
        <img
          src={project.image}
          alt={`${project.title} interface`}
          width="1392"
          height="752"
          loading="eager"
          decoding="async"
          className="aspect-[16/9] w-full object-cover"
        />
      </div>

      <dl
        className="mt-8 grid grid-cols-2 gap-6 border-t pt-6 sm:grid-cols-4"
        style={{ borderColor: 'var(--c-border)' }}
      >
        <Meta label="year" value={project.year} />
        <Meta label="role" value={project.role} />
        <Meta label="status" value={project.status} />
        <Meta label="stack" value={`${project.stack.length} tools`} />
      </dl>

      {caseStudy ? (
        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:gap-12">
          <section>
            <h2
              className="font-doto text-[1.6rem] font-black uppercase leading-none"
              style={{ color: 'var(--c-text)' }}
            >
              the problem
            </h2>
            <p
              className="mt-4 font-mono text-[0.9rem] leading-7"
              style={{ color: 'var(--c-text-sec)' }}
            >
              {caseStudy.problem}
            </p>

            <h2
              className="mt-10 font-doto text-[1.6rem] font-black uppercase leading-none"
              style={{ color: 'var(--c-text)' }}
            >
              the outcome
            </h2>
            <p
              className="mt-4 font-mono text-[0.9rem] leading-7"
              style={{ color: 'var(--c-text-sec)' }}
            >
              {caseStudy.outcome}
            </p>
          </section>

          <section>
            <h2
              className="font-doto text-[1.6rem] font-black uppercase leading-none"
              style={{ color: 'var(--c-text)' }}
            >
              the approach
            </h2>
            <ol className="mt-4 space-y-4">
              {caseStudy.approach.map((step, stepIndex) => (
                <li key={step} className="flex gap-4">
                  <span
                    className="shrink-0 font-doto text-[1.1rem] font-black leading-none"
                    style={{ color: 'var(--c-accent)' }}
                  >
                    {String(stepIndex + 1).padStart(2, '0')}
                  </span>
                  <p
                    className="font-mono text-[0.88rem] leading-7"
                    style={{ color: 'var(--c-text-sec)' }}
                  >
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          </section>
        </div>
      ) : (
        <section className="mt-10">
          <h2
            className="font-doto text-[1.6rem] font-black uppercase leading-none"
            style={{ color: 'var(--c-text)' }}
          >
            what shipped
          </h2>
          <p
            className="mt-4 max-w-[70ch] font-mono text-[0.9rem] leading-7"
            style={{ color: 'var(--c-text-sec)' }}
          >
            {project.summary} The live build is linked above — open it to see the
            current version.
          </p>
        </section>
      )}

      <div className="mt-10 flex flex-wrap gap-2 border-t pt-6" style={{ borderColor: 'var(--c-border)' }}>
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="rounded-full border px-3 py-1 font-mono text-[0.62rem] uppercase tracking-[0.14em]"
            style={{ borderColor: 'var(--c-border)', color: 'var(--c-text-sec)' }}
          >
            {tech}
          </span>
        ))}
      </div>

      {nextProject && nextProject.slug !== project.slug && (
        <a
          href="/work"
          onClick={(event) => {
            event.preventDefault()
            navigate(`/work/${nextProject.slug}`)
          }}
          className="group mt-12 flex flex-wrap items-end justify-between gap-4 border-t pt-6"
          style={{ borderColor: 'var(--c-border)' }}
        >
          <span
            className="font-mono text-[0.6rem] uppercase tracking-[0.22em]"
            style={{ color: 'var(--c-text-muted)' }}
          >
            next project
          </span>
          <span
            className="font-doto text-[clamp(1.6rem,5vw,3rem)] font-black uppercase leading-none transition-colors group-hover:text-[var(--c-accent)]"
            style={{ color: 'var(--c-text)' }}
          >
            {nextProject.title} →
          </span>
        </a>
      )}
    </div>
  )
}

export default ProjectPage
