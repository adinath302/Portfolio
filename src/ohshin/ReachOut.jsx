import React, { useState } from 'react'
import { reachOut, resume } from './data'
import { ArrowUpRight, MailIcon } from './icons'

const delays = ['200ms', '270ms', '340ms']

const ReachOut = ({ navigate }) => {
  const [copied, setCopied] = useState(false)

  const copyEmail = () => {
    const done = () => {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    }
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(resume.email).then(done).catch(done)
    } else {
      done()
    }
  }

  const onButtonClick = (button) => (event) => {
    if (button.external) return
    event.preventDefault()
    navigate(button.href)
  }

  return (
    <div className="motion-safe:animate-work-reveal py-8 [animation-delay:300ms] lg:py-10">
      <div className="panel-flat relative isolate overflow-hidden rounded-[2.5rem] p-5 sm:p-7 lg:p-8">
        {/* subtle accent stripe */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[3px]"
          style={{ background: 'linear-gradient(90deg, var(--c-accent), transparent 60%)' }}
        />

        <div className="grid gap-6 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1fr)] lg:items-end">
          <div>
            <p
              className="font-mono text-[0.62rem] uppercase tracking-[0.22em] sm:tracking-[0.26em]"
              style={{ color: 'var(--c-accent)' }}
            >
              {reachOut.kicker}
            </p>
            <h2
              data-text="reach out"
              className="glitch-hover select-none mt-4 font-doto text-[clamp(2.2rem,8vw,5rem)] font-black uppercase leading-[0.84] tracking-normal"
              style={{ color: 'var(--c-text)' }}
            >
              reach out
            </h2>
          </div>
          <div className="lg:justify-self-end">
            <p
              className="max-w-[58ch] font-mono text-[0.84rem] leading-7 sm:text-[0.9rem]"
              style={{ color: 'var(--c-text-sec)' }}
            >
              {reachOut.intro}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-full border px-3.5 py-2 font-mono text-[0.62rem] font-semibold uppercase tracking-[0.16em] transition-colors duration-200"
                style={{
                  borderColor: 'var(--c-border-strong)',
                  color: copied ? 'var(--c-accent)' : 'var(--c-text-sec)',
                }}
              >
                <MailIcon className="h-3.5 w-3.5" />
                {copied ? 'email copied' : 'copy email'}
              </button>
              <span className="sr-only" aria-live="polite">
                {copied ? 'Email address copied to clipboard' : ''}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-7 grid gap-3 sm:mt-8 sm:gap-4 lg:grid-cols-3">
          {reachOut.channels.map((channel, index) => (
            <div
              key={channel.label}
              className="relative min-w-0 overflow-hidden rounded-[1.5rem] p-4 motion-safe:animate-work-reveal sm:rounded-[1.75rem] sm:p-6"
              style={{
                background: 'var(--c-surface-flat)',
                border: '1px solid var(--c-border)',
                animationDelay: delays[index],
              }}
            >
              <p
                className="font-mono text-[0.6rem] uppercase tracking-[0.22em]"
                style={{ color: 'var(--c-accent)' }}
              >
                {channel.index} / {channel.label}
              </p>
              <div className="mt-5 grid gap-6">
                <div>
                  <h3
                    className="font-doto text-[1.85rem] font-black uppercase leading-[0.92] tracking-normal sm:text-[2.2rem]"
                    style={{ color: 'var(--c-text)' }}
                  >
                    {channel.title}
                  </h3>
                  <p
                    className="mt-4 font-mono text-[0.78rem] leading-6"
                    style={{ color: 'var(--c-text-sec)' }}
                  >
                    {channel.copy}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {channel.buttons.map((button) => (
                    <a
                      key={button.label}
                      href={button.href}
                      target={button.external ? '_blank' : undefined}
                      rel={button.external ? 'noreferrer' : undefined}
                      onClick={onButtonClick(button)}
                      className="inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-[0.64rem] font-semibold uppercase tracking-[0.16em] transition-transform hover:-translate-y-0.5"
                      style={{
                        background: 'var(--c-text)',
                        color: 'var(--c-bg)',
                        boxShadow: '0 12px 32px var(--c-shadow)',
                      }}
                    >
                      {button.label}
                      {button.external && <ArrowUpRight />}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ReachOut
