import { LogOut, Mail } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { useAuth } from '../../auth/AuthContext'

/** The avatar with the user's initials, and a menu to sign out. */
export function UserMenu() {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const menu = useRef<HTMLDivElement>(null)

  // Close on a click outside the menu, or on Escape
  useEffect(() => {
    if (!open) return
    const onClick = (e: MouseEvent) => {
      if (!menu.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', onClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  if (!user) return null
  const initials = user.full_name
    .split(' ')
    .map((word) => word[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  async function handleSignOut() {
    await signOut()
    navigate('/login', { replace: true })
  }

  return (
    <div ref={menu} className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={`Account of ${user.full_name}`}
        className="grid size-10 place-items-center rounded-full bg-[#c0cdfd] font-semibold text-nav-active hover:bg-[#adbdfb] lg:size-12 lg:text-lg dark:bg-indigo-950 dark:text-indigo-300 dark:hover:bg-indigo-900"
      >
        {initials}
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 z-30 mt-2 w-64 rounded-xl border border-line/60 bg-surface p-2 shadow-lg"
        >
          <div className="border-b border-line/60 px-3 pt-2 pb-3">
            <p className="truncate font-semibold">{user.full_name}</p>
            <p className="truncate text-sm text-muted">{user.email}</p>
            <p className="mt-1 truncate text-xs text-muted">
              {user.role} · {user.institution}
            </p>
          </div>
          <Link
            to="/contact"
            role="menuitem"
            onClick={() => setOpen(false)}
            className="mt-1 flex items-center gap-3 rounded-lg px-3 py-2 text-sm hover:bg-canvas"
          >
            <Mail size={17} aria-hidden="true" />
            Contact the team
          </Link>
          <button
            type="button"
            role="menuitem"
            onClick={handleSignOut}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-malignant hover:bg-canvas"
          >
            <LogOut size={17} aria-hidden="true" />
            Sign out
          </button>
        </div>
      )}
    </div>
  )
}
