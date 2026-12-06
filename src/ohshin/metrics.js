import { useEffect, useState } from 'react'
import { reach } from './data'

const CACHE_KEY = 'adinath-github-metrics'
const CACHE_TTL = 6 * 60 * 60 * 1000
const API = 'https://api.github.com/users/adinath302'

const format = (value) =>
  typeof value === 'number' && Number.isFinite(value)
    ? value.toLocaleString('en-US')
    : value

const yearsSince = (iso) => {
  const start = new Date(iso)
  if (Number.isNaN(start.getTime())) return null
  const years = (Date.now() - start.getTime()) / (365.25 * 24 * 60 * 60 * 1000)
  return Math.max(1, Math.floor(years))
}

const fromUser = (user) => ({
  repos: format(user?.public_repos),
  followers: format(user?.followers),
  years: format(yearsSince(user?.created_at)),
})

const fallback = () =>
  Object.fromEntries(reach.cards.map((card) => [card.key, card.metric]))

const readCache = () => {
  try {
    const raw = window.localStorage.getItem(CACHE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object' || !parsed.data) return null
    if (Date.now() - parsed.at > CACHE_TTL) return null
    return parsed.data
  } catch {
    return null
  }
}

const writeCache = (data) => {
  try {
    window.localStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), data }))
  } catch {
    /* storage can be full or disabled — the numbers still render */
  }
}

export const useGithubMetrics = () => {
  const [metrics, setMetrics] = useState(() => readCache() ?? fallback())

  useEffect(() => {
    if (readCache()) return

    const controller = new AbortController()

    fetch(API, { signal: controller.signal, headers: { Accept: 'application/vnd.github+json' } })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(`HTTP ${res.status}`))))
      .then((user) => {
        const next = fromUser(user)
        const merged = { ...fallback(), ...next }
        writeCache(merged)
        setMetrics(merged)
      })
      .catch(() => {
        /* rate limited or offline — keep the last known numbers */
      })

    return () => controller.abort()
  }, [])

  return metrics
}
