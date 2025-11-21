import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="navbar">
      <h1>UDI Reservas</h1>
      <nav>
        <Link to="/recursos">Recursos</Link>
        <Link to="/mis-reservas">Mis Reservas</Link>
        <Link to="/contacto">Contacto</Link>
        <Link to="/login">Iniciar Sesión</Link>
      </nav>
    </div>
  );
}
