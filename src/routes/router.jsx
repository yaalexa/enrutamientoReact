import { createBrowserRouter, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Usuarios from './pages/Usuarios'
import Unauthorized from './pages/Unauthorized'
import PrivateRoute from './routes/PrivateRoute'
import PermissionRoute from './routes/PermissionRoute'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/login" />,
  },
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/unauthorized',
    element: <Unauthorized />,
  },
  {
    element: <PrivateRoute />,
    children: [
      {
        path: '/dashboard',
        element: <Dashboard />,
      },
      {
        element: <PermissionRoute permiso="ver_usuarios" />,
        children: [
          {
            path: '/usuarios',
            element: <Usuarios />,
          },
        ],
      },
    ],
  },
])