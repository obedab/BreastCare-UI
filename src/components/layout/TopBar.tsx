import { Activity, Menu, UserRound } from 'lucide-react'
import { Link } from 'react-router'
import { ThemeToggle } from './ThemeToggle'

interface TopBarProps {
  menuOpen: boolean
  onOpenMenu: () => void
}

export function TopBar({ menuOpen, onOpenMenu }: TopBarProps) {
  return (
    <header className="flex h-19.5 items-center gap-3 border-b border-line/60 bg-surface px-4 shadow-sm sm:px-6 lg:pl-10">
      {/* Only on small screens, where the sidebar is hidden */}
      <button
        type="button"
        onClick={onOpenMenu}
        aria-label="Open menu"
        aria-expanded={menuOpen}
        aria-controls="sidebar"
        className="rounded-lg p-2 hover:bg-canvas lg:hidden"
      >
        <Menu size={24} />
      </button>

      <span className="hidden size-11 place-items-center rounded-full bg-canvas text-nav-active sm:grid dark:text-indigo-300">
        <Activity size={30} strokeWidth={1.6} aria-hidden="true" />
      </span>
      <p className="hidden font-medium md:block">AI-Powered Breast Cancer Diagnosis Support</p>

      {/* ml-auto pushes this group to the right. The model status badge comes later. */}
      <div className="ml-auto flex items-center gap-3">
        <ThemeToggle />
        <Link
          to="/contact"
          aria-label="Contact the team"
          title="Contact the team"
          className="grid size-12 place-items-center rounded-full bg-[#c0cdfd] text-nav-active hover:bg-[#adbdfb] dark:bg-indigo-950 dark:text-indigo-300 dark:hover:bg-indigo-900"
        >
          <UserRound size={28} className="fill-current" aria-hidden="true" />
        </Link>
      </div>
    </header>
  )
}
