import React, { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, SearchIcon } from './icons'
import { SOCIAL_ICONS } from './socialIcons'
import { notes, projects, resume, socials } from './data'

const CommandPalette = ({ onClose, navigate }) => {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const [copied, setCopied] = useState(false)
  const inputRef = useRef(null)
  const listRef = useRef(null)

  const items = useMemo(
    () => [
      { id: 'home', label: 'abt me', hint: 'home', run: () => navigate('/') },
      { id: 'work', label: 'work', hint: 'projects + experience', run: () => navigate('/work') },
      { id: 'notes', label: 'notes', hint: 'writing', run: () => navigate('/notes') },
      { id: 'resume', label: 'resume', hint: 'print / save as pdf', run: () => navigate('/resume') },
      ...projects.map((project) => ({
        id: `project-${project.slug}`,
        label: project.title,
        hint: `case study · ${project.year}`,
        run: () => navigate(`/work/${project.slug}`),
      })),
      ...notes.map((note) => ({
        id: `note-${note.slug}`,
        label: note.title,
        hint: `note · ${note.readingTime}`,
        run: () => navigate(`/notes/${note.slug}`),
      })),
      ...socials.map((social) => ({
        id: `social-${social.label}`,
        label: social.label,
        hint: 'open profile',
        url: social.href,
        iconKey: social.label,
      })),
      {
        id: 'copy-email',
        label: 'copy email',
        hint: resume.email,
        copy: resume.email,
      },
    ],
    [navigate],
  )

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase()
    if (!needle) return items
    return items.filter((item) =>
      `${item.label} ${item.hint}`.toLowerCase().includes(needle),
    )
  }, [items, query])

  // focus + scroll lock are external systems, so they are fine in an effect
  useEffect(() => {
    const id = window.setTimeout(() => inputRef.current?.focus(), 30)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.clearTimeout(id)
      document.body.style.overflow = previousOverflow
    }
  }, [])

  useEffect(() => {
    const el = listRef.current?.querySelector('[data-active="true"]')
    el?.scrollIntoView({ block: 'nearest' })
  }, [active])

  const choose = (item) => {
    if (!item) return
    if (item.copy) {
      const done = () => {
        setCopied(true)
        window.setTimeout(() => setCopied(false), 1600)
      }
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(item.copy).then(done).catch(done)
      } else {
        done()
      }
      return
    }
    onClose()
    if (item.url) {
      window.open(item.url, '_blank', 'noopener,noreferrer')
      return
    }
    item.run?.()
  }

  const onKeyDown = (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActive((value) => (results.length ? (value + 1) % results.length : 0))
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActive((value) =>
        results.length ? (value - 1 + results.length) % results.length : 0,
      )
    } else if (event.key === 'Enter') {
      event.preventDefault()
      choose(results[active])
    } else if (event.key === 'Escape') {
      event.preventDefault()
      onClose()
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[14vh] sm:pt-[18vh]">
      <button
        type="button"
        aria-label="Close search"
        onClick={onClose}
        className="palette-scrim absolute inset-0 cursor-default"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Jump to"
        className="relative w-full max-w-xl overflow-hidden rounded-2xl"
        style={{
          background: 'rgba(10, 11, 16, 0.92)',
          border: '1px solid var(--c-border-strong)',
          boxShadow: 'var(--shadow-glass-lg)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
        }}
        onKeyDown={onKeyDown}
      >
        <div
          className="flex items-center gap-3 px-4 py-3"
          style={{ borderBottom: '1px solid var(--c-border)' }}
        >
          <SearchIcon className="h-4 w-4 shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setActive(0)
            }}
            placeholder="jump to a page, project or note…"
            aria-label="Search pages, projects and notes"
            className="w-full bg-transparent font-mono text-[0.85rem] outline-none placeholder:text-[var(--c-text-muted)]"
            style={{ color: 'var(--c-text)' }}
          />
          <kbd
            className="hidden shrink-0 rounded border px-1.5 py-0.5 font-mono text-[0.6rem] sm:block"
            style={{ borderColor: 'var(--c-border)', color: 'var(--c-text-muted)' }}
          >
            esc
          </kbd>
        </div>

        <div
          ref={listRef}
          role="listbox"
          aria-label="Results"
          className="max-h-[min(52vh,26rem)] overflow-y-auto p-2"
        >
          {results.length === 0 && (
            <p
              className="px-3 py-6 text-center font-mono text-[0.75rem]"
              style={{ color: 'var(--c-text-muted)' }}
            >
              nothing matches “{query}”
            </p>
          )}
          {results.map((item, index) => {
            const Icon = item.iconKey ? SOCIAL_ICONS[item.iconKey] : null
            const isActive = index === active
            return (
              <button
                key={item.id}
                type="button"
                role="option"
                aria-selected={isActive}
                data-active={isActive}
                onMouseEnter={() => setActive(index)}
                onClick={() => choose(item)}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors"
                style={{
                  background: isActive ? 'var(--c-accent-soft)' : 'transparent',
                }}
              >
                <span
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full"
                  style={{
                    background: 'var(--c-surface)',
                    color: 'var(--c-text-sec)',
                  }}
                >
                  {Icon ? <Icon className="h-3.5 w-3.5" /> : <ArrowRight className="h-3.5 w-3.5" />}
                </span>
                <span className="min-w-0 flex-1">
                  <span
                    className="block truncate font-mono text-[0.8rem]"
                    style={{ color: 'var(--c-text)' }}
                  >
                    {item.label}
                  </span>
                  <span
                    className="block truncate font-mono text-[0.62rem] uppercase tracking-[0.14em]"
                    style={{ color: 'var(--c-text-muted)' }}
                  >
                    {item.hint}
                  </span>
                </span>
                {item.copy && copied && (
                  <span
                    className="shrink-0 font-mono text-[0.6rem] uppercase tracking-[0.14em]"
                    style={{ color: 'var(--c-accent)' }}
                  >
                    copied
                  </span>
                )}
                {item.url && (
                  <span
                    className="shrink-0 font-mono text-[0.6rem] uppercase tracking-[0.14em]"
                    style={{ color: 'var(--c-text-muted)' }}
                  >
                    ↗
                  </span>
                )}
              </button>
            )
          })}
        </div>

        <div
          className="flex items-center justify-between px-4 py-2 font-mono text-[0.58rem] uppercase tracking-[0.16em]"
          style={{ borderTop: '1px solid var(--c-border)', color: 'var(--c-text-muted)' }}
        >
          <span>↑↓ move · ↵ open</span>
          <span>{results.length} results</span>
        </div>
      </div>
    </div>
  )
}

export default CommandPalette
