import { Activity, UserRound } from 'lucide-react'
import { Link } from 'react-router'
import { RibbonLogo } from '../common/RibbonLogo'
import { ModelStatusBadge } from './ModelStatusBadge'
import { ThemeToggle } from './ThemeToggle'

export function TopBar() {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-line/60 bg-surface px-4 shadow-sm sm:px-6 lg:static lg:h-19.5 lg:pl-10">
      {/* Small screens have no sidebar, so the logo is shown here */}
      <Link to="/" className="flex items-center gap-2 lg:hidden">
        <RibbonLogo className="h-9 w-7" />
        <span className="text-lg font-semibold tracking-tight">BreastCare AI</span>
      </Link>

      <span className="hidden size-11 place-items-center rounded-full bg-canvas text-nav-active lg:grid dark:text-indigo-300">
        <Activity size={30} strokeWidth={1.6} aria-hidden="true" />
      </span>
      <p className="hidden font-medium lg:block">AI-Powered Breast Cancer Diagnosis Support</p>

      {/* ml-auto pushes this group to the right */}
      <div className="ml-auto flex items-center gap-2 sm:gap-3">
        <ModelStatusBadge />
        <ThemeToggle />
        <Link
          to="/contact"
          aria-label="Contact the team"
          title="Contact the team"
          className="grid size-10 place-items-center rounded-full bg-[#c0cdfd] text-nav-active hover:bg-[#adbdfb] lg:size-12 dark:bg-indigo-950 dark:text-indigo-300 dark:hover:bg-indigo-900"
        >
          <UserRound className="size-6 fill-current lg:size-7" aria-hidden="true" />
        </Link>
      </div>
    </header>
  )
}
