import React, { useState } from 'react'
import GlitchText from './GlitchText'
import HeroBackdrop from './HeroBackdrop'
import { ArrowRight } from './icons'
import { hero, resume } from './data'

const Hero = ({ navigate }) => {
  const [copied, setCopied] = useState(false)

  const go = (event, to) => {
    if (!to.startsWith('/')) return
    event.preventDefault()
    navigate(to)
  }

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

  return (
    <section id="hero" className="relative isolate min-h-[100svh] overflow-hidden">
      {/* base backdrop */}
      <div className="absolute inset-0">
        <div
          className="h-full w-full"
          style={{ background: 'var(--hero-bg)' }}
        />
      </div>

      {/* photo backdrop, fades in under the CRT texture once decoded */}
      <HeroBackdrop />

      {/* scanline + glow layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] hidden mix-blend-screen sm:block"
        style={{
          opacity: 0.18,
          backgroundImage: 'var(--hero-scanline)',
        }}
      />

      {/* diagonal grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[3] hidden sm:block"
        style={{
          opacity: 0.08,
          backgroundImage: 'var(--hero-grid)',
          backgroundSize: '32px 32px',
        }}
      />

      {/* dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[4] hidden sm:block"
        style={{
          opacity: 0.09,
          backgroundImage: 'var(--hero-dot)',
          backgroundSize: '5px 5px',
        }}
      />

      {/* diagonal glow beam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[-18%] top-[-28%] z-[5] hidden h-[42rem] rotate-[-9deg] blur-2xl sm:block"
        style={{
          opacity: 0.14,
          background: 'var(--hero-beam)',
          transform: 'translateX(-18%)',
        }}
      />

      <div className="relative z-10 flex min-h-[100svh] items-center justify-center px-4 py-24 text-center sm:px-6">
        <div className="relative w-full max-w-5xl">
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 -z-10 h-72 w-[min(92vw,54rem)] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[78px] sm:h-[22rem] md:h-[26rem]"
            style={{ background: 'var(--hero-glow-bg)' }}
          />

          {hero.available && (
            <p
              className="mb-7 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[0.6rem] uppercase tracking-[0.22em]"
              style={{
                borderColor: 'var(--c-border-strong)',
                background: 'var(--c-accent-soft)',
                color: 'var(--c-text)',
              }}
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full"
                style={{
                  background: 'var(--c-accent)',
                  boxShadow: '0 0 10px var(--c-accent)',
                }}
              />
              {hero.availability}
            </p>
          )}

          <h1
            className="font-doto text-[2.25rem] font-semibold leading-[1.04] tracking-normal sm:text-[3.5rem] md:text-[4.75rem] lg:text-[6rem]"
            style={{ color: 'var(--c-text)', textShadow: 'var(--hero-text-shadow)' }}
          >
            <GlitchText
              text={hero.title}
              charDelay={hero.titleCharDelay}
              startDelay={hero.titleStartDelay}
            />
          </h1>

          <p
            className="mt-5 font-doto text-[13px] font-medium tracking-[0.1em] sm:mt-6 sm:text-[18px] sm:tracking-[0.14em] md:text-[24px]"
            style={{ color: 'var(--c-text-sec)' }}
          >
            <GlitchText
              text={hero.subtitle}
              charDelay={hero.subtitleCharDelay}
              startDelay={hero.subtitleStartDelay}
            />
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            {hero.actions.map((action) =>
              action.primary ? (
                <a
                  key={action.label}
                  href={action.href}
                  onClick={(event) => go(event, action.href)}
                  className="inline-flex items-center gap-2 rounded-full px-5 py-3 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.18em] transition-transform duration-200 hover:-translate-y-0.5"
                  style={{
                    background: 'var(--c-text)',
                    color: 'var(--c-bg)',
                    boxShadow: '0 14px 40px var(--c-shadow-strong)',
                  }}
                >
                  {action.label}
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              ) : (
                <a
                  key={action.label}
                  href={action.href}
                  onClick={(event) => go(event, action.href)}
                  className="inline-flex items-center gap-2 rounded-full border px-5 py-3 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.18em] transition-transform duration-200 hover:-translate-y-0.5"
                  style={{
                    borderColor: 'var(--c-border-strong)',
                    background: 'var(--c-surface)',
                    color: 'var(--c-text)',
                  }}
                >
                  {action.label}
                </a>
              ),
            )}

            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-2 rounded-full border px-5 py-3 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.18em] transition-colors duration-200"
              style={{
                borderColor: 'var(--c-border)',
                color: 'var(--c-text-sec)',
              }}
            >
              {copied ? 'email copied' : 'copy email'}
              <span className="sr-only" aria-live="polite">
                {copied ? 'Email address copied to clipboard' : ''}
              </span>
            </button>
          </div>

          <dl className="mx-auto mt-12 grid max-w-3xl gap-4 text-left sm:grid-cols-3 sm:gap-6">
            {hero.now.map((item) => (
              <div key={item.label} className="min-w-0">
                <dt
                  className="font-mono text-[0.58rem] uppercase tracking-[0.22em]"
                  style={{ color: 'var(--c-text-muted)' }}
                >
                  {item.label}
                </dt>
                <dd
                  className="mt-1.5 font-mono text-[0.74rem] leading-5"
                  style={{ color: 'var(--c-text-sec)' }}
                >
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

export default Hero
