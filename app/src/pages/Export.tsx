import { useEffect, useState } from 'react'
import type { ExportItem } from '../types'

export function Export() {
  const [items, setItems] = useState<ExportItem[]>([])

  useEffect(() => {
    fetch('/api/exports')
      .then((r) => r.json())
      .then(setItems)
  }, [])

  return (
    <div className="flex h-full flex-col">
      <header className="flex h-14 shrink-0 items-center justify-center px-3">
        <input
          placeholder="搜索"
          className="h-9 w-[38rem] rounded-md bg-panel px-4 text-center text-sm text-ink outline-none placeholder:text-ink-muted"
        />
      </header>

      <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto px-3 pb-3">
        <div className="grid grid-cols-4 gap-2">
          {items.map((item) => (
            <article
              key={item.id}
              className="relative aspect-video overflow-hidden rounded-card bg-panel"
            >
              {/* 截图 04 观测到：缩略图缺失时仅显示灰底，标题照常渲染 */}
              {item.thumbPath && (
                <img
                  src={item.thumbPath}
                  alt=""
                  loading="lazy"
                  className="size-full object-cover"
                />
              )}
              <span className="absolute bottom-2.5 left-3 truncate pr-3 text-sm text-ink drop-shadow">
                {item.name}
              </span>
              <span className="absolute inset-x-0 bottom-0 h-[3px] bg-alert" />
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
