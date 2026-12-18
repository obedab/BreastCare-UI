import { LoaderCircle } from 'lucide-react'
import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuth } from './AuthContext'

/** Shows the pages inside it only to signed-in users. */
export function RequireAuth() {
  const { user, checking } = useAuth()
  const location = useLocation()

  if (checking) {
    return (
      <div className="grid min-h-dvh place-items-center text-muted">
        <LoaderCircle size={28} className="animate-spin" aria-label="Checking your sign-in" />
      </div>
    )
  }
  if (!user) {
    // After signing in, the user comes back to the page they wanted
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }
  return <Outlet />
}
