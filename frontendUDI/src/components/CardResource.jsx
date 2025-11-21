import React from 'react';

export default function CardResource({ resource }) {
  return (
    <div className="card">
      <h3>{resource.name}</h3>
      <p>Tipo: {resource.type}</p>
      {resource.capacity && <p>Capacidad: {resource.capacity}</p>}
      <p>Estado: {resource.state}</p>
    </div>
  );
}
