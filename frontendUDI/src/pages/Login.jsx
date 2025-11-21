// src/pages/Login.jsx
import { useState } from "react";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("maria@test.com");
  const [password, setPassword] = useState("123456");
  const [loading, setLoading] = useState(false);

  const login = async () => {
    if (!email || !password) {
      alert("Por favor completa todos los campos");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (res.ok) {
        // Guardamos el token
        localStorage.setItem("token", data.token);

        // Enviamos los datos del usuario al App.jsx
        onLogin({
          name: data.user?.name?.trim() || "Usuario UDI",
          email: data.user?.email || email,
          role: data.user?.role || "ESTUDIANTE"
        });

        // Opcional: limpiar campos
        setEmail("");
        setPassword("");
      } else {
        alert(data.msg || data.error || "Credenciales incorrectas");
      }
    } catch (err) {
      console.error("Error de conexión:", err);
      alert("No se pudo conectar al servidor. Verifica que el backend esté en http://localhost:4000");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      maxWidth: "520px",
      margin: "4rem auto",
      padding: "4.5rem 3.5rem",
      background: "white",
      borderRadius: "28px",
      boxShadow: "0 25px 70px rgba(198, 40, 40, 0.22)",
      textAlign: "center",
      border: "1px solid #f0e0e0"
    }}>
      {/* Logo UDI pequeño arriba del título */}
      <img 
        src="https://www.udi.edu.bo/wp-content/uploads/2024/11/00-Logo-UDI-768x454.png" 
        alt="UDI" 
        style={{ height: "90px", marginBottom: "1.5rem" }}
      />

      <h1 style={{ 
        fontSize: "2.9rem", 
        color: "#c62828", 
        marginBottom: "0.8rem",
        fontWeight: "bold"
      }}>
        UDI Reservas
      </h1>
      <p style={{ 
        color: "#555", 
        marginBottom: "3rem", 
        fontSize: "1.15rem" 
      }}>
        Sistema de Reservas de Recursos Institucionales
      </p>

      <input 
        type="email" 
        placeholder="Correo institucional (ej. maria@udi.edu.bo)" 
        value={email} 
        onChange={e => setEmail(e.target.value)}
        disabled={loading}
        style={{ 
          width: "100%", 
          padding: "1.3rem", 
          margin: "1rem 0", 
          border: "2px solid #e0e0e0", 
          borderRadius: "14px", 
          fontSize: "1.1rem",
          transition: "all 0.3s"
        }}
        onFocus={(e) => e.target.style.borderColor = "#c62828"}
        onBlur={(e) => e.target.style.borderColor = "#e0e0e0"}
      />
      
      <input 
        type="password" 
        placeholder="Contraseña" 
        value={password} 
        onChange={e => setPassword(e.target.value)}
        disabled={loading}
        style={{ 
          width: "100%", 
          padding: "1.3rem", 
          margin: "1rem 0", 
          border: "2px solid #e0e0e0", 
          borderRadius: "14px", 
          fontSize: "1.1rem",
          transition: "all 0.3s"
        }}
        onFocus={(e) => e.target.style.borderColor = "#c62828"}
        onBlur={(e) => e.target.style.borderColor = "#e0e0e0"}
      />
      
      <button 
        onClick={login} 
        disabled={loading}
        style={{
          width: "100%",
          padding: "1.5rem",
          background: loading ? "#999" : "#c62828",
          color: "white",
          border: "none",
          borderRadius: "14px",
          fontSize: "1.4rem",
          fontWeight: "bold",
          cursor: loading ? "not-allowed" : "pointer",
          marginTop: "2rem",
          transition: "all 0.3s",
          boxShadow: loading ? "none" : "0 8px 25px rgba(198, 40, 40, 0.3)"
        }}
        onMouseOver={(e) => !loading && (e.target.style.background = "#b71c1c")}
        onMouseOut={(e) => !loading && (e.target.style.background = "#c62828")}
      >
        {loading ? "Iniciando sesión..." : "Iniciar Sesión"}
      </button>

      <p style={{ marginTop: "2rem", color: "#888", fontSize: "0.95rem" }}>
        ¿Problemas de acceso? Contacta a <strong>TI@udi.edu.bo</strong>
      </p>
    </div>
  );
}