import { useEffect, useRef, useState } from 'react'
import { cn } from '@/utils/cn'
import Icon from '@/components/ui/Icon/Icon'
import VisuallyHidden from '@/components/ui/VisuallyHidden/VisuallyHidden'
import { useCarousel } from '@/hooks/useCarousel'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import styles from './Carousel.module.css'

const DEFAULT_INTERVAL = 6000

/**
 * Carrusel genérico. No conoce el contenido: recibe items + renderItem.
 *
 * - El desplazamiento es scroll nativo con snap (swipe, trackpad y teclado);
 *   flechas y dots sólo mueven `scrollLeft`.
 * - Autoplay controlado: avanza una página por `interval`, se pausa en hover,
 *   foco, pestaña oculta o fuera de pantalla, y se apaga con
 *   `prefers-reduced-motion`. El botón de pausa está siempre disponible.
 */
export default function Carousel({
  items,
  renderItem,
  getKey = (item) => item.id,
  ariaLabel = 'Carrusel',
  interval = DEFAULT_INTERVAL,
  labels = {
    previous: 'Ver anteriores',
    next: 'Ver siguientes',
    pause: 'Pausar carrusel',
    play: 'Reanudar carrusel',
  },
  className,
}) {
  const reducedMotion = useReducedMotion()
  const {
    trackRef,
    index,
    maxIndex,
    pageCount,
    next,
    prev,
    goTo,
    handleScroll,
    canPrev,
    canNext,
  } = useCarousel(items?.length ?? 0)

  const rootRef = useRef(null)
  const [playing, setPlaying] = useState(true)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [onScreen, setOnScreen] = useState(false)
  const [tabVisible, setTabVisible] = useState(() => !document.hidden)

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

  const rotating =
    playing &&
    !reducedMotion &&
    !hovered &&
    !focused &&
    onScreen &&
    tabVisible &&
    maxIndex > 0

  useEffect(() => {
    if (!rotating) return

    const id = setInterval(() => {
      goTo(index >= maxIndex ? 0 : index + 1)
    }, interval)

    return () => clearInterval(id)
  }, [rotating, interval, index, maxIndex, goTo])

  const handleBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false)
  }

  if (!items || items.length === 0) return null

  const canToggle = maxIndex > 0 && !reducedMotion

  return (
    <div
      ref={rootRef}
      className={cn(styles.root, className)}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={handleBlur}
    >
      <div
        ref={trackRef}
        className={styles.viewport}
        onScroll={handleScroll}
        role="group"
        aria-roledescription="carrusel"
        aria-label={ariaLabel}
        tabIndex={0}
      >
        {items.map((item, position) => (
          <div
            key={getKey(item)}
            className={styles.item}
            role="group"
            aria-roledescription="diapositiva"
            aria-label={`${position + 1} de ${items.length}`}
          >
            {renderItem(item, position)}
          </div>
        ))}
      </div>

      <VisuallyHidden aria-live={rotating ? 'off' : 'polite'}>
        {`Posición ${index + 1} de ${pageCount}`}
      </VisuallyHidden>

      <div className={styles.toolbar}>
        <div className={styles.dots}>
          {Array.from({ length: pageCount }, (_, position) => (
            <button
              key={position}
              type="button"
              className={cn(
                styles.dot,
                position === index && styles.dotActive,
              )}
              onClick={() => goTo(position)}
              aria-label={`Ir a la posición ${position + 1} de ${pageCount}`}
              aria-current={position === index ? 'true' : undefined}
            />
          ))}
        </div>

        <div className={styles.actions}>
          {canToggle ? (
            <button
              type="button"
              className={styles.control}
              onClick={() => setPlaying((current) => !current)}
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
              disabled={!canPrev}
              aria-label={labels.previous}
            >
              <Icon name="chevronLeft" size={18} />
            </button>
            <button
              type="button"
              className={styles.control}
              onClick={next}
              disabled={!canNext}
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
