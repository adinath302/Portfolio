import React, { lazy, Suspense } from 'react'
import WorkHero from './WorkHero'
import ReachPanel from './ReachPanel'
import TechMarquee from './TechMarquee'
import ProjectPage from './ProjectPage'

const ExperiencePanel = lazy(() => import('./ExperiencePanel'))
const ProjectsPanel = lazy(() => import('./ProjectsPanel'))
const ReachOut = lazy(() => import('./ReachOut'))

const PanelSkeleton = () => (
  <div
    aria-hidden="true"
    className="panel-flat min-w-0 rounded-[2rem] p-5 motion-safe:animate-pulse sm:p-6"
  >
    <div className="h-7 w-40 rounded-full" style={{ background: 'var(--c-surface)' }} />
    <div className="mt-6 grid gap-3">
      {[0, 1, 2].map((key) => (
        <div
          key={key}
          className="h-[4.6rem] rounded-[1.25rem]"
          style={{ background: 'var(--c-surface-flat)' }}
        />
      ))}
    </div>
  </div>
)

const WorkPage = ({ navigate, slug }) => {
  return (
    <section
      id="projects"
      className="relative isolate min-h-screen overflow-hidden"
      style={{ background: 'var(--c-bg)', color: 'var(--c-text)' }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20"
        style={{
          background:
            'radial-gradient(circle_at_18%_12%,rgba(211,23,10,0.06),transparent_30%),radial-gradient(circle_at_78%_72%,var(--c-overlay),transparent_30%)',
        }}
      />

      <div className="relative z-10 mx-auto min-h-screen w-full max-w-[1460px] px-4 py-6 pb-[calc(var(--site-nav-height)+2rem+env(safe-area-inset-bottom))] sm:px-8 sm:py-8 lg:px-10 lg:py-10">
        {slug ? (
          <ProjectPage slug={slug} navigate={navigate} />
        ) : (
          <>
            <WorkHero />
            <ReachPanel />
            <TechMarquee />
            <div className="grid gap-8 py-4 lg:grid-cols-[minmax(18rem,0.56fr)_minmax(0,1fr)] lg:gap-8 lg:py-6">
              <Suspense fallback={<PanelSkeleton />}>
                <ExperiencePanel />
              </Suspense>
              <Suspense fallback={<PanelSkeleton />}>
                <ProjectsPanel navigate={navigate} />
              </Suspense>
            </div>
            <Suspense fallback={<PanelSkeleton />}>
              <ReachOut navigate={navigate} />
            </Suspense>
          </>
        )}
      </div>
    </section>
  )
}

export default WorkPage
