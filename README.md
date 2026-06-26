# 复古 CRT 电视播放器

React + Vite + TypeScript 打造的复古便携 CRT 电视 VHS 播放器。点击卡带，卡带飞入电视，屏幕雪花闪烁后播放对应视频。

## 技术栈

- **React 19** + **Vite 8** + **TypeScript**
- **Tailwind CSS 4** — 布局与样式
- **Framer Motion** — 卡带飞入与屏幕切换动画

## 快速启动

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 本地预览构建结果
npm run preview
```

开发服务器默认地址：`http://localhost:5173`

## 项目结构

```
public/
  images/
    crt-tv.svg          # 电视机外壳
    tapes/              # 卡带封面图
  videos/               # 视频文件
src/
  components/
    CRTPlayer.tsx       # 电视机 + 视频播放
    TapeShelf.tsx       # 卡带架
    TapeCard.tsx        # 单张卡带
    ScreenEffects.tsx   # 雪花 / 闪烁 / 扫描线
    FlyingTape.tsx      # 卡带飞入动画
  data/
    tapes.ts            # 卡带数据配置（主要修改此文件）
  types/
    tape.ts             # 类型定义
```

## 如何替换素材

只需修改以下三个位置，无需改组件代码：

### 1. 封面图 → `public/images/tapes/`

将卡带封面放入此目录（支持 `.jpg`、`.png`、`.webp`、`.svg`）。

### 2. 视频 → `public/videos/`

将 MP4 视频放入此目录。建议分辨率 640×480 或 1280×720，文件不宜过大。

### 3. 数据配置 → `src/data/tapes.ts`

```typescript
export const tapes: Tape[] = [
  {
    id: 'my-tape',                        // 唯一 ID
    title: 'MY VIDEO',                    // 显示标题
    coverImage: '/images/tapes/my-cover.jpg',  // 封面路径
    videoSrc: '/videos/my-video.mp4',          // 视频路径
    accentColor: '#ff2d95',               // 可选：主题高亮色
  },
  // 添加更多卡带...
]
```

**注意：** 数组中**第一张卡带**会在页面加载时默认播放。

## 部署到 Vercel

### 方式一：Git 导入（推荐）

1. 将项目推送到 GitHub / GitLab / Bitbucket
2. 登录 [vercel.com](https://vercel.com)，点击 **Add New Project**
3. 导入仓库，Vercel 会自动识别 Vite 项目
4. 构建设置保持默认即可：
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. 点击 **Deploy**

### 方式二：Vercel CLI

```bash
npm i -g vercel
vercel
```

按提示完成部署。项目已包含 `vercel.json` SPA 路由配置。

## 功能说明

| 功能 | 说明 |
|------|------|
| 默认播放 | 加载时自动播放第一张卡带视频 |
| 切换卡带 | 点击其他卡带触发飞入动画 + 屏幕特效 |
| 视频属性 | `autoplay` · `loop` · `muted` · `playsInline` |
| 响应式 | 适配桌面与手机，卡带架支持横向滚动 |

## License

MIT
