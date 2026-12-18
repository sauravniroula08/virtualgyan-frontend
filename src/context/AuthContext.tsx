import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { currentUser, login as loginRequest, logout as logoutRequest } from '../services/authApi'
import { setAccessToken } from '../services/api'
import { AuthContext } from './auth-context'
import type { AuthenticatedUser } from '../types'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthenticatedUser | null>(null)
  const [loading, setLoading] = useState(true)

  const clearSession = useCallback(() => {
    setUser(null)
    setAccessToken(null)
  }, [])

  useEffect(() => {
    const onUnauthorized = () => clearSession()
    window.addEventListener('virtualgyan:unauthorized', onUnauthorized)
    currentUser()
      .then(({ role, ...authenticatedUser }) => {
        if (role === 'admin') setUser({ ...authenticatedUser, role })
      })
      .catch(() => clearSession())
      .finally(() => setLoading(false))
    return () => window.removeEventListener('virtualgyan:unauthorized', onUnauthorized)
  }, [clearSession])

  const signIn = useCallback(async (email: string, password: string, remember: boolean) => {
    const authenticatedUser = await loginRequest(email, password, remember)
    if (authenticatedUser.role !== 'admin') {
      await logoutRequest().catch(() => undefined)
      throw new Error('This account does not have administrator access.')
    }
    setUser(authenticatedUser)
  }, [])

  const signOut = useCallback(async () => {
    try {
      await logoutRequest()
    } finally {
      clearSession()
    }
  }, [clearSession])

  const value = useMemo(() => ({ user, loading, signIn, signOut }), [user, loading, signIn, signOut])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
