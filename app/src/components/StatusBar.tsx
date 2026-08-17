import { useEffect, useState } from 'react'
import { Check } from 'lucide-react'
import type { SystemStats } from '../types'

/** 截图中 CPU 数值在 5 张里各不相同，说明是轮询刷新，这里按 3 秒复现 */
export function StatusBar() {
  const [stats, setStats] = useState<SystemStats>({
    cpu: 18,
    gpu: 0,
    healthy: true,
  })

  useEffect(() => {
    let alive = true
    const load = () =>
      fetch('/api/stats')
        .then((r) => r.json())
        .then((d) => alive && setStats(d))
        .catch(() => {})
    load()
    const t = setInterval(load, 3000)
    return () => {
      alive = false
      clearInterval(t)
    }
  }, [])

  return (
    <footer className="flex h-8 shrink-0 items-center justify-between bg-app px-4 text-xs text-ink-muted">
      <div className="flex items-center gap-4">
        <span className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-alert" />
          CPU {stats.cpu}%
        </span>
        <span className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-brand" />
          Intel GPU {stats.gpu}%
        </span>
      </div>
      <span className="flex items-center gap-2">
        <Check size={14} className="text-ok" />
        系统运行正常
      </span>
    </footer>
  )
}
