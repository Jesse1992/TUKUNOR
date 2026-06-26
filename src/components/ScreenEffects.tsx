import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

interface ScreenEffectsProps {
  active: boolean
  onComplete?: () => void
}

const EFFECT_DURATION_MS = 900

export default function ScreenEffects({ active, onComplete }: ScreenEffectsProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rafRef = useRef<number>(0)

  useEffect(() => {
    if (!active) return

    const timer = window.setTimeout(() => {
      onComplete?.()
    }, EFFECT_DURATION_MS)

    return () => window.clearTimeout(timer)
  }, [active, onComplete])

  useEffect(() => {
    if (!active) return

    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      canvas.width = rect.width
      canvas.height = rect.height
    }

    resize()

    const drawSnow = () => {
      const { width, height } = canvas
      const imageData = ctx.createImageData(width, height)
      const buffer = imageData.data

      for (let i = 0; i < buffer.length; i += 4) {
        const value = Math.random() > 0.82 ? Math.floor(Math.random() * 255) : 0
        buffer[i] = value
        buffer[i + 1] = value
        buffer[i + 2] = value
        buffer[i + 3] = value > 0 ? Math.floor(Math.random() * 180 + 60) : 0
      }

      ctx.putImageData(imageData, 0, 0)
      rafRef.current = requestAnimationFrame(drawSnow)
    }

    drawSnow()

    return () => cancelAnimationFrame(rafRef.current)
  }, [active])

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-[10px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
        >
          {/* Snow noise */}
          <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-70 mix-blend-screen" />

          {/* Flicker flash */}
          <motion.div
            className="absolute inset-0 bg-white mix-blend-overlay"
            animate={{
              opacity: [0, 0.9, 0.1, 0.7, 0, 0.5, 0, 0.3, 0],
            }}
            transition={{ duration: 0.7, ease: 'linear', times: [0, 0.08, 0.15, 0.25, 0.35, 0.5, 0.65, 0.8, 1] }}
          />

          {/* Color burst */}
          <motion.div
            className="absolute inset-0 bg-cyan-400/30 mix-blend-color-dodge"
            animate={{ opacity: [0, 0.6, 0, 0.4, 0] }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
          />

          {/* Scanlines */}
          <div
            className="absolute inset-0 opacity-80"
            style={{
              backgroundImage:
                'repeating-linear-gradient(0deg, rgba(0,0,0,0.35) 0px, rgba(0,0,0,0.35) 1px, transparent 1px, transparent 3px)',
            }}
          />

          {/* Vignette pulse */}
          <motion.div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.85) 100%)',
            }}
            animate={{ opacity: [0.3, 1, 0.5, 0.9, 0.4] }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
          />

          {/* Rolling bar */}
          <motion.div
            className="absolute left-0 right-0 h-8 bg-white/20 blur-sm"
            initial={{ top: '-10%' }}
            animate={{ top: '110%' }}
            transition={{ duration: 0.55, ease: 'linear' }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
