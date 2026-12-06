import React, { useCallback, useEffect, useRef, useState, Component } from 'react'
import SiteNav from './ohshin/SiteNav'
import HomePage from './ohshin/HomePage'
import WorkPage from './ohshin/WorkPage'
import NotesPage, { NotePage } from './ohshin/NotesPage'
import ResumePage from './ohshin/ResumePage'
import CommandPalette from './ohshin/CommandPalette'
import { notes, projects } from './ohshin/data'

class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }
  static getDerivedStateFromError() {
    return { hasError: true }
  }
  render() {
    if (this.state.hasError) {
      return (
        <div
          className="flex min-h-screen flex-col items-center justify-center p-8 text-center font-mono"
          style={{ background: 'var(--c-bg)', color: 'var(--c-text)' }}
        >
          <h1 className="font-doto text-3xl font-black uppercase">Something went wrong</h1>
          <p className="mt-4" style={{ color: 'var(--c-text-sec)' }}>
            Try refreshing the page.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="mt-6 rounded-full px-6 py-2 text-sm uppercase tracking-widest ring-1 transition-colors"
            style={{ background: 'var(--c-surface)', color: 'var(--c-text)' }}
          >
            Reload
          </button>
        </div>
      )
    }
    return this.props.children
  }
}

// Where the site is actually served from, taken from this bundle's own URL so it
// never depends on the current route. pushState makes the document its own base,
// so reading document.baseURI later would treat the active route as the base.
// In production the bundle lives at <base>/assets/*.js; in dev it is /src/*.jsx.
const basePath = () => {
  const dir = new URL('.', import.meta.url).pathname
  const match = dir.match(/^(.*?)\/assets\/$/)
  return match ? match[1] : ''
}

// 404.html redirects deep links to /<dir>/?/<route>; unwrap that here.
const redirectedSegments = () => {
  const search = window.location.search
  if (!search.startsWith('?')) return null
  const raw = search.slice(1).replace(/^\//, '').replace(/~and~/g, '/')
  const segments = raw.split('/').filter(Boolean).map(decodeURIComponent)
  return segments.length ? segments : null
}

const getRoute = () => {
  const root = basePath()
  let segments = redirectedSegments()

  if (!segments) {
    let pathname = window.location.pathname
    if (root && pathname.startsWith(root)) pathname = pathname.slice(root.length)
    segments = pathname.split('/').filter(Boolean).map(decodeURIComponent)
  }

  const [first, second] = segments
  if (!first) return { name: 'home' }
  if (first === 'work') return second ? { name: 'project', slug: second } : { name: 'work' }
  if (first === 'notes') return second ? { name: 'note', slug: second } : { name: 'notes' }
  if (first === 'resume') return { name: 'resume' }
  return { name: '404' }
}

const projectTitle = (slug) =>
  projects.find((project) => project.slug === slug)?.title ?? 'Project'

const noteTitle = (slug) =>
  notes.find((note) => note.slug === slug)?.title ?? 'Note'

const titleFor = (route) => {
  switch (route.name) {
    case 'work':
      return 'Work — Adinath Gaware'
    case 'project':
      return `${projectTitle(route.slug)} — Adinath Gaware`
    case 'notes':
      return 'Notes — Adinath Gaware'
    case 'note':
      return `${noteTitle(route.slug)} — Adinath Gaware`
    case 'resume':
      return 'Resume — Adinath Gaware'
    case '404':
      return 'Page not found — Adinath Gaware'
    default:
      return 'Adinath Gaware — Engineer · Designer · Shipper'
  }
}

const labelFor = (route) => {
  switch (route.name) {
    case 'work':
      return 'Work page'
    case 'project':
      return `${projectTitle(route.slug)} case study`
    case 'notes':
      return 'Notes'
    case 'note':
      return `Note: ${noteTitle(route.slug)}`
    case 'resume':
      return 'Resume'
    case '404':
      return 'Page not found'
    default:
      return 'Home page'
  }
}

const NotFound = ({ navigate }) => (
  <div
    className="flex min-h-screen flex-col items-center justify-center p-8 text-center font-mono"
    style={{ background: 'var(--c-bg)', color: 'var(--c-text)' }}
  >
    <h1
      className="font-doto text-6xl font-black uppercase"
      style={{ color: 'var(--c-text-faint)' }}
    >
      404
    </h1>
    <p className="mt-4" style={{ color: 'var(--c-text-sec)' }}>
      Page not found.
    </p>
    <a
      href="/"
      onClick={(event) => {
        event.preventDefault()
        navigate('/')
      }}
      className="mt-6 rounded-full px-6 py-2 text-sm uppercase tracking-widest ring-1 transition-colors"
      style={{ background: 'var(--c-surface)', color: 'var(--c-text)' }}
    >
      Go home
    </a>
  </div>
)

const AppInner = () => {
  const [route, setRoute] = useState(getRoute)
  const [pageKey, setPageKey] = useState(0)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const mainRef = useRef(null)
  const cleanedUrl = useRef(false)

  useEffect(() => {
    const onPop = () => {
      setRoute(getRoute())
      setPageKey((key) => key + 1)
      window.scrollTo(0, 0)
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  // Replace the ?/notes/slug redirect with a real path once we have routed.
  useEffect(() => {
    if (cleanedUrl.current || !redirectedSegments()) return
    cleanedUrl.current = true
    const root = basePath()
    // route names do not match URL segments, so map them explicitly
    const segment =
      route.name === 'project'
        ? `work/${route.slug}`
        : route.name === 'note'
          ? `notes/${route.slug}`
          : route.name === 'work'
            ? 'work'
            : route.name === 'notes'
              ? 'notes'
              : route.name === 'resume'
                ? 'resume'
                : ''
    window.history.replaceState({}, '', segment ? `${root}/${segment}` : `${root}/`)
  }, [route])

  useEffect(() => {
    document.title = titleFor(route)
  }, [route])

  useEffect(() => {
    mainRef.current?.focus({ preventScroll: true })
  }, [pageKey])

  useEffect(() => {
    const onKey = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setPaletteOpen((open) => !open)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const navigate = useCallback((to) => {
    const root = basePath()
    const href = to === '/' ? `${root}/` : `${root}${to}`
    window.history.pushState({}, '', href || '/')
    setRoute(getRoute())
    setPageKey((key) => key + 1)
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:text-black focus:outline-none"
      >
        Skip to content
      </a>
      <p className="sr-only" role="status" aria-live="polite">
        {labelFor(route)}
      </p>
      <main
        ref={mainRef}
        id="main-content"
        tabIndex={-1}
        className="text-fog outline-none"
        style={{ background: 'var(--c-bg)' }}
      >
        <ErrorBoundary>
          <div key={pageKey} className="page-enter">
            {route.name === '404' && <NotFound navigate={navigate} />}
            {route.name === 'project' && (
              <WorkPage slug={route.slug} navigate={navigate} />
            )}
            {route.name === 'work' && <WorkPage navigate={navigate} />}
            {route.name === 'notes' && <NotesPage navigate={navigate} />}
            {route.name === 'note' && (
              <div className="mx-auto w-full max-w-[1460px] px-4 py-6 sm:px-8 sm:py-8 lg:px-10 lg:py-10">
                <NotePage slug={route.slug} navigate={navigate} />
              </div>
            )}
            {route.name === 'resume' && (
              <div className="mx-auto w-full max-w-[1460px] px-4 py-6 sm:px-8 sm:py-8 lg:px-10 lg:py-10">
                <ResumePage navigate={navigate} />
              </div>
            )}
            {route.name === 'home' && <HomePage navigate={navigate} />}
          </div>
        </ErrorBoundary>
        <SiteNav
          route={route}
          navigate={navigate}
          onOpenPalette={() => setPaletteOpen(true)}
        />
      </main>
      {paletteOpen && (
        <CommandPalette
          onClose={() => setPaletteOpen(false)}
          navigate={navigate}
        />
      )}
    </>
  )
}

const App = () => <AppInner />

export default App
