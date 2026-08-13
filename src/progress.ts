import { useCallback, useEffect, useState } from 'react'
import type { Era, Feature, Started } from './types'

const KEY = 'cursor-edge:v1'

export type Progress = {
  started: Started
  adopted: string[]
}

const DEFAULT: Progress = { started: '2024', adopted: [] }

function load(): Progress {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return DEFAULT
    const parsed = JSON.parse(raw) as Progress
    if (!parsed.started || !Array.isArray(parsed.adopted)) return DEFAULT
    return parsed
  } catch {
    return DEFAULT
  }
}

const ERA_RANK: Record<Era | Started, number> = {
  '2023': 0,
  '2024': 1,
  '2025': 2,
  '2026': 3,
  now: 3,
}

export function likelyMissed(appeared: Era, started: Started): boolean {
  return ERA_RANK[appeared] > ERA_RANK[started]
}

export function useProgress() {
  const [progress, setProgress] = useState<Progress>(DEFAULT)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    setProgress(load())
    setReady(true)
  }, [])

  useEffect(() => {
    if (!ready) return
    localStorage.setItem(KEY, JSON.stringify(progress))
  }, [progress, ready])

  const setStarted = useCallback((started: Started) => {
    setProgress((p) => ({ ...p, started }))
  }, [])

  const toggle = useCallback((id: string) => {
    setProgress((p) => ({
      ...p,
      adopted: p.adopted.includes(id)
        ? p.adopted.filter((x) => x !== id)
        : [...p.adopted, id],
    }))
  }, [])

  const isAdopted = useCallback(
    (id: string) => progress.adopted.includes(id),
    [progress.adopted],
  )

  const reset = useCallback(() => setProgress(DEFAULT), [])

  return { progress, setStarted, toggle, isAdopted, reset }
}

export function nextEdge(
  list: Feature[],
  adopted: string[],
  started: Started,
  n = 3,
) {
  return [...list]
    .filter((f) => !adopted.includes(f.id))
    .sort((a, b) => {
      const miss =
        Number(likelyMissed(b.appeared, started)) -
        Number(likelyMissed(a.appeared, started))
      if (miss) return miss
      return b.leverage - a.leverage
    })
    .slice(0, n)
}

export function useHashView(views: string[], fallback: string) {
  const read = useCallback(() => {
    const h = window.location.hash.replace('#', '')
    return views.includes(h) ? h : fallback
  }, [views, fallback])

  const [view, setView] = useState(read)

  useEffect(() => {
    const onHash = () => setView(read())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [read])

  const go = useCallback((id: string) => {
    window.location.hash = id
    setView(id)
  }, [])

  return { view, go }
}
