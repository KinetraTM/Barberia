import { m } from 'motion/react'
import { cn } from '@/utils/cn'
import { fade, reveal, revealItem, stagger, viewportOnce } from '@/utils/motion'

const PRESETS = { reveal, fade }

/**
 * Entrada por scroll de un bloque. Se dispara una sola vez, con el 20 %
 * del elemento visible, y sólo anima `opacity` y `transform`.
 *
 * `as` acepta un tag HTML (`div`, `section`, `figure`, `li`…).
 * `variant`: `reveal` (por defecto) o `fade` para medios grandes.
 */
export default function Reveal({
  as = 'div',
  variant = 'reveal',
  amount = viewportOnce.amount,
  delay = 0,
  className,
  children,
  ...rest
}) {
  const Component = m[as]

  return (
    <Component
      className={cn(className)}
      variants={PRESETS[variant] ?? reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
      transition={delay ? { delay } : undefined}
      {...rest}
    >
      {children}
    </Component>
  )
}

/**
 * Grupo escalonado: reparte el retardo entre sus `StaggerItem`.
 * Un solo grupo por sección evita el "todo se desliza" genérico.
 */
export function Stagger({
  as = 'div',
  amount = viewportOnce.amount,
  className,
  children,
  ...rest
}) {
  const Component = m[as]

  return (
    <Component
      className={cn(className)}
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
      {...rest}
    >
      {children}
    </Component>
  )
}

/** Hijo de `Stagger`. Hereda el estado del grupo por propagación de variants. */
export function StaggerItem({ as = 'div', className, children, ...rest }) {
  const Component = m[as]

  return (
    <Component className={cn(className)} variants={revealItem} {...rest}>
      {children}
    </Component>
  )
}
