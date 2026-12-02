import { LazyMotion, MotionConfig, domAnimation } from 'motion/react'
import { DUR, EASE } from '@/utils/motion'

/**
 * Configuración global de movimiento.
 *
 * - `LazyMotion + domAnimation`: carga sólo las features usadas (sin layout ni
 *   drag, que no hacen falta), para no sumar el bundle completo.
 * - `reducedMotion="user"`: si el sistema pide movimiento reducido, motion
 *   omite los desplazamientos y conserva sólo el fundido.
 * - `transition` por defecto: micro-interacciones en `--dur-base` + `--ease-out`.
 */
export default function MotionProvider({ children }) {
  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig
        reducedMotion="user"
        transition={{ duration: DUR.base, ease: EASE.out }}
      >
        {children}
      </MotionConfig>
    </LazyMotion>
  )
}
