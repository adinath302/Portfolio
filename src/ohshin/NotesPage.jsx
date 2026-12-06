import React from 'react'
import { notes } from './data'

const DateLine = ({ note }) => (
  <span
    className="font-mono text-[0.6rem] uppercase tracking-[0.22em]"
    style={{ color: 'var(--c-text-muted)' }}
  >
    <time dateTime={note.date}>
      {new Date(`${note.date}T00:00:00`).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })}
    </time>
    <span aria-hidden="true"> · </span>
    {note.readingTime}
  </span>
)

export const NotesPage = ({ navigate }) => (
  <div className="pb-[calc(var(--site-nav-height)+3rem+env(safe-area-inset-bottom))]">
    <header className="border-b pb-8" style={{ borderColor: 'var(--c-border)' }}>
      <p
        className="font-mono text-[0.6rem] uppercase tracking-[0.24em]"
        style={{ color: 'var(--c-accent)' }}
      >
        notes / writing
      </p>
      <h1
        className="glitch-hover mt-4 select-none font-doto text-[clamp(2.4rem,9vw,5rem)] font-black uppercase leading-[0.86]"
        data-text="notes"
        style={{ color: 'var(--c-text)' }}
      >
        notes
      </h1>
      <p
        className="mt-5 max-w-[62ch] font-mono text-[0.88rem] leading-7"
        style={{ color: 'var(--c-text-sec)' }}
      >
        Short notes on decisions made while building this site and the other
        things I ship — systems, performance and the trade-offs behind them.
      </p>
    </header>

    <ol className="mt-2 divide-y" style={{ borderColor: 'var(--c-border)' }}>
      {notes.map((note) => (
        <li key={note.slug} style={{ borderColor: 'var(--c-border)' }}>
          <a
            href={`/notes/${note.slug}`}
            onClick={(event) => {
              event.preventDefault()
              navigate(`/notes/${note.slug}`)
            }}
            className="group grid gap-3 py-7 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-baseline sm:gap-8"
          >
            <div className="min-w-0">
              <h2
                className="font-doto text-[clamp(1.4rem,3.4vw,2rem)] font-black uppercase leading-none transition-colors group-hover:text-[var(--c-accent)]"
                style={{ color: 'var(--c-text)' }}
              >
                {note.title}
              </h2>
              <p
                className="mt-3 max-w-[64ch] font-mono text-[0.82rem] leading-6"
                style={{ color: 'var(--c-text-sec)' }}
              >
                {note.excerpt}
              </p>
            </div>
            <DateLine note={note} />
          </a>
        </li>
      ))}
    </ol>
  </div>
)

export const NotePage = ({ slug, navigate }) => {
  const index = notes.findIndex((entry) => entry.slug === slug)
  const note = notes[index]

  if (!note) {
    return (
      <section className="flex min-h-[70svh] flex-col items-center justify-center px-4 text-center font-mono">
        <p className="font-doto text-4xl font-black uppercase">missing note</p>
        <a
          href="/notes"
          onClick={(event) => {
            event.preventDefault()
            navigate('/notes')
          }}
          className="mt-5 text-sm uppercase tracking-[0.2em] underline"
          style={{ color: 'var(--c-text-sec)' }}
        >
          all notes
        </a>
      </section>
    )
  }

  const nextNote = notes[(index + 1) % notes.length]

  return (
    <div className="pb-[calc(var(--site-nav-height)+3rem+env(safe-area-inset-bottom))]">
      <a
        href="/notes"
        onClick={(event) => {
          event.preventDefault()
          navigate('/notes')
        }}
        className="inline-flex items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.22em]"
        style={{ color: 'var(--c-text-muted)' }}
      >
        <span aria-hidden="true">←</span> all notes
      </a>

      <header
        className="mt-6 border-b pb-8"
        style={{ borderColor: 'var(--c-border)' }}
      >
        <DateLine note={note} />
        <h1
          className="mt-4 max-w-[26ch] font-doto text-[clamp(2rem,5.6vw,3.6rem)] font-black uppercase leading-[0.92]"
          style={{ color: 'var(--c-text)' }}
        >
          {note.title}
        </h1>
      </header>

      <article className="mt-8 max-w-[68ch]">
        {note.body.map((block, blockIndex) =>
          block.type === 'h2' ? (
            <h2
              key={blockIndex}
              className="mt-10 font-doto text-[1.45rem] font-black uppercase leading-none"
              style={{ color: 'var(--c-text)' }}
            >
              {block.text}
            </h2>
          ) : (
            <p
              key={blockIndex}
              className="mt-5 font-mono text-[0.92rem] leading-[1.85]"
              style={{ color: 'var(--c-text-sec)' }}
            >
              {block.text}
            </p>
          ),
        )}
      </article>

      {nextNote && nextNote.slug !== note.slug && (
        <a
          href={`/notes/${nextNote.slug}`}
          onClick={(event) => {
            event.preventDefault()
            navigate(`/notes/${nextNote.slug}`)
          }}
          className="group mt-12 flex flex-wrap items-end justify-between gap-4 border-t pt-6"
          style={{ borderColor: 'var(--c-border)' }}
        >
          <span
            className="font-mono text-[0.6rem] uppercase tracking-[0.22em]"
            style={{ color: 'var(--c-text-muted)' }}
          >
            next note
          </span>
          <span
            className="font-doto text-[clamp(1.3rem,4vw,2.2rem)] font-black uppercase leading-none transition-colors group-hover:text-[var(--c-accent)]"
            style={{ color: 'var(--c-text)' }}
          >
            {nextNote.title} →
          </span>
        </a>
      )}
    </div>
  )
}

export default NotesPage
