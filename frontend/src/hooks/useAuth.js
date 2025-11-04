import { useState } from 'react'

export function useAuth() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const login = async (email, password) => {
    setLoading(true)
    setError(null)
    try {
      // Aquí irá la integración con Firebase
      console.log('Login:', { email, password })
      setUser({ email, id: '123' })
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    setUser(null)
  }

  const register = async (email, password, displayName) => {
    setLoading(true)
    setError(null)
    try {
      // Aquí irá la integración con Firebase
      console.log('Register:', { email, password, displayName })
      setUser({ email, displayName, id: '123' })
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return { user, loading, error, login, logout, register }
}
