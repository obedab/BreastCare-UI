import { CircleAlert, CircleCheck, LoaderCircle } from 'lucide-react'
import { useModelStatus } from '../../hooks/useModelStatus'

const LOOKS = {
  checking: {
    text: 'Checking…',
    icon: LoaderCircle,
    color: 'bg-canvas text-muted',
  },
  ready: {
    text: 'Model Ready',
    icon: CircleCheck,
    color: 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200',
  },
  unavailable: {
    text: 'Model Unavailable',
    icon: CircleAlert,
    color: 'bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200',
  },
  offline: {
    text: 'API Offline',
    icon: CircleAlert,
    color: 'bg-rose-100 text-rose-900 dark:bg-rose-950 dark:text-rose-200',
  },
}

export function ModelStatusBadge() {
  const status = useModelStatus()
  const { text, icon: Icon, color } = LOOKS[status]

  return (
    // role="status" makes screen readers announce changes
    <span
      role="status"
      title={text}
      className={`flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-[13px] font-medium whitespace-nowrap ${color}`}
    >
      <Icon size={18} aria-hidden="true" className={status === 'checking' ? 'animate-spin' : ''} />
      {/* On phones only the icon is shown, to leave room for the logo */}
      <span className="sr-only sm:not-sr-only">{text}</span>
    </span>
  )
}
