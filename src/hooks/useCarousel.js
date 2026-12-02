import { useCallback, useEffect, useRef, useState } from 'react'

const SPEED = 40 // px/s del avance continuo
const SEEK_EASING = 120 // menor = más rápido al saltar a una card
const RESUME_DELAY = 900 // ms de gracia tras soltar el arrastre

function wrap(value, size) {
  if (!size) return value
  return ((value % size) + size) % size
}

/**
 * Carrusel continuo sobre scroll nativo.
 *
 * - La lista de items se renderiza duplicada: al llegar a `setWidth` la
 *   posición se reinicia y el contenido es idéntico, así el loop no se nota.
 * - `scrollLeft` avanza por `requestAnimationFrame` (no por páginas), de modo
 *   que el movimiento es continuo y el swipe táctil sigue funcionando.
 * - `goTo` interpola hacia la card pedida (flechas y dots) con la copia más
 *   cercana, sin recorrer toda la lista.
 * - Mientras el usuario arrastra (o la inercia sigue viva) no se escribe
 *   `scrollLeft`; al reanudar se parte de la posición real.
 *
 * @param {number} count cantidad de items reales
 * @param {{ paused?: boolean, active?: boolean }} options
 */
export function useCarousel(count, { paused = false, active = true } = {}) {
  const trackRef = useRef(null)
  const metrics = useRef({ step: 0, setWidth: 0 })
  const pos = useRef(0)
  const target = useRef(null)
  const frame = useRef(0)
  const pausedRef = useRef(paused)
  const resumeAt = useRef(0)
  const indexRef = useRef(0)

  const [index, setIndex] = useState(0)

  useEffect(() => {
    pausedRef.current = paused
  }, [paused])

  const measure = useCallback(() => {
    const track = trackRef.current
    const first = track?.firstElementChild
    if (!track || !first) return

    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0
    const step = first.getBoundingClientRect().width + gap
    if (step <= 0) return

    metrics.current.step = step
    metrics.current.setWidth = step * count
    pos.current = track.scrollLeft
  }, [count])

  useEffect(() => {
    const track = trackRef.current
    measure()

    const observer = new ResizeObserver(measure)
    if (track) observer.observe(track)

    return () => observer.disconnect()
  }, [measure])

  useEffect(() => {
    if (!active) return

    const track = trackRef.current
    if (!track) return

    pos.current = track.scrollLeft
    let last = performance.now()

    const tick = (now) => {
      const dt = Math.min(now - last, 64)
      last = now

      const { step, setWidth } = metrics.current

      if (setWidth) {
        if (now < resumeAt.current) {
          pos.current = track.scrollLeft
        } else if (target.current !== null) {
          let delta = target.current - pos.current
          if (delta > setWidth / 2) delta -= setWidth
          else if (delta < -setWidth / 2) delta += setWidth

          const easing = Math.abs(delta) < 0.6 ? 1 : Math.min(1, dt / SEEK_EASING)
          pos.current = wrap(pos.current + delta * easing, setWidth)
          if (Math.abs(delta) < 0.6) target.current = null
          track.scrollLeft = pos.current
        } else if (pausedRef.current) {
          pos.current = track.scrollLeft
        } else {
          pos.current = wrap(pos.current + (SPEED * dt) / 1000, setWidth)
          track.scrollLeft = pos.current
        }

        const nextIndex = ((Math.round(pos.current / step) % count) + count) % count
        if (nextIndex !== indexRef.current) {
          indexRef.current = nextIndex
          setIndex(nextIndex)
        }
      }

      frame.current = requestAnimationFrame(tick)
    }

    frame.current = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame.current)
      pos.current = track.scrollLeft
    }
  }, [active, count])

  const goTo = useCallback(
    (value) => {
      const { step, setWidth } = metrics.current
      if (!step || !setWidth) return

      const normalized = ((Math.round(value) % count) + count) % count
      target.current = normalized * step
      indexRef.current = normalized
      setIndex(normalized)
    },
    [count],
  )

  const next = useCallback(() => goTo(indexRef.current + 1), [goTo])
  const prev = useCallback(() => goTo(indexRef.current - 1), [goTo])

  const beginDrag = useCallback(() => {
    target.current = null
    resumeAt.current = performance.now() + RESUME_DELAY
  }, [])

  return {
    trackRef,
    index,
    count,
    next,
    prev,
    goTo,
    beginDrag,
  }
}
