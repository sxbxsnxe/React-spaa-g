import { NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav>
      <h2>Mi Aplicación</h2>
      <ul>
        <li>
          <NavLink to="/">
            Dashboard
          </NavLink>
        </li>
        <li>
          <NavLink to="/servicios">
            Servicios
          </NavLink>
        </li>
        <li>
          <NavLink to="/portafolio">
            Portafolio
          </NavLink>
        </li>
        <li>
          <NavLink to="/soporte">
            Soporte
          </NavLink>
        </li>
      </ul>
    </nav>
  )
}
