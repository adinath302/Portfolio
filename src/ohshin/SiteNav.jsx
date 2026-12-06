import React, { useEffect, useRef } from 'react'
import { socials } from './data'
import { SearchIcon } from './icons'
import { SOCIAL_ICONS } from './socialIcons'

const ALEX_SPRITE =
  'https://cdn.jsdelivr.net/npm/minecraft-assets@1.17.0/minecraft-assets/data/1.21.8/entity/player/slim/alex.png'
const PICKAXE =
  'https://cdn.jsdelivr.net/npm/minecraft-assets@1.17.0/minecraft-assets/data/1.21.8/items/diamond_pickaxe.png'

const linkBase =
  'relative z-10 min-w-[4.65rem] shrink-0 rounded-full px-2.5 py-2.5 text-center font-doto text-[10px] font-black tracking-[0.06em] outline-none focus-visible:ring-2 focus-visible:ring-white/50 sm:min-w-[6.6rem] sm:px-5 sm:py-3 sm:text-[14px] sm:tracking-[0.12em] transition-colors duration-150'

const activePill =
  'absolute inset-0 -z-10 rounded-full border shadow-[inset_0_1px_0_var(--c-glass-highlight),0_8px_24px_var(--c-shadow)]'

const SiteNav = ({ route, navigate, onOpenPalette }) => {
  const pillRef = useRef(null)

  useEffect(() => {
    const el = pillRef.current
    if (!el) return

    const measure = () => {
      const rect = el.getBoundingClientRect()
      const total = Math.max(0, Math.round(window.innerHeight - rect.top) + 12)
      document.documentElement.style.setProperty('--site-nav-height', `${total}px`)
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    window.addEventListener('resize', measure)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [])

  const goAbout = (e) => {
    e.preventDefault()
    if (route.name !== 'home') {
      navigate('/')
      window.setTimeout(() => {
        document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })
      }, 80)
      return
    }
    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })
  }

  const goRoute = (to) => (e) => {
    e.preventDefault()
    navigate(to)
  }

  const isActive = (name) => route.name === name

  const renderLink = ({ key, to, current, onClick, children }) => (
    <a
      key={key}
      href={to}
      onClick={onClick}
      aria-current={current ? 'page' : undefined}
      className={linkBase}
      style={{ color: current ? 'var(--c-text)' : 'var(--c-text-sec)' }}
    >
      {current && (
        <span
          className={activePill}
          style={{
            borderColor: 'var(--c-border)',
            background: 'var(--c-accent-soft)',
          }}
        />
      )}
      <span className="relative z-10 flex items-center justify-center gap-1.5 sm:gap-2">
        {children}
      </span>
    </a>
  )

  return (
    <>
      <button
        type="button"
        onClick={onOpenPalette}
        aria-label="Search this site (Control or Command K)"
        className="pointer-events-auto fixed right-3 top-3 z-40 flex items-center gap-2 rounded-full px-3 py-2 font-mono text-[0.6rem] uppercase tracking-[0.16em] transition-colors hover:border-[var(--c-accent)] sm:right-5 sm:top-5"
        style={{
          border: '1px solid var(--c-border)',
          background: 'rgba(10,12,17,0.55)',
          color: 'var(--c-text-sec)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
        }}
      >
        <SearchIcon className="h-3.5 w-3.5" />
        <span className="hidden sm:inline">⌘K</span>
      </button>

      <header
        data-site-nav="true"
        className="pointer-events-none fixed inset-x-0 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-30 flex w-full justify-center px-2 sm:bottom-6 sm:px-3"
      >
        <div
          ref={pillRef}
          className="pointer-events-auto relative max-w-[calc(100vw-1rem)] overflow-hidden rounded-full p-1 sm:max-w-full sm:p-1.5"
          style={{
            border: '1px solid var(--c-glass-border)',
            background: 'rgba(10,12,17,0.42)',
            boxShadow: 'var(--shadow-nav)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
          }}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full"
            style={{
              background:
                'linear-gradient(180deg,rgba(255,255,255,0.18),rgba(255,255,255,0.045) 42%,rgba(0,0,0,0.12))',
            }}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-px rounded-full"
            style={{ border: '1px solid rgba(255,255,255,0.06)' }}
          />
          <nav
            aria-label="Primary"
            className="relative flex max-w-full items-center justify-start gap-0.5 overflow-x-auto no-scrollbar sm:justify-center sm:gap-1.5 sm:overflow-visible"
          >
            <div className="relative flex shrink-0 items-center justify-center gap-0.5 sm:gap-1">
              {renderLink({
                key: 'home',
                to: '/',
                current: isActive('home'),
                onClick: goAbout,
                children: (
                  <>
                    <span
                      aria-hidden="true"
                      className="relative h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4"
                    >
                      <span
                        className="absolute inset-0 bg-no-repeat [image-rendering:pixelated]"
                        style={{
                          backgroundImage: `url(${ALEX_SPRITE})`,
                          backgroundSize: '128px 128px',
                          backgroundPosition: '-16px -16px',
                        }}
                      />
                      <span
                        className="absolute inset-0 bg-no-repeat [image-rendering:pixelated]"
                        style={{
                          backgroundImage: `url(${ALEX_SPRITE})`,
                          backgroundSize: '128px 128px',
                          backgroundPosition: '-80px -16px',
                        }}
                      />
                    </span>
                    abt me
                  </>
                ),
              })}

              {renderLink({
                key: 'work',
                to: '/work',
                current: isActive('work') || isActive('project'),
                onClick: goRoute('/work'),
                children: (
                  <>
                    <img
                      src={PICKAXE}
                      alt=""
                      aria-hidden="true"
                      className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4"
                      style={{ imageRendering: 'pixelated' }}
                    />
                    work
                  </>
                ),
              })}

              {renderLink({
                key: 'notes',
                to: '/notes',
                current: isActive('notes') || isActive('note'),
                onClick: goRoute('/notes'),
                children: (
                  <>
                    <span
                      aria-hidden="true"
                      className="font-mono text-[11px] leading-none"
                    >
                      ✎
                    </span>
                    notes
                  </>
                ),
              })}
            </div>

            <span
              aria-hidden="true"
              className="h-7 w-px shrink-0"
              style={{ background: 'var(--c-border)' }}
            />

            <div className="flex shrink-0 items-center gap-0.5 pr-0.5 sm:gap-1 sm:pr-1">
              {socials.map((social) => {
                const Icon = SOCIAL_ICONS[social.label]
                return (
                  <a
                    key={social.label}
                    aria-label={social.aria}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 sm:h-11 sm:w-11"
                    style={{ color: 'var(--c-text-sec)' }}
                    href={social.href}
                    rel="noreferrer"
                    target="_blank"
                  >
                    {Icon ? <Icon className={social.size} /> : null}
                  </a>
                )
              })}
            </div>
          </nav>
        </div>
      </header>
    </>
  )
}

export default SiteNav
