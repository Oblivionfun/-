import { useEffect, useState } from 'react'
import {
  ArrowRight,
  Calendar,
  Cctv,
  ChevronDown,
  ListFilter,
  Search,
  Settings2,
  SlidersHorizontal,
  Tag,
} from 'lucide-react'
import { ToolbarButton } from '../components/Toolbar'
import { relativeTime } from '../lib/utils'
import type { TrackedObject } from '../types'

type Group = { label: string; total: number }

export function Explore() {
  const [groups, setGroups] = useState<Group[]>([])
  const [objects, setObjects] = useState<TrackedObject[]>([])

  useEffect(() => {
    fetch('/api/config')
      .then((r) => r.json())
      .then((d) => setGroups(d.labels))
    fetch('/api/events')
      .then((r) => r.json())
      .then(setObjects)
  }, [])

  return (
    <div className="flex h-full flex-col">
      <header className="flex h-14 shrink-0 items-center gap-2 px-3">
        <div className="flex h-9 w-[38rem] items-center gap-2.5 rounded-md bg-panel px-3">
          <Search size={15} className="text-ink-muted" />
          <input
            placeholder="搜索..."
            className="min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-ink-muted"
          />
          <ListFilter size={15} className="text-ink-muted" />
          <span className="h-4 w-px bg-panel-hi" />
          <ChevronDown size={15} className="text-ink-muted" />
        </div>

        <span className="flex-1" />

        <ToolbarButton>
          <Cctv size={15} />
          所有摄像头
        </ToolbarButton>
        <ToolbarButton>
          <Tag size={15} />
          所有标签
        </ToolbarButton>
        <ToolbarButton>
          <Calendar size={15} />
          所有日期
        </ToolbarButton>
        <ToolbarButton>
          <SlidersHorizontal size={15} />
          更多筛选项
        </ToolbarButton>
        <ToolbarButton>
          <Settings2 size={15} />
          设置
        </ToolbarButton>
      </header>

      <div className="no-scrollbar min-h-0 flex-1 space-y-2 overflow-y-auto px-2 pb-2">
        {groups.map((g) => (
          <section key={g.label} className="rounded-card bg-panel/60 p-2">
            <h2 className="mb-2 flex items-baseline gap-2 text-lg text-ink">
              {g.label}
              <span className="text-sm text-ink-muted">
                {g.total.toLocaleString('zh-CN')} 个追踪目标
              </span>
            </h2>

            <div className="flex items-center gap-2">
              <div className="no-scrollbar flex min-w-0 flex-1 gap-2 overflow-x-auto">
                {objects
                  .filter((o) => o.label === g.label)
                  .map((o) => (
                    <div
                      key={o.id}
                      className="relative h-52 w-40 shrink-0 overflow-hidden rounded bg-panel"
                    >
                      <img
                        src={o.thumbPath}
                        alt=""
                        loading="lazy"
                        className="size-full object-cover"
                      />
                      <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-black/55 px-1.5 py-0.5 text-xs text-ink backdrop-blur-sm">
                        {relativeTime(o.startTime)}
                      </span>
                    </div>
                  ))}
              </div>
              <button
                type="button"
                aria-label="查看更多"
                className="flex size-8 shrink-0 items-center justify-center rounded-full border border-panel-hi text-ink-muted transition-colors hover:text-ink"
              >
                <ArrowRight size={16} />
              </button>
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
