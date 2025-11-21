// src/pages/Recursos.jsx
export default function Recursos() {
  return (
    <div>
      <h1 style={{ textAlign: "center", color: "#c62828", fontSize: "2.5rem", marginBottom: "2rem" }}>
        Recursos Disponibles
      </h1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2rem" }}>
        {["Aulas Inteligentes", "Laboratorios de Cómputo", "Biblioteca Digital", "Auditorio Principal"].map((recurso, i) => (
          <div key={i} style={{
            background: "white",
            borderRadius: "15px",
            overflow: "hidden",
            boxShadow: "0 10px 30px rgba(198,40,40,0.1)",
            textAlign: "center"
          }}>
            <img 
              src={`https://udi.edu.bo/wp-content/uploads/2023/06/recursos-${i+1}.jpg`} 
              alt={recurso}
              style={{ width: "100%", height: "200px", objectFit: "cover" }}
              onError={(e) => e.target.src = "https://via.placeholder.com/400x200?text=UDI+" + recurso}
            />
            <div style={{ padding: "1.5rem" }}>
              <h3 style={{ color: "#c62828" }}>{recurso}</h3>
              <p>Disponible para reserva</p>
              <button style={{
                background: "#c62828", color: "white", border: "none",
                padding: "0.8rem 2rem", borderRadius: "8px", marginTop: "1rem", cursor: "pointer"
              }}>
                Reservar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}