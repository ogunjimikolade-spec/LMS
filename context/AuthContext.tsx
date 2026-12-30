'use client'
import { createContext, useContext, useState } from 'react'

const AuthContext = createContext<any>(null)
export const useAuth = () => useContext(AuthContext)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState(null)

  const login = (userData: any, token: string) => {
    setUser(userData)
    localStorage.setItem('token', token)
  }
  const logout = () => {
    setUser(null)
    localStorage.removeItem('token')
  }
  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>
}
