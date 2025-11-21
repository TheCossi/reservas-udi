// src/App.jsx
import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, Link } from 'react-router-dom';
import Login from './pages/Login';
import Inicio from './pages/Inicio';
import Recursos from './pages/Recursos';
import MisReservas from './pages/MisReservas';
import Contacto from './pages/Contacto';
import AcercaDe from './pages/AcercaDe';

export default function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setUser({ name: "Usuario UDI", email: "usuario@udi.edu.bo" });
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <Router>
      <div style={{ minHeight: "100vh", background: "#f8f9fa" }}>
        {/* HEADER ROJO */}
        <header style={{
          background: "#c62828",
          color: "white",
          padding: "1.5rem 2rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          boxShadow: "0 4px 20px rgba(198,40,40,0.3)",
          position: "sticky",
          top: 0,
          zIndex: 1000
        }}>
          <img src="https://www.udi.edu.bo/wp-content/uploads/2024/11/00-Logo-UDI-768x454.png" alt="UDI" style={{ height: "80px" }} />
          <div style={{ display: "flex", alignItems: "center", gap: "2rem" }}>
            <span>Av. Bánzer casi 6to. anillo • info@udi.edu.bo</span>
            {user ? (
              <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <span>Bienvenido, <strong>{user.name}</strong></span>
                <button onClick={handleLogout} style={{
                  background: "rgba(255,255,255,0.2)",
                  border: "none",
                  color: "white",
                  padding: "0.7rem 1.5rem",
                  borderRadius: "8px",
                  cursor: "pointer"
                }}>
                  Cerrar sesión
                </button>
              </div>
            ) : (
              <Link to="/login">
                <button style={{
                  background: "white",
                  color: "#c62828",
                  border: "none",
                  padding: "0.8rem 2rem",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontWeight: "bold"
                }}>
                  Iniciar sesión
                </button>
              </Link>
            )}
          </div>
        </header>

        {/* MENÚ ROJO */}
        <nav style={{
          background: "#b71c1c",
          padding: "1.2rem",
          textAlign: "center",
          boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
          position: "sticky",
          top: "110px",
          zIndex: 999
        }}>
          <Link to="/" style={btn(window.location.pathname === "/")}>Inicio</Link>
          <Link to="/recursos" style={btn(window.location.pathname === "/recursos")}>Recursos</Link>
          <Link to={user ? "/reservas" : "/login"} style={btn(window.location.pathname === "/reservas")}>Mis Reservas</Link>
          <Link to="/contacto" style={btn(window.location.pathname === "/contacto")}>Contacto</Link>
          <Link to="/acercade" style={btn(window.location.pathname === "/acercade")}>Acerca de UDI</Link>
        </nav>

        <main style={{ padding: "3rem 2rem", maxWidth: "1400px", margin: "0 auto" }}>
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            <Route path="/recursos" element={<Recursos />} />
            <Route path="/reservas" element={user ? <MisReservas /> : <Login onLogin={handleLogin} />} />
            <Route path="/contacto" element={<Contacto />} />
            <Route path="/acercade" element={<AcercaDe />} />
          </Routes>
        </main>

        <footer style={{ textAlign: "center", padding: "3rem", background: "#1a1a1a", color: "#ccc" }}>
          © 2025 Universidad para el Desarrollo y la Innovación - UDI Bolivia
        </footer>
      </div>
    </Router>
  );
}

const btn = (active) => ({
  background: active ? "white" : "transparent",
  color: active ? "#c62828" : "white",
  border: "none",
  padding: "1rem 2.5rem",
  margin: "0 1rem",
  fontSize: "1.1rem",
  fontWeight: "bold",
  borderRadius: "10px",
  cursor: "pointer",
  transition: "0.3s",
  textDecoration: "none",
});
