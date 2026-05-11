import { createContext, useContext, useEffect, useState } from "react"

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(null)

  useEffect(() => {
    const userGuardado = sessionStorage.getItem("user")
    const tokenGuardado = sessionStorage.getItem("token")

    if (userGuardado && tokenGuardado) {
      setUser(JSON.parse(userGuardado))
      setToken(tokenGuardado)
    }
  }, [])

  const login = (data) => {
    setUser(data.user)
    setToken(data.token)

    sessionStorage.setItem("user", JSON.stringify(data.user))
    sessionStorage.setItem("token", data.token)
  }

  const logout = () => {
    setUser(null)
    setToken(null)
    sessionStorage.clear()
  }

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}