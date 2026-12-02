import { LazyMotion, MotionConfig, domAnimation } from 'motion/react'
import { DUR, EASE } from '@/utils/motion'

/**
 * Configuración global de movimiento.
 *
 * - `LazyMotion + domAnimation`: carga sólo las features usadas (sin layout ni
 *   drag, que no hacen falta), para no sumar el bundle completo.
 * - `reducedMotion="never"`: excepción acordada; las animaciones se ejecutan
 *   aunque el sistema pida movimiento reducido.
 * - `transition` por defecto: micro-interacciones en `--dur-base` + `--ease-out`.
 */
export default function MotionProvider({ children }) {
  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig
        reducedMotion="never"
        transition={{ duration: DUR.base, ease: EASE.out }}
      >
        {children}
      </MotionConfig>
    </LazyMotion>
  )
}
