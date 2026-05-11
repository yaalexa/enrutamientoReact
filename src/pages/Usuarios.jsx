import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { Link } from 'react-router-dom'

export default function Usuarios() {
  const { token } = useAuth()
  const [usuarios, setUsuarios] = useState([])

  useEffect(() => {
    const cargarUsuarios = async () => {
      try {
        const res = await fetch('http://localhost:3000/api/users', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })

        const data = await res.json()

        if (!res.ok) {
          alert(data.message)
          return
        }

        setUsuarios(data)
      } catch (error) {
        alert('Error al cargar usuarios')
      }
    }

    cargarUsuarios()
  }, [token])

  return (
    <div className="container">
      <h1>Usuarios</h1>

      <Link to="/dashboard">Volver</Link>

      {usuarios.map((u) => (
        <div className="user-card" key={u.id}>
          <p><strong>Nombre:</strong> {u.nombre}</p>
          <p><strong>Correo:</strong> {u.correo}</p>
          <p><strong>Rol:</strong> {u.rol?.nombre}</p>
        </div>
      ))}
    </div>
  )
}