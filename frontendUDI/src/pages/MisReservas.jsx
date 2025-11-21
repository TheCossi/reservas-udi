import { useState, useEffect } from 'react';

export default function MisReservas() {
  const [reservas, setReservas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      setLoading(false);
      return;
    }

    const fetchReservas = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/reservations/mis-reservas', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        const data = await res.json();
        setReservas(data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };
    fetchReservas();
  }, []);

  if (loading) return <div className="page"><h2>Cargando tus reservas...</h2></div>;
  if (reservas.length === 0) return <div className="page"><h2>No tienes reservas aún</h2></div>;

  return (
    <div className="page">
      <h2>Mis Reservas</h2>

      <div className="table-box">
        <table>
          <thead>
            <tr>
              <th>Recurso</th>
              <th>Fecha</th>
              <th>Hora</th>
            </tr>
          </thead>
          <tbody>
            {reservas.map(r => (
              <tr key={r._id}>
                <td>{r.recurso?.nombre || 'Sin nombre'}</td>
                <td>{new Date(r.fecha).toLocaleDateString()}</td>
                <td>{r.hora}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}