import React from 'react'
import { experience } from './data'

const delays = ['120ms', '180ms', '240ms']

const ExperiencePanel = () => {
  return (
    <aside className="motion-safe:animate-work-reveal min-w-0 [animation-delay:160ms]">
      <section className="panel-flat relative isolate overflow-hidden rounded-[2rem] p-5 sm:p-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2
            data-text="experience"
            className="glitch-hover select-none font-doto text-[1.75rem] font-black uppercase leading-none tracking-normal sm:text-[2.6rem]"
            style={{ color: 'var(--c-text)' }}
          >
            Experience
          </h2>
          <p
            className="font-mono text-[0.6rem] uppercase tracking-[0.2em] sm:tracking-[0.26em]"
            style={{ color: 'var(--c-accent)' }}
          >
            timeline
          </p>
        </div>

        <div className="mt-6 grid gap-3">
          {experience.map((item, index) => (
            <div
              key={`${item.role}-${index}`}
              className="grid gap-3 rounded-[1.25rem] px-4 py-4 font-mono text-[0.82rem] leading-5 ring-1 motion-safe:animate-work-reveal sm:grid-cols-[7.25rem_minmax(0,1fr)] sm:text-[0.86rem]"
              style={{
                background: 'var(--c-surface-flat)',
                borderColor: 'var(--c-border)',
                color: 'var(--c-text-sec)',
                animationDelay: delays[index],
              }}
            >
              <div>
                <p
                  className="text-[0.6rem] uppercase tracking-[0.14em]"
                  style={{ color: 'var(--c-text-muted)' }}
                >
                  {item.date}
                </p>
                <p
                  className="mt-2 text-[0.6rem] uppercase tracking-[0.14em]"
                  style={{ color: 'var(--c-text-muted)' }}
                >
                  {item.location}
                </p>
              </div>
              <div>
                <h3
                  className="font-mono text-[0.94rem] font-semibold sm:text-[1rem]"
                  style={{ color: 'var(--c-text)' }}
                >
                  {item.role}
                </h3>
                <p style={{ color: 'var(--c-text-sec)' }}>{item.org}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </aside>
  )
}

export default ExperiencePanel
