import { createContext, useContext } from 'react'
import type { AuthResult, User } from '../types/api'

export interface AuthState {
  user: User | null
  /** True while a saved sign-in is being checked with the API */
  checking: boolean
  signIn: (result: AuthResult, remember: boolean) => void
  signOut: () => Promise<void>
}

export const AuthContext = createContext<AuthState | null>(null)

export function useAuth(): AuthState {
  const auth = useContext(AuthContext)
  if (!auth) throw new Error('useAuth must be used inside <AuthProvider>')
  return auth
}
