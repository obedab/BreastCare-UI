import { useEffect, useState } from 'react'
import { getHealth } from '../services/api'

export type AppStatus = 'checking' | 'ready' | 'unavailable' | 'offline'

const CHECK_EVERY_MS = 15_000

/** Ask the API for its status now, and again every 15 seconds. */
export function useModelStatus(): AppStatus {
  const [status, setStatus] = useState<AppStatus>('checking')

  useEffect(() => {
    let active = true // false once the component is gone

    async function check() {
      let next: AppStatus
      try {
        const health = await getHealth()
        const ready = health.model_status === 'ready' && health.quick_model_status === 'ready'
        next = ready ? 'ready' : 'unavailable'
      } catch {
        next = 'offline'
      }
      if (active) setStatus(next)
    }

    check()
    const timer = setInterval(check, CHECK_EVERY_MS)
    // Cleanup: runs when the component disappears
    return () => {
      active = false
      clearInterval(timer)
    }
  }, [])

  return status
}
