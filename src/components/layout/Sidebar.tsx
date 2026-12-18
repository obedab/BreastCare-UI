import { Heart } from 'lucide-react'
import { NavLink } from 'react-router'
import { RibbonLogo } from '../common/RibbonLogo'
import { NAV_LINKS } from './navLinks'

/** Menu on the left, for wide screens only. Small screens use the bottom bar. */
export function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 hidden w-59.5 flex-col overflow-y-auto bg-navy px-3.5 text-white lg:flex">
      {/* Logo */}
      <div className="flex items-center gap-3 pt-6.75">
        <RibbonLogo className="h-14.5 w-11.5 shrink-0" />
        <div>
          <p className="text-[21px] font-semibold tracking-tight">BreastCare AI</p>
          <p className="text-[13px] whitespace-nowrap text-indigo-100">Smart Diagnosis Support</p>
        </div>
      </div>

      {/* Menu: NavLink knows whether its page is the one being shown */}
      <nav aria-label="Main" className="mt-14 space-y-1">
        {NAV_LINKS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end
            className={({ isActive }) =>
              `flex h-13.25 items-center gap-5 rounded-lg px-3.5 text-[17px] transition-colors ${
                isActive ? 'bg-nav-active font-medium' : 'text-indigo-100 hover:bg-white/10'
              }`
            }
          >
            <Icon size={25} strokeWidth={1.8} aria-hidden="true" />
            {label}
          </NavLink>
        ))}
      </nav>

      {/* Card at the bottom */}
      <div className="relative mt-auto mb-8 shrink-0 overflow-hidden rounded-xl bg-[#1a2041] px-4 pt-7 pb-19.5 text-center leading-5">
        <Heart className="mx-auto mb-2 fill-ribbon text-ribbon" size={26} aria-hidden="true" />
        Better Health
        <br />A Healthier Future
        <svg
          viewBox="0 0 211 54"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-13.5 w-full"
        >
          <path d="M0 42C35 8 88-12 140 12s50 8 71 2v40H0Z" fill="#5b3fe0" opacity=".45" />
          <path d="M0 28c60-14 92 4 130 8s58-8 81-32v50H0Z" fill="#5b45e8" opacity=".55" />
        </svg>
      </div>
    </aside>
  )
}
