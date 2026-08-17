import { NavLink } from 'react-router-dom'
import {
  CircleDot,
  Layers,
  Search,
  Settings,
  UserRound,
  Video,
} from 'lucide-react'
import { cn } from '../lib/utils'

const primary = [
  { to: '/', icon: Video, label: '实时监控' },
  { to: '/review', icon: Layers, label: '告警回顾' },
  { to: '/explore', icon: Search, label: '目标检索' },
  { to: '/export', icon: CircleDot, label: '导出' },
]

const secondary = [
  { to: '/settings', icon: Settings, label: '设置' },
  { to: '/system', icon: UserRound, label: '账户' },
]

function RailLink({
  to,
  icon: Icon,
  label,
}: {
  to: string
  icon: typeof Video
  label: string
}) {
  return (
    <NavLink to={to} end={to === '/'} title={label} aria-label={label}>
      {({ isActive }) => (
        <span
          className={cn(
            'flex size-9 items-center justify-center rounded-lg transition-colors',
            isActive
              ? 'bg-brand text-white'
              : 'text-ink-muted hover:bg-panel-hi hover:text-ink'
          )}
        >
          <Icon size={19} strokeWidth={2} />
        </span>
      )}
    </NavLink>
  )
}

export function IconRail() {
  return (
    <nav className="flex w-14 shrink-0 flex-col items-center gap-2 bg-rail py-4">
      <span className="mb-3 flex size-8 items-center justify-center text-ink">
        <svg viewBox="0 0 24 24" className="size-6" fill="currentColor">
          <path d="M3 4c4.5 1 7 3.5 8.5 6.5C13 8 15.5 6 19 5.5c-1 3-2.5 5-5 6.5 2.5.5 4.5 2 5.5 4.5-3-1-5.5-1-8 .5-.5 1.5-.5 2.5 0 4H9c.5-1.5.5-2.5 0-4C6 15 4.5 11 3 4Z" />
        </svg>
      </span>
      {primary.map((item) => (
        <RailLink key={item.to} {...item} />
      ))}
      <span className="flex-1" />
      {secondary.map((item) => (
        <RailLink key={item.to} {...item} />
      ))}
    </nav>
  )
}
