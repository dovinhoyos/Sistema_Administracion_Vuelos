import { createContext, useContext, useState, type ReactNode } from 'react'
import api from '@/lib/axios'

type AuthContextType = {
  user: string | null
  login: (username: string, password: string) => Promise<void>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<string | null>(null)

  async function login(username: string, password: string) {
    const res = await api.post('/login', { username, password })
    if (res.status === 200) {
      setUser(username)
    }
  }

  async function logout() {
    await api.post('/logout')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
