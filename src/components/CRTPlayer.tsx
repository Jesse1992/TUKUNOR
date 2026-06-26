import { forwardRef, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import type { Tape } from '../types/tape'
import ScreenEffects from './ScreenEffects'

interface CRTPlayerProps {
  activeTape: Tape
  showEffects: boolean
  onEffectsComplete: () => void
}

const CRTPlayer = forwardRef<HTMLDivElement, CRTPlayerProps>(function CRTPlayer(
  { activeTape, showEffects, onEffectsComplete },
  slotRef,
) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const play = async () => {
      try {
        await video.load()
        await video.play()
      } catch {
        // Autoplay may be blocked until user interaction; ignore silently.
      }
    }

    void play()
  }, [activeTape.videoSrc])

  return (
    <div className="relative w-full max-w-[min(92vw,420px)]">
      {/* CRT glow behind TV */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 scale-110 blur-3xl"
        style={{
          background: `radial-gradient(ellipse at 50% 45%, ${activeTape.accentColor ?? '#7cfc00'}22 0%, transparent 70%)`,
        }}
      />

      <div className="relative">
        {/* Video screen layer — positioned to match SVG screen cutout */}
        <div
          className="absolute overflow-hidden"
          style={{
            left: '18.1%',
            top: '22.3%',
            width: '63.8%',
            height: '40%',
            borderRadius: '3.5%',
          }}
        >
          <video
            ref={videoRef}
            key={activeTape.videoSrc}
            src={activeTape.videoSrc}
            autoPlay
            loop
            muted
            playsInline
            className="h-full w-full object-cover"
          />

          {/* Always-on subtle CRT overlay */}
          <div
            className="pointer-events-none absolute inset-0 opacity-30 mix-blend-overlay"
            style={{
              backgroundImage:
                'repeating-linear-gradient(0deg, rgba(0,0,0,0.18) 0px, rgba(0,0,0,0.18) 1px, transparent 1px, transparent 3px)',
            }}
          />

          {/* Screen curvature vignette */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.55) 100%)',
            }}
          />

          <ScreenEffects active={showEffects} onComplete={onEffectsComplete} />
        </div>

        {/* VHS slot target for fly animation */}
        <div
          ref={slotRef}
          className="absolute"
          style={{
            left: '26.2%',
            top: '10%',
            width: '47.6%',
            height: '5.4%',
          }}
          aria-hidden="true"
        />

        {/* TV frame image */}
        <img
          src="/images/crt-tv.svg"
          alt="复古 CRT 电视"
          className="relative z-10 w-full drop-shadow-[0_20px_40px_rgba(0,0,0,0.65)]"
          draggable={false}
        />

        {/* Now playing label */}
        <motion.div
          key={activeTape.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute z-20 text-center"
          style={{
            left: '18.1%',
            top: '64.5%',
            width: '63.8%',
          }}
        >
          <p
            className="truncate text-[10px] tracking-[0.2em] text-crt-amber sm:text-xs"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            ▶ {activeTape.title}
          </p>
        </motion.div>
      </div>
    </div>
  )
})

export default CRTPlayer
