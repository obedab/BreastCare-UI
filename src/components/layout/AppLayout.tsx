import { Outlet } from 'react-router'
import { BottomNav } from './BottomNav'
import { Sidebar } from './Sidebar'
import { TopBar } from './TopBar'

/** The frame around every page. The current page appears in <Outlet />. */
export function AppLayout() {
  return (
    <div className="min-h-dvh lg:pl-59.5">
      <Sidebar />
      <TopBar />
      {/* Bottom padding keeps the page above the bottom bar on small screens */}
      <main className="pb-24 lg:pb-0">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  )
}
