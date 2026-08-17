import { TriangleAlert } from 'lucide-react'

/** 复刻截图 03：匿名身份访问受限页面时的无权限态 */
export function Forbidden() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-2">
      <TriangleAlert size={22} className="text-ink" />
      <h1 className="text-lg font-semibold text-ink">没有权限</h1>
      <p className="text-xs text-ink-muted">您没有权限查看此页面。</p>
    </div>
  )
}
