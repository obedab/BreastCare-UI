const KEY = 'breastcare.token'

/** Sent on window when the API says the sign-in is no longer valid. */
export const SIGNED_OUT_EVENT = 'breastcare:signed-out'

// Used when the browser blocks storage (private mode): the sign-in lasts until a reload
let memoryToken: string | null = null

export function getToken(): string | null {
  try {
    return localStorage.getItem(KEY) ?? sessionStorage.getItem(KEY) ?? memoryToken
  } catch {
    return memoryToken
  }
}

/**
 * remember: keep the sign-in after the browser is closed (localStorage).
 * Otherwise it ends when the browser closes (sessionStorage), safer on shared computers.
 */
export function saveToken(token: string, remember: boolean) {
  clearToken()
  memoryToken = token
  try {
    ;(remember ? localStorage : sessionStorage).setItem(KEY, token)
  } catch {
    // memoryToken is enough
  }
}

export function clearToken() {
  memoryToken = null
  try {
    localStorage.removeItem(KEY)
    sessionStorage.removeItem(KEY)
  } catch {
    // nothing to remove
  }
}
