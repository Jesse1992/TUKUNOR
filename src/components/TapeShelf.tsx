import { useCallback } from 'react'
import type { Tape } from '../types/tape'
import TapeCard from './TapeCard'

interface TapeShelfProps {
  tapes: Tape[]
  activeTapeId: string
  hiddenTapeId: string | null
  disabled: boolean
  onTapeSelect: (tape: Tape) => void
  registerTapeRef: (id: string, el: HTMLButtonElement | null) => void
}

export default function TapeShelf({
  tapes,
  activeTapeId,
  hiddenTapeId,
  disabled,
  onTapeSelect,
  registerTapeRef,
}: TapeShelfProps) {
  const setRef = useCallback(
    (id: string) => (el: HTMLButtonElement | null) => {
      registerTapeRef(id, el)
    },
    [registerTapeRef],
  )

  return (
    <section className="w-full max-w-4xl px-4" aria-label="VHS 卡带架">
      <h2
        className="mb-4 text-center text-xs tracking-[0.3em] text-[#8a7355] sm:text-sm"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        INSERT TAPE
      </h2>

      <div className="relative">
        {/* Wood shelf surface */}
        <div className="absolute inset-x-4 bottom-6 h-3 rounded-full bg-linear-to-b from-[#5a4030] to-[#2f2218] shadow-[0_4px_12px_rgba(0,0,0,0.6)]" />

        <div className="flex items-end justify-start gap-3 overflow-x-auto pb-8 pt-2 sm:justify-center sm:gap-5 md:gap-6 [scrollbar-width:thin] [scrollbar-color:#5a4030_transparent]">
          {tapes.map((tape) => (
            <TapeCard
              key={tape.id}
              ref={setRef(tape.id)}
              tape={tape}
              isActive={tape.id === activeTapeId}
              isHidden={tape.id === hiddenTapeId}
              disabled={disabled}
              onSelect={onTapeSelect}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
