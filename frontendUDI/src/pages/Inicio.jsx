// src/pages/Inicio.jsx
import { useNavigate } from 'react-router-dom';

export default function Inicio() {
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: "center", padding: "3rem 1rem" }}>
      <h1 style={{ fontSize: "2.8rem", color: "#c62828", marginBottom: "1rem" }}>
        Universidad para el Desarrollo y la Innovación
      </h1>
      <div style={{ height: "4px", width: "100px", background: "#c62828", margin: "0 auto 2rem" }}></div>

      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "3rem", margin: "3rem 0" }}>
        <div style={{ maxWidth: "600px", textAlign: "left", lineHeight: "1.8", color: "#333" }}>
          <p style={{ fontSize: "1.1rem" }}>
            La <strong>Universidad para el Desarrollo y la Innovación (UDI)</strong> es una institución educativa 
            autorizada por el Decreto Supremo N° 1055, emitido el 23 de noviembre de 2011. 
            Fundada con el patrocinio de la Fundación para la Educación, Acción y Emprendimiento (EDACE) 
            y el apoyo del Grupo Empresarial del Oriente (GEO), la UDI tiene como misión formar profesionales 
            altamente calificados. Su objetivo es contribuir a mejorar las condiciones de vida en la sociedad 
            y promover el desarrollo de la región y el país.
          </p>
        </div>
        <img 
          src="https://udi.edu.bo/wp-content/uploads/2023/06/fachada-udi.jpg" 
          alt="Campus UDI Santa Cruz" 
          style={{ maxWidth: "100%", borderRadius: "15px", boxShadow: "0 10px 30px rgba(0,0,0,0.2)" }}
        />
      </div>

      <div style={{ marginTop: "3rem" }}>
        <button
          onClick={() => navigate('/acercade')}
          style={{
            background: "#c62828",
            color: "white",
            padding: "1rem 2rem",
            margin: "0 1rem",
            borderRadius: "8px",
            fontWeight: "bold",
            border: "none",
            cursor: "pointer"
          }}
        >
          ACERCA DE UDI
        </button>
      </div>
    </div>
  );
}
