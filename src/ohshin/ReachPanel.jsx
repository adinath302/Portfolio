import React from 'react'
import { reach } from './data'
import { ClockIcon, GithubIcon, InfoIcon } from './icons'
import { useGithubMetrics } from './metrics'

const CARD_ICONS = {
  github: GithubIcon,
  clock: ClockIcon,
}

const cardBase =
  'relative isolate grid min-h-[10rem] min-w-0 overflow-hidden rounded-[1.25rem] px-4 py-4 sm:min-h-[12rem] sm:rounded-[1.5rem] sm:px-5 sm:py-5'

const delays = ['160ms', '220ms', '280ms']

const StatCard = ({ card, metric, index }) => {
  const Icon = CARD_ICONS[card.icon]
  const body = (
    <>
      <div
        className="flex items-center justify-between gap-4 font-mono text-[0.62rem] uppercase tracking-[0.16em] sm:text-[0.68rem]"
        style={{ color: 'var(--c-text-muted)' }}
      >
        <span className="flex items-center gap-2">
          {Icon ? <Icon className="h-4 w-4" /> : null}
          {card.icon}
        </span>
        <span className="font-mono text-[0.56rem]" style={{ color: 'var(--c-accent)' }}>
          {card.index}
        </span>
      </div>

      <div className="relative mt-8 min-w-0 overflow-hidden">
        <p
          className="truncate font-doto text-[clamp(1.8rem,4.8vw,3.4rem)] font-black uppercase leading-none tracking-[-0.04em]"
          style={{ color: 'var(--c-text)', textShadow: '0 0 18px var(--c-accent-glow)' }}
        >
          {metric ?? card.metric}
        </p>
        <p
          className="mt-3 font-mono text-[0.62rem] uppercase tracking-[0.16em]"
          style={{ color: 'var(--c-text-sec)' }}
        >
          {card.metricLabel}
        </p>
      </div>
    </>
  )

  const style = {
    background: 'var(--c-surface-flat)',
    border: '1px solid var(--c-border)',
    animationDelay: delays[index],
  }

  if (card.href) {
    return (
      <a
        href={card.href}
        target="_blank"
        rel="noreferrer"
        className={`${cardBase} motion-safe:animate-work-reveal transition-colors duration-200 hover:border-[var(--c-accent)]`}
        style={style}
      >
        {body}
      </a>
    )
  }

  return (
    <div className={`${cardBase} motion-safe:animate-work-reveal`} style={style}>
      {body}
    </div>
  )
}

const ReachPanel = () => {
  const metrics = useGithubMetrics()

  return (
    <div className="motion-safe:animate-work-reveal py-8 [animation-delay:120ms] lg:py-10">
      <div className="panel-flat relative isolate overflow-hidden rounded-[2rem] p-5 sm:p-7">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2
            data-text="reach"
            className="glitch-hover select-none font-doto text-[2rem] font-black uppercase leading-none tracking-normal sm:text-[3.6rem]"
            style={{ color: 'var(--c-text)' }}
          >
            {reach.title}
          </h2>
          <p
            className="font-mono text-[0.6rem] uppercase tracking-[0.2em] sm:tracking-[0.26em]"
            style={{ color: 'var(--c-accent)' }}
          >
            {reach.label}
          </p>
        </div>

        <p
          className="mt-3 flex items-start gap-2 font-mono text-[0.66rem] leading-5 sm:text-[0.7rem]"
          style={{ color: 'var(--c-text-muted)' }}
        >
          <InfoIcon className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          {reach.note}
        </p>

        <div className="mt-6 grid min-w-0 gap-3 sm:gap-4 lg:grid-cols-3">
          {reach.cards.map((card, index) => (
            <StatCard
              key={card.key}
              card={card}
              metric={metrics[card.key]}
              index={index}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default ReachPanel
