import { clockLabel } from '../lib/utils'
import type { ReviewSegment } from '../types'

const WINDOW = 24 * 3600

/**
 * 截图 05 右侧的垂直时间轴：自上而下由新到旧，
 * 红色区段代表该时段有活动，左侧带时刻文本。
 */
export function Timeline({ segments }: { segments: ReviewSegment[] }) {
  const now = Math.floor(Date.now() / 1000)
  const toPct = (t: number) => ((now - t) / WINDOW) * 100

  const ticks = [0, 8, 16, 23].map((h) => now - h * 3600)

  return (
    <aside className="relative w-28 shrink-0 bg-app">
      <div className="absolute inset-y-3 right-4 w-2.5 rounded-full bg-panel">
        {segments.map((s) => {
          const top = toPct(s.endTime)
          const height = Math.max(0.35, toPct(s.startTime) - top)
          if (top > 100) return null
          return (
            <span
              key={s.id}
              className="absolute inset-x-0 rounded-full bg-alert"
              style={{ top: `${top}%`, height: `${height}%` }}
            />
          )
        })}
      </div>

      {ticks.map((t) => (
        <span
          key={t}
          className="absolute right-9 -translate-y-1/2 whitespace-nowrap text-xs text-ink-muted"
          style={{ top: `calc(${Math.min(97, Math.max(3, toPct(t)))}% )` }}
        >
          {clockLabel(t)}
        </span>
      ))}
    </aside>
  )
}
