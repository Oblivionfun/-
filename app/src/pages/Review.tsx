import { useEffect, useState } from 'react'
import { ChevronDown, Cctv, ListFilter } from 'lucide-react'
import { CountTab, ToolbarButton } from '../components/Toolbar'
import { Timeline } from '../components/Timeline'
import { absoluteTime, relativeTime } from '../lib/utils'
import type { ReviewSegment, Severity } from '../types'

function Card({ segment }: { segment: ReviewSegment }) {
  return (
    <article className="group relative aspect-video overflow-hidden rounded-card bg-panel">
      <img
        src={segment.thumbPath}
        alt=""
        loading="lazy"
        className="size-full object-cover"
      />

      <span className="absolute left-2 top-2 flex items-center gap-1.5 rounded bg-black/55 px-2 py-1 text-xs text-ink backdrop-blur-sm">
        <Cctv size={13} />
        {segment.camera}
      </span>

      <span className="absolute right-2 top-2 rounded bg-black/55 px-2 py-1 text-xs text-ink backdrop-blur-sm">
        {segment.objects.join('、')}
      </span>

      <span className="absolute bottom-3 left-2.5 text-sm text-ink drop-shadow">
        {relativeTime(segment.startTime)}
      </span>
      <span className="absolute bottom-3 right-2.5 text-sm text-ink drop-shadow">
        {absoluteTime(segment.startTime)}
      </span>

      <span
        className={
          segment.severity === 'alert'
            ? 'absolute inset-x-0 bottom-0 h-[3px] bg-alert'
            : 'absolute inset-x-0 bottom-0 h-[3px] bg-brand'
        }
      />
    </article>
  )
}

export function Review() {
  const [severity, setSeverity] = useState<Severity>('alert')
  const [showReviewed, setShowReviewed] = useState(false)
  const [counts, setCounts] = useState({ alert: 0, detection: 0 })
  const [rows, setRows] = useState<ReviewSegment[]>([])

  useEffect(() => {
    fetch('/api/review/counts')
      .then((r) => r.json())
      .then(setCounts)
  }, [])

  useEffect(() => {
    const q = new URLSearchParams({
      severity,
      reviewed: showReviewed ? '1' : '0',
    })
    fetch(`/api/review?${q}`)
      .then((r) => r.json())
      .then(setRows)
  }, [severity, showReviewed])

  return (
    <div className="flex h-full flex-col">
      <header className="flex h-14 shrink-0 items-center gap-2 px-3">
        <CountTab
          label="警报"
          count={counts.alert}
          active={severity === 'alert'}
          onClick={() => setSeverity('alert')}
        />
        <CountTab
          label="检测"
          count={counts.detection}
          active={severity === 'detection'}
          onClick={() => setSeverity('detection')}
        />
        <CountTab label="显示已审查" />

        <span className="flex-1" />

        <ToolbarButton>
          <Cctv size={15} />
          所有摄像头
        </ToolbarButton>
        <ToolbarButton
          active={showReviewed}
          onClick={() => setShowReviewed((v) => !v)}
        >
          <span
            className={
              showReviewed
                ? 'flex h-4 w-7 items-center rounded-full bg-brand px-0.5'
                : 'flex h-4 w-7 items-center rounded-full bg-panel-hi px-0.5'
            }
          >
            <span
              className={
                showReviewed
                  ? 'size-3 translate-x-3 rounded-full bg-white transition-transform'
                  : 'size-3 rounded-full bg-ink-muted transition-transform'
              }
            />
          </span>
          显示已核查的项目
        </ToolbarButton>
        <ToolbarButton>
          过去24小时
          <ChevronDown size={15} />
        </ToolbarButton>
        <ToolbarButton>
          <ListFilter size={15} />
          过滤器
        </ToolbarButton>
      </header>

      <div className="flex min-h-0 flex-1">
        <div className="no-scrollbar min-w-0 flex-1 overflow-y-auto px-3 pb-3">
          {rows.length === 0 ? (
            <p className="pt-24 text-center text-base text-ink-muted">
              该时间范围内没有记录
            </p>
          ) : (
            <div className="grid grid-cols-4 gap-2">
              {rows.slice(0, 60).map((s) => (
                <Card key={s.id} segment={s} />
              ))}
            </div>
          )}
        </div>
        <Timeline segments={rows.slice(0, 200)} />
      </div>
    </div>
  )
}
