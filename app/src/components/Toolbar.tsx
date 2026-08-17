import type { ReactNode } from 'react'
import { cn } from '../lib/utils'

export function ToolbarButton({
  children,
  active,
  onClick,
  className,
}: {
  children: ReactNode
  active?: boolean
  onClick?: () => void
  className?: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'flex h-9 items-center gap-2 rounded-md px-3 text-sm transition-colors',
        active
          ? 'bg-panel-hi text-ink'
          : 'bg-panel text-ink-muted hover:bg-panel-hi hover:text-ink',
        className
      )}
    >
      {children}
    </button>
  )
}

/** 截图中 tab 激活时文字前带一个蓝点 */
export function CountTab({
  label,
  count,
  active,
  onClick,
}: {
  label: string
  count?: number
  active?: boolean
  onClick?: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'flex h-9 items-center gap-2 rounded-md px-3 text-sm transition-colors',
        active ? 'bg-panel-hi text-ink' : 'text-ink-muted hover:text-ink'
      )}
    >
      <span
        className={cn(
          'size-2 rounded-full',
          active ? 'bg-brand' : 'bg-transparent'
        )}
      />
      {label}
      {count !== undefined && (
        <span className="text-ink-muted">· {count}</span>
      )}
    </button>
  )
}
