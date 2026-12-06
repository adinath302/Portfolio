import React from 'react'

const SPOTIFY_EMBED_URL =
  'https://open.spotify.com/embed/playlist/5GWicPzHq8xkc63h9KJU0q?utm_source=generator&theme=0'

const PlaylistPanel = () => {
  const [hasError, setHasError] = React.useState(false)

  return (
    <div className="panel-flat relative isolate min-w-0 overflow-hidden rounded-[2rem] p-5 [contain:paint] sm:p-6">
      <section>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2
            data-text="playlists"
            className="glitch-hover select-none font-doto text-[1.75rem] font-black uppercase leading-none tracking-normal sm:text-[2.6rem]"
            style={{ color: 'var(--c-text)' }}
          >
            playlists
          </h2>
          <p
            className="font-mono text-[0.6rem] uppercase tracking-[0.2em] sm:tracking-[0.26em]"
            style={{ color: 'var(--c-text-muted)' }}
          >
            records shelf
          </p>
        </div>

        <div className="mt-5 overflow-hidden rounded-[1.25rem] ring-1" style={{ borderColor: 'var(--c-border)' }}>
          {hasError ? (
            <div
              className="flex h-[352px] items-center justify-center p-6 text-center font-mono text-sm"
              style={{ background: 'var(--c-overlay)', color: 'var(--c-text-sec)' }}
            >
              <p>
                Spotify player unavailable.{' '}
                <a
                  href="https://open.spotify.com/playlist/5GWicPzHq8xkc63h9KJU0q"
                  target="_blank"
                  rel="noreferrer"
                  className="underline"
                  style={{ color: 'var(--c-text)' }}
                >
                  Open in Spotify
                </a>
              </p>
            </div>
          ) : (
            <iframe
              src={SPOTIFY_EMBED_URL}
              width="100%"
              height="352"
              frameBorder="0"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
              className="w-full"
              style={{ borderRadius: '1.25rem' }}
              title="Spotify Player"
              onError={() => setHasError(true)}
            />
          )}
        </div>
      </section>
    </div>
  )
}

export default PlaylistPanel
