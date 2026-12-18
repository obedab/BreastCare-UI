import { Globe, ShieldCheck, Stethoscope, Zap } from 'lucide-react'
import { useEffect, useState } from 'react'
import { getModelInfo } from '../../services/api'
import { formatPercent } from '../../utils/format'

export function InfoCards() {
  // The real test accuracy of the full model, or null until it arrives
  const [accuracy, setAccuracy] = useState<number | null>(null)

  useEffect(() => {
    // If the API is offline the card simply shows no number
    getModelInfo().then(
      (info) => setAccuracy(info.full.test_accuracy),
      () => setAccuracy(null),
    )
  }, [])

  const cards = [
    {
      title: 'High Accuracy',
      text:
        accuracy === null
          ? 'Measured on unseen test data'
          : `${formatPercent(accuracy)} on unseen test data`,
      icon: ShieldCheck,
      color: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300',
    },
    {
      title: 'Fast Results',
      text: 'In seconds',
      icon: Zap,
      color: 'bg-amber-100 text-amber-600 dark:bg-amber-950 dark:text-amber-300',
    },
    {
      title: 'Support Clinicians',
      text: 'Assists expert analysis',
      icon: Stethoscope,
      color: 'bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300',
    },
    {
      title: 'Built for Impact',
      text: 'For a healthier community',
      icon: Globe,
      color: 'bg-pink-100 text-pink-600 dark:bg-pink-950 dark:text-pink-300',
    },
  ]

  return (
    <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map(({ title, text, icon: Icon, color }) => (
        <li
          key={title}
          className="flex items-center gap-4 rounded-xl border border-line/60 bg-surface p-5 shadow-sm"
        >
          <span className={`grid size-12 shrink-0 place-items-center rounded-xl ${color}`}>
            <Icon size={26} aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-[17px] font-semibold">{title}</h2>
            <p className="text-sm text-muted">{text}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}
