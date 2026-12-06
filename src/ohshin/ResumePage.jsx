import React from 'react'
import { experience, projects, resume, techStack } from './data'

const Section = ({ title, children }) => (
  <section className="mt-9 first:mt-0">
    <h2
      className="font-mono text-[0.6rem] font-semibold uppercase tracking-[0.24em]"
      style={{ color: '#9a9a9a' }}
    >
      {title}
    </h2>
    <div className="mt-3">{children}</div>
  </section>
)

const ResumePage = ({ navigate }) => {
  const featuredProjects = projects.filter((project) => project.featured)
  const otherProjects = projects.filter((project) => !project.featured)

  return (
    <div className="pb-[calc(var(--site-nav-height)+3rem+env(safe-area-inset-bottom))]">
      <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3">
        <a
          href="/"
          onClick={(event) => {
            event.preventDefault()
            navigate('/')
          }}
          className="inline-flex items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.22em]"
          style={{ color: 'var(--c-text-muted)' }}
        >
          <span aria-hidden="true">←</span> back
        </a>
        <button
          type="button"
          onClick={() => window.print()}
          className="rounded-full px-4 py-2 font-mono text-[0.64rem] font-semibold uppercase tracking-[0.16em] transition-transform hover:-translate-y-0.5"
          style={{ background: 'var(--c-text)', color: 'var(--c-bg)' }}
        >
          print / save as pdf
        </button>
      </div>

      <article className="resume-sheet mx-auto max-w-3xl rounded-[0.4rem] p-7 sm:p-12">
        <header className="border-b pb-6" style={{ borderColor: '#e2e2e2' }}>
          <h1 className="font-doto text-[clamp(2rem,6vw,3rem)] font-black uppercase leading-[0.9]">
            {resume.name}
          </h1>
          <p className="mt-2 font-mono text-[0.9rem]" style={{ color: '#333' }}>
            {resume.role}
          </p>
          <p className="resume-muted mt-1 font-mono text-[0.78rem]">
            {resume.location} · {resume.email}
          </p>
          <ul className="resume-muted mt-2 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[0.78rem]">
            {resume.links.map((link) => (
              <li key={link.href}>
                <a href={link.href} target="_blank" rel="noreferrer">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </header>

        <Section title="summary">
          {resume.summary.map((paragraph) => (
            <p
              key={paragraph}
              className="mt-2 font-mono text-[0.84rem] leading-6 first:mt-0"
              style={{ color: '#333' }}
            >
              {paragraph}
            </p>
          ))}
        </Section>

        <Section title="focus">
          <p className="resume-muted font-mono text-[0.8rem] leading-6">
            {(resume.focus || []).join(' · ')}
          </p>
        </Section>

        <Section title="experience">
          <ul className="space-y-4">
            {experience.map((item) => (
              <li key={`${item.role}-${item.org}`}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="font-mono text-[0.88rem] font-semibold">
                    {item.role}
                  </h3>
                  <span className="resume-muted font-mono text-[0.72rem] uppercase tracking-[0.14em]">
                    {item.date}
                  </span>
                </div>
                <p className="resume-muted mt-1 font-mono text-[0.78rem]">
                  {item.org} · {item.location}
                </p>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="selected projects">
          <ul className="space-y-4">
            {featuredProjects.map((project) => (
              <li key={project.slug}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="font-mono text-[0.88rem] font-semibold">
                    {project.title}
                  </h3>
                  <span className="resume-muted font-mono text-[0.72rem] uppercase tracking-[0.14em]">
                    {project.year} · {project.role}
                  </span>
                </div>
                <p
                  className="mt-1 font-mono text-[0.8rem] leading-6"
                  style={{ color: '#333' }}
                >
                  {project.summary}
                </p>
                <p className="resume-muted mt-1 font-mono text-[0.72rem]">
                  {project.stack.join(' · ')}
                </p>
              </li>
            ))}
          </ul>
        </Section>

        {otherProjects.length > 0 && (
          <Section title="also shipped">
            <ul className="space-y-2">
              {otherProjects.map((project) => (
                <li key={project.slug}>
                  <h3 className="font-mono text-[0.84rem] font-semibold">
                    {project.title}
                  </h3>
                  <p
                    className="mt-1 font-mono text-[0.8rem] leading-6"
                    style={{ color: '#333' }}
                  >
                    {project.summary}
                  </p>
                </li>
              ))}
            </ul>
          </Section>
        )}

        <Section title="stack">
          <p className="resume-muted font-mono text-[0.8rem] leading-6">
            {techStack.map((tech) => tech.name).join(' · ')}
          </p>
        </Section>

        <Section title="education">
          <p className="font-mono text-[0.84rem]" style={{ color: '#333' }}>
            {resume.education}
          </p>
        </Section>
      </article>
    </div>
  )
}

export default ResumePage
