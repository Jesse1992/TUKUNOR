export interface Tape {
  id: string
  title: string
  /** Path under public/, e.g. /images/tapes/neon-nights.jpg */
  coverImage: string
  /** Path under public/, e.g. /videos/neon-nights.mp4 */
  videoSrc: string
  /** Optional accent color for UI highlights */
  accentColor?: string
}

export interface FlyAnimation {
  tape: Tape
  from: DOMRect
  to: DOMRect
}
