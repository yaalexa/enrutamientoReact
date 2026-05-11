import { Link } from 'react-router-dom'

export default function Unauthorized() {
  return (
    <div className="container">
      <h1>No autorizado</h1>
      <p>No tienes permisos para entrar aquí.</p>
      <Link to="/dashboard">Volver al dashboard</Link>
    </div>
  )
}