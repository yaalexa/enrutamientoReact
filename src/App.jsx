import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import { useAuth } from "./context/AuthContext"

import Login from "./pages/Login"
import DashboardAdmin from "./pages/DashboardAdmin"
import DashboardCoordinador from "./pages/DashboardCoordinador"

function RutaPrivada({ children }) {
  const { token } = useAuth()
  if (!token) {
    return <Navigate to="/login" />
  }
  return children
}
function RutaRol({ children, rol }) {
  const { user } = useAuth()
  if (!user) {
    return <Navigate to="/login" />
  }
  return children
}
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />

        <Route
          path="/dashboard-admin"
          element={
            <RutaPrivada>
              <RutaRol rol="administrador">
                <DashboardAdmin />
              </RutaRol>
            </RutaPrivada>
          }
        />
        <Route
          path="/dashboard-coordinador"
          element={
            <RutaPrivada>
              <RutaRol rol="coordinador">
                <DashboardCoordinador />
              </RutaRol>
            </RutaPrivada>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App