import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from '../App.jsx'

describe('App routing', () => {
  beforeEach(() => {
    window.history.replaceState({}, '', '/')
  })

  it('renders home on root path', () => {
    render(<App />)
    expect(document.title).toBe('Adinath Gaware — Engineer · Designer · Shipper')
  })

  it('renders work page on /work', () => {
    window.history.replaceState({}, '', '/work')
    render(<App />)
    expect(document.title).toBe('Work — Adinath Gaware')
  })

  it('renders notes page on /notes', () => {
    window.history.replaceState({}, '', '/notes')
    render(<App />)
    expect(document.title).toBe('Notes — Adinath Gaware')
  })

  it('renders resume page on /resume', () => {
    window.history.replaceState({}, '', '/resume')
    render(<App />)
    expect(document.title).toBe('Resume — Adinath Gaware')
  })

  it('renders 404 page on unknown route', () => {
    window.history.replaceState({}, '', '/this-does-not-exist')
    render(<App />)
    expect(document.title).toBe('Page not found — Adinath Gaware')
    expect(screen.getByRole('link', { name: /go home/i })).toBeInTheDocument()
  })
})
