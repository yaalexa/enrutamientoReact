import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function PermissionRoute({ permiso }) {
  const { user } = useAuth()

  if (!user) return <Navigate to="/login" />

  return user.permisos?.includes(permiso)
    ? <Outlet />
    : <Navigate to="/unauthorized" />
}