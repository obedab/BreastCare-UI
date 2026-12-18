import { Activity, ChartLine, History, House, Info, Mail } from 'lucide-react'

/** The pages of the app. The sidebar and the bottom bar both use this list. */
export const NAV_LINKS = [
  { to: '/', label: 'Home', icon: House },
  { to: '/predict', label: 'Predict', icon: Activity },
  { to: '/history', label: 'History', icon: History },
  { to: '/about', label: 'About', icon: Info },
  { to: '/insights', label: 'Insights', icon: ChartLine },
  { to: '/contact', label: 'Contact', icon: Mail },
]
