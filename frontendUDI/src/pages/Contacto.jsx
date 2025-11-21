export default function Contacto() {
  return (
    <div className="page">
      <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Contacto</h2>

      {/* Formulario */}
      <div className="contact-box">
        <input type="text" placeholder="Tu nombre" />
        <input type="email" placeholder="Correo electrónico" />
        <textarea placeholder="Escribe tu mensaje..." rows="5"></textarea>
        <button>Enviar mensaje</button>
      </div>

      {/* Información y mapa */}
      <div style={{ marginTop: '50px', textAlign: 'center' }}>
        <h3>¡Visítanos!</h3>
        <p style={{ color: '#444', marginBottom: '20px', lineHeight: '1.6' }}>
          <strong>Universidad para el Desarrollo y la Innovación - UDI</strong><br />
          Av. Cristo Redentor, Quinto Anillo<br />
          Santa Cruz de la Sierra, Bolivia<br />
          Teléfono: +591 3 4225 25
        </p>

        {/* MAPA DE UDI SANTA CRUZ - BOLIVIA */}
        <div
          style={{
            borderRadius: '16px',
            overflow: 'hidden',
            boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
            maxWidth: '900px',
            margin: '25px auto',
            border: '5px solid #003087'
          }}
        >
          <iframe
            title="Ubicación UDI - Santa Cruz de la Sierra, Bolivia"
            width="100%"
            height="500"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3973.499999999999!2d-63.84999999999999!3d-17.75!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzfCsDQ1JzAwLjAiUyA2M8KwNTEnMDAuMCJX!5e0!3m2!1ses!2sbo!4v1732000000000!5m2!1ses!2sbo"
          ></iframe>
        </div>

        <p style={{ marginTop: '20px', fontSize: '15px', color: '#555' }}>
          Haz clic en el mapa para abrir en Google Maps y obtener la ruta
        </p>
      </div>
    </div>
  );
}