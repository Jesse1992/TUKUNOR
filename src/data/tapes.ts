import type { Tape } from '../types/tape'

/**
 * 卡带数据配置
 *
 * 替换素材步骤：
 * 1. 将封面图放入 public/images/tapes/
 * 2. 将视频放入 public/videos/
 * 3. 更新下方数组中的 coverImage 和 videoSrc 路径
 *
 * 第一张卡带会在页面加载时默认播放。
 */
export const tapes: Tape[] = [
  {
    id: 'neon-nights',
    title: 'NEON NIGHTS',
    coverImage: '/images/tapes/neon-nights.svg',
    videoSrc: '/videos/neon-nights.mp4',
    accentColor: '#ff2d95',
  },
  {
    id: 'sunset-drive',
    title: 'SUNSET DRIVE',
    coverImage: '/images/tapes/sunset-drive.svg',
    videoSrc: '/videos/sunset-drive.mp4',
    accentColor: '#ff6b35',
  },
  {
    id: 'arcade-fever',
    title: 'ARCADE FEVER',
    coverImage: '/images/tapes/arcade-fever.svg',
    videoSrc: '/videos/arcade-fever.mp4',
    accentColor: '#00f5ff',
  },
  {
    id: 'midnight-static',
    title: 'MIDNIGHT STATIC',
    coverImage: '/images/tapes/midnight-static.svg',
    videoSrc: '/videos/midnight-static.mp4',
    accentColor: '#b388ff',
  },
]

export const defaultTape = tapes[0]
