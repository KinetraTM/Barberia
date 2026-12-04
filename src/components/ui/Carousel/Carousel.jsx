import { useCallback, useEffect, useRef, useState } from 'react'
import { cn } from '@/utils/cn'
import Icon from '@/components/ui/Icon/Icon'
import { useCarousel } from '@/hooks/useCarousel'
import styles from './Carousel.module.css'

/**
 * Carrusel continuo. No conoce el contenido: recibe items + renderItem.
 *
 * - El track avanza de forma continua por rAF sobre `scrollLeft`; la lista se
 *   duplica para que el loop sea infinito y sin salto visible.
 * - El swipe, el arrastre y el trackpad siguen siendo nativos.
 * - Flechas y dots saltan a una card concreta (con easing) sin detener el
 *   carrusel de forma permanente; el botón de pausa lo detiene del todo.
 * - Se pausa al pasar el cursor o al enfocar, fuera de pantalla y con la
 *   pestaña oculta.
 */
export default function Carousel({
  items,
  renderItem,
  getKey = (item) => item.id,
  ariaLabel = 'Carrusel',
  labels = {
    previous: 'Ver anteriores',
    next: 'Ver siguientes',
    pause: 'Pausar carrusel',
    play: 'Reanudar carrusel',
  },
  className,
}) {
  const count = items?.length ?? 0
  const rootRef = useRef(null)
  const interactionTimer = useRef(0)
  const [playing, setPlaying] = useState(true)
  const [interacting, setInteracting] = useState(false)
  const [onScreen, setOnScreen] = useState(false)
  const [tabVisible, setTabVisible] = useState(() => !document.hidden)

  const markInteraction = useCallback(() => {
    setInteracting(true)
    window.clearTimeout(interactionTimer.current)
    interactionTimer.current = window.setTimeout(
      () => setInteracting(false),
      2000,
    )
  }, [])

  useEffect(() => () => window.clearTimeout(interactionTimer.current), [])

  const togglePlaying = () => {
    setPlaying((current) => !current)
    window.clearTimeout(interactionTimer.current)
    setInteracting(false)
  }

  const { trackRef, index, next, prev, goTo, beginDrag } = useCarousel(count, {
    paused: !playing || interacting,
    active: onScreen && tabVisible,
  })

  useEffect(() => {
    const node = rootRef.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => setOnScreen(entry.isIntersecting),
      { threshold: 0.25 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onVisibilityChange = () => setTabVisible(!document.hidden)
    document.addEventListener('visibilitychange', onVisibilityChange)
    return () =>
      document.removeEventListener('visibilitychange', onVisibilityChange)
  }, [])

  if (!items || count === 0) return null

  const slides = [...items, ...items]
  const canToggle = count > 1

  return (
    <div
      ref={rootRef}
      className={cn(styles.root, className)}
      onPointerDown={markInteraction}
      onKeyDown={markInteraction}
    >
      <div
        ref={trackRef}
        className={styles.viewport}
        role="group"
        aria-roledescription="carrusel"
        aria-label={ariaLabel}
        tabIndex={0}
        onPointerDown={beginDrag}
        onTouchStart={beginDrag}
      >
        {slides.map((item, position) => {
          const isClone = position >= count
          const itemIndex = position % count

          return (
            <div
              key={`${getKey(item)}-${position}`}
              className={styles.item}
              role="group"
              aria-roledescription="diapositiva"
              aria-label={`${itemIndex + 1} de ${count}`}
              aria-hidden={isClone || undefined}
            >
              {renderItem(item, itemIndex)}
            </div>
          )
        })}
      </div>

      <div className={styles.toolbar}>
        <div className={styles.dots}>
          {Array.from({ length: count }, (_, position) => (
            <button
              key={position}
              type="button"
              className={cn(styles.dot, position === index && styles.dotActive)}
              onClick={() => goTo(position)}
              aria-label={`Ir al trabajo ${position + 1} de ${count}`}
              aria-current={position === index ? 'true' : undefined}
            />
          ))}
        </div>

        <div className={styles.actions}>
          {canToggle ? (
            <button
              type="button"
              className={styles.control}
              onClick={togglePlaying}
              aria-label={playing ? labels.pause : labels.play}
            >
              <Icon name={playing ? 'pause' : 'play'} size={18} />
            </button>
          ) : null}

          <div className={styles.arrows}>
            <button
              type="button"
              className={styles.control}
              onClick={prev}
              disabled={!canToggle}
              aria-label={labels.previous}
            >
              <Icon name="chevronLeft" size={18} />
            </button>
            <button
              type="button"
              className={styles.control}
              onClick={next}
              disabled={!canToggle}
              aria-label={labels.next}
            >
              <Icon name="chevronRight" size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
