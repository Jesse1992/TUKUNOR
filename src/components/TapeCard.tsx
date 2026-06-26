import { forwardRef } from 'react'
import { motion } from 'framer-motion'
import type { Tape } from '../types/tape'

interface TapeCardProps {
  tape: Tape
  isActive: boolean
  isHidden: boolean
  disabled: boolean
  onSelect: (tape: Tape) => void
}

const TapeCard = forwardRef<HTMLButtonElement, TapeCardProps>(function TapeCard(
  { tape, isActive, isHidden, disabled, onSelect },
  ref,
) {
  return (
    <motion.button
      ref={ref}
      type="button"
      aria-label={`播放 ${tape.title}`}
      aria-pressed={isActive}
      disabled={disabled}
      onClick={() => onSelect(tape)}
      className="group relative shrink-0 cursor-pointer disabled:cursor-not-allowed"
      initial={false}
      animate={{
        opacity: isHidden ? 0 : 1,
        scale: isHidden ? 0.85 : 1,
        y: isActive ? -6 : 0,
      }}
      whileHover={disabled ? undefined : { y: -10, scale: 1.04 }}
      whileTap={disabled ? undefined : { scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 420, damping: 28 }}
      style={{ visibility: isHidden ? 'hidden' : 'visible' }}
    >
      <div
        className={`relative overflow-hidden rounded-md border-2 shadow-lg transition-shadow duration-300 ${
          isActive
            ? 'border-crt-amber shadow-[0_0_24px_rgba(255,176,0,0.45)]'
            : 'border-[#3d2b1f] shadow-black/40 group-hover:border-[#5a4030] group-hover:shadow-[0_8px_24px_rgba(0,0,0,0.5)]'
        }`}
        style={{
          width: 'clamp(100px, 22vw, 160px)',
          aspectRatio: '200 / 130',
        }}
      >
        <img
          src={tape.coverImage}
          alt={tape.title}
          className="h-full w-full object-cover"
          draggable={false}
        />

        {isActive && (
          <motion.div
            layoutId={`tape-glow-${tape.id}`}
            className="pointer-events-none absolute inset-0 rounded-md"
            style={{
              boxShadow: `inset 0 0 20px ${tape.accentColor ?? '#ffb000'}55`,
            }}
          />
        )}
      </div>

      <p
        className={`mt-2 text-center font-body text-sm tracking-wider sm:text-base ${
          isActive ? 'text-crt-amber' : 'text-[#a89880]'
        }`}
        style={{ fontFamily: 'var(--font-body)' }}
      >
        {tape.title}
      </p>

      {isActive && (
        <motion.span
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute -right-1 -top-1 rounded-full bg-crt-glow px-1.5 py-0.5 text-[10px] font-bold text-black shadow"
          style={{ fontFamily: 'var(--font-display)', fontSize: '7px' }}
        >
          ON
        </motion.span>
      )}
    </motion.button>
  )
})

export default TapeCard
