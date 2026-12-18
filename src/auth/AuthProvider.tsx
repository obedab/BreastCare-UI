import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { getMe, logout } from '../services/api'
import type { AuthResult, User } from '../types/api'
import { AuthContext } from './AuthContext'
import { SIGNED_OUT_EVENT, clearToken, getToken, saveToken } from './session'

/** Knows who is signed in, for every page. */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [checking, setChecking] = useState(() => getToken() !== null)

  // A token saved by an earlier visit: ask the API whose it is
  useEffect(() => {
    if (!getToken()) return
    let active = true
    getMe()
      .then((me) => active && setUser(me))
      .catch(() => undefined) // an invalid token is removed by api.ts
      .finally(() => active && setChecking(false))
    return () => {
      active = false
    }
  }, [])

  // The API rejected the token, for example after 12 hours
  useEffect(() => {
    const onSignedOut = () => setUser(null)
    window.addEventListener(SIGNED_OUT_EVENT, onSignedOut)
    return () => window.removeEventListener(SIGNED_OUT_EVENT, onSignedOut)
  }, [])

  const value = useMemo(
    () => ({
      user,
      checking,
      signIn(result: AuthResult, remember: boolean) {
        saveToken(result.token, remember)
        setUser(result.user)
      },
      async signOut() {
        try {
          await logout()
        } catch {
          // signed out on this device even if the API cannot be reached
        }
        clearToken()
        setUser(null)
      },
    }),
    [user, checking],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
