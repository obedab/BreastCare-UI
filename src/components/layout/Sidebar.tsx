import {
  Activity,
  ChartLine,
  Heart,
  History,
  House,
  Info,
  Mail,
} from "lucide-react";
import { NavLink } from "react-router";
import { RibbonLogo } from "../common/RibbonLogo";

const LINKS = [
  { to: "/", label: "Home", icon: House },
  { to: "/predict", label: "Predict", icon: Activity },
  { to: "/history", label: "History", icon: History },
  { to: "/about", label: "About", icon: Info },
  { to: "/insights", label: "Insights", icon: ChartLine },
  { to: "/contact", label: "Contact", icon: Mail },
];

export function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 hidden w-[238px] flex-col bg-navy px-3.5 text-white lg:flex">
      {/* Logo */}
      <div className="flex items-center gap-3 pt-[27px]">
        <RibbonLogo className="h-[58px] w-[46px] shrink-0" />
        <div>
          <p className="text-[21px] font-semibold tracking-tight">
            BreastCare AI
          </p>
          <p className="text-[13px] whitespace-nowrap text-indigo-100">
            Smart Diagnosis Support
          </p>
        </div>
      </div>

      {/* Menu: NavLink knows whether its page is the one being shown */}
      <nav aria-label="Main" className="mt-14 space-y-1">
        {LINKS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex h-[53px] items-center gap-5 rounded-lg px-3.5 text-[17px] transition-colors ${
                isActive
                  ? "bg-nav-active font-medium"
                  : "text-indigo-100 hover:bg-white/10"
              }`
            }
          >
            <Icon size={25} strokeWidth={1.8} aria-hidden="true" />
            {label}
          </NavLink>
        ))}
      </nav>

      {/* Card at the bottom */}
      <div className="relative mt-auto mb-8 overflow-hidden rounded-xl bg-[#1a2041] px-4 pt-7 pb-[78px] text-center leading-5">
        <Heart
          className="mx-auto mb-2 fill-ribbon text-ribbon"
          size={26}
          aria-hidden="true"
        />
        Better Health
        <br />A Healthier Future
        <svg
          viewBox="0 0 211 54"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[54px] w-full"
        >
          <path
            d="M0 42C35 8 88-12 140 12s50 8 71 2v40H0Z"
            fill="#5b3fe0"
            opacity=".45"
          />
          <path
            d="M0 28c60-14 92 4 130 8s58-8 81-32v50H0Z"
            fill="#5b45e8"
            opacity=".55"
          />
        </svg>
      </div>
    </aside>
  );
}
