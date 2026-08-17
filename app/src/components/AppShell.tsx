import { Outlet } from 'react-router-dom'
import { IconRail } from './IconRail'
import { StatusBar } from './StatusBar'

export function AppShell() {
  return (
    <div className="flex h-full flex-col bg-app">
      <div className="flex min-h-0 flex-1">
        <IconRail />
        <main className="min-w-0 flex-1 overflow-hidden">
          <Outlet />
        </main>
      </div>
      <StatusBar />
    </div>
  )
}
