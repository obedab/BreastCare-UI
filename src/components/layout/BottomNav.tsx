import { NavLink } from 'react-router'
import { NAV_LINKS } from './navLinks'

/** Menu at the bottom of the screen, for phones and tablets. */
export function BottomNav() {
  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden"
    >
      <ul className="mx-auto grid max-w-xl grid-cols-6">
        {NAV_LINKS.map(({ to, label, icon: Icon }) => (
          <li key={to}>
            <NavLink
              to={to}
              end
              className={({ isActive }) =>
                `flex h-16 flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors ${
                  isActive ? 'text-nav-active dark:text-indigo-300' : 'text-muted hover:text-ink'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {/* The active page gets a soft pill behind its icon */}
                  <span
                    className={`grid h-7 w-12 place-items-center rounded-full transition-colors ${
                      isActive ? 'bg-nav-active/10 dark:bg-indigo-300/15' : ''
                    }`}
                  >
                    <Icon size={21} strokeWidth={isActive ? 2.2 : 1.8} aria-hidden="true" />
                  </span>
                  {label}
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
