import { useEffect, useState } from 'react'
import { Maximize } from 'lucide-react'
import { relativeTime } from '../lib/utils'
import type { Camera, ReviewSegment } from '../types'

export function Live() {
  const [recent, setRecent] = useState<ReviewSegment[]>([])
  const [cameras, setCameras] = useState<Camera[]>([])

  useEffect(() => {
    fetch('/api/config')
      .then((r) => r.json())
      .then((d) => setCameras(d.cameras))
    fetch('/api/review?severity=alert')
      .then((r) => r.json())
      .then((d) => setRecent(d.slice(0, 14)))
  }, [])

  return (
    <div className="relative flex h-full flex-col">
      {/* 顶部近期事件条：超出即横向滚动，无可见滚动条 */}
      <div className="no-scrollbar flex shrink-0 gap-2 overflow-x-auto p-2">
        {recent.map((s) => (
          <div
            key={s.id}
            className="relative aspect-video h-24 shrink-0 overflow-hidden rounded bg-panel"
          >
            <img src={s.thumbPath} alt="" className="size-full object-cover" />
            <span className="absolute bottom-1 left-1.5 text-xs text-ink drop-shadow">
              {relativeTime(s.startTime)}
            </span>
          </div>
        ))}
      </div>

      {/* 摄像头网格：按各路原始宽高比排布，不强制等宽 */}
      <div className="flex flex-wrap content-start gap-2 p-2">
        {cameras.map((cam, i) => (
          <div
            key={cam.id}
            className="relative w-[28rem] overflow-hidden rounded-card bg-panel shadow-lg"
            style={{ aspectRatio: cam.aspectRatio }}
          >
            <img
              src={`https://picsum.photos/seed/live-${cam.id}/480/270`}
              alt={cam.name}
              className={
                cam.monochrome
                  ? 'size-full object-cover grayscale'
                  : 'size-full object-cover'
              }
            />
            <span className="absolute bottom-2 left-2.5 text-sm text-ink/80 drop-shadow">
              {cam.name}
            </span>
            {i === 0 && (
              <span className="absolute left-3 top-3 flex items-center gap-1.5 text-xs text-ink/70">
                <span className="size-2 animate-pulse rounded-full bg-alert" />
                LIVE
              </span>
            )}
          </div>
        ))}
      </div>

      <button
        type="button"
        aria-label="全屏"
        className="absolute bottom-3 right-3 text-ink-muted transition-colors hover:text-ink"
      >
        <Maximize size={16} />
      </button>
    </div>
  )
}
