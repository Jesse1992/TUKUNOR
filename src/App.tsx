import { useCallback, useMemo, useRef, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import CRTPlayer from './components/CRTPlayer'
import FlyingTape from './components/FlyingTape'
import TapeShelf from './components/TapeShelf'
import { defaultTape, tapes } from './data/tapes'
import type { FlyAnimation, Tape } from './types/tape'

export default function App() {
  const [activeTapeId, setActiveTapeId] = useState(defaultTape.id)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [showEffects, setShowEffects] = useState(false)
  const [flyingTape, setFlyingTape] = useState<FlyAnimation | null>(null)
  const [hiddenTapeId, setHiddenTapeId] = useState<string | null>(null)
  const [pendingTapeId, setPendingTapeId] = useState<string | null>(null)

  const slotRef = useRef<HTMLDivElement>(null)
  const tapeRefs = useRef<Map<string, HTMLButtonElement>>(new Map())

  const activeTape = useMemo(
    () => tapes.find((t) => t.id === activeTapeId) ?? defaultTape,
    [activeTapeId],
  )

  const registerTapeRef = useCallback((id: string, el: HTMLButtonElement | null) => {
    if (el) {
      tapeRefs.current.set(id, el)
    } else {
      tapeRefs.current.delete(id)
    }
  }, [])

  const handleTapeSelect = useCallback(
    (tape: Tape) => {
      if (tape.id === activeTapeId || isTransitioning) return

      const tapeEl = tapeRefs.current.get(tape.id)
      const slotEl = slotRef.current
      if (!tapeEl || !slotEl) return

      const from = tapeEl.getBoundingClientRect()
      const to = slotEl.getBoundingClientRect()

      setPendingTapeId(tape.id)
      setHiddenTapeId(tape.id)
      setIsTransitioning(true)
      setFlyingTape({ tape, from, to })
    },
    [activeTapeId, isTransitioning],
  )

  const handleFlyComplete = useCallback(() => {
    setFlyingTape(null)
    setShowEffects(true)
  }, [])

  const handleEffectsComplete = useCallback(() => {
    if (pendingTapeId) {
      setActiveTapeId(pendingTapeId)
    }
    setPendingTapeId(null)
    setHiddenTapeId(null)
    setShowEffects(false)
    setIsTransitioning(false)
  }, [pendingTapeId])

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 px-2 py-8 sm:gap-10 sm:py-12">
      <header className="text-center">
        <h1
          className="text-sm tracking-[0.25em] text-[#c4b5a0] sm:text-base"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          CRT VHS PLAYER
        </h1>
        <p
          className="mt-2 text-lg text-[#8a7355] sm:text-xl"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          选择卡带 · 插入电视 · 开始播放
        </p>
      </header>

      <CRTPlayer
        ref={slotRef}
        activeTape={activeTape}
        showEffects={showEffects}
        onEffectsComplete={handleEffectsComplete}
      />

      <TapeShelf
        tapes={tapes}
        activeTapeId={activeTapeId}
        hiddenTapeId={hiddenTapeId}
        disabled={isTransitioning}
        onTapeSelect={handleTapeSelect}
        registerTapeRef={registerTapeRef}
      />

      <AnimatePresence>
        {flyingTape && <FlyingTape animation={flyingTape} onComplete={handleFlyComplete} />}
      </AnimatePresence>

      <footer
        className="mt-auto pb-4 text-center text-sm text-[#5a4a3a]"
        style={{ fontFamily: 'var(--font-body)' }}
      >
        替换 public/images · public/videos · src/data/tapes.ts 即可自定义内容
      </footer>
    </div>
  )
}
