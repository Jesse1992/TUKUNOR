import { motion } from 'framer-motion'
import type { FlyAnimation } from '../types/tape'

interface FlyingTapeProps {
  animation: FlyAnimation
  onComplete: () => void
}

export default function FlyingTape({ animation, onComplete }: FlyingTapeProps) {
  const { tape, from, to } = animation

  const targetTop = to.top + to.height * 0.15
  const targetLeft = to.left + to.width / 2 - from.width * 0.35

  return (
    <motion.div
      className="pointer-events-none fixed z-50"
      initial={{
        top: from.top,
        left: from.left,
        width: from.width,
        height: from.height,
        rotate: 0,
        scale: 1,
        opacity: 1,
      }}
      animate={{
        top: targetTop,
        left: targetLeft,
        width: from.width * 0.7,
        height: from.height * 0.7,
        rotate: [-2, 6, -4, 0],
        scale: [1, 1.05, 0.75],
        opacity: [1, 1, 0.85],
      }}
      transition={{
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
        rotate: { duration: 0.7, ease: 'easeInOut' },
        scale: { duration: 0.7, times: [0, 0.4, 1] },
      }}
      onAnimationComplete={onComplete}
    >
      <div className="h-full w-full overflow-hidden rounded-md border-2 border-[#555] shadow-[0_12px_40px_rgba(0,0,0,0.7)]">
        <img
          src={tape.coverImage}
          alt=""
          className="h-full w-full object-cover"
          draggable={false}
        />
      </div>

      {/* Motion trail */}
      <motion.div
        className="absolute inset-0 rounded-md"
        initial={{ opacity: 0.6 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.7 }}
        style={{
          boxShadow: `0 0 30px ${tape.accentColor ?? '#ffb000'}88`,
        }}
      />
    </motion.div>
  )
}
