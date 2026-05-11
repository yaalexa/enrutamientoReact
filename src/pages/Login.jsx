import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

function Login() {

  const { login } = useAuth()
  const navigate = useNavigate()

  const [correo, setCorreo] = useState("")
  const [password, setPassword] = useState("")

  const iniciarSesion = async (e) => {
    e.preventDefault()
    try {
      const respuesta = await fetch(
        " http://localhost:3333/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            correo,
            password
          })
        }
      )
      const data = await respuesta.json()
      if (!respuesta.ok) {
        alert(data.mensaje)
        return
      }
      login(data)

      if (data.user.rol === "administrador") {
        navigate("/dashboard-admin")
      } else if (data.user.rol === "coordinador") {
        navigate("/dashboard-coordinador")
      } 
    } catch (error) {
      alert("Error al conectar con el servidor")
    }
  }

  return (
    <div className="contenedor">
      <form
        className="card"
        onSubmit={iniciarSesion}
      >
        <h2>Iniciar Sesión</h2>
        <input
          type="email"
          placeholder="Correo"
          value={correo}
          onChange={(e) =>
            setCorreo(e.target.value)
          }
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />
        <button type="submit">
          Ingresar
        </button>
      </form>
    </div>
  )
}

export default Login