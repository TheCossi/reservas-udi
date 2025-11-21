// src/pages/AcercaDe.jsx
import React from 'react';
import imageUdi from '../assets/image.jpg'; 

export default function AcercaDe() {
  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', fontFamily: 'Arial, sans-serif', background: '#fff', padding: '32px' }}>
      <img
        src={imageUdi}
        alt="Universidad UDI"
        style={{ width: '100%', maxHeight: '340px', objectFit: 'cover', borderRadius: '12px', marginBottom: '32px' }}
      />
      <h2 style={{ marginBottom: '18px', color: '#20232a' }}>Historia</h2>
      <p>
        La Universidad para el Desarrollo y la Innovación (UDI) fue fundada por Víctor Hugo Jiménez, presidente del Grupo Empresarial del Oriente (GEO), con un firme compromiso hacia la responsabilidad social. La UDI nace con la visión de innovar en la educación superior boliviana, aspirando a formar profesionales integrales, tanto en valores como en calidad de trabajo.
      </p>
      <p>
        Con el respaldo jurídico del Decreto Supremo N° 1055 y el patrocinio de la Fundación para la Educación, Acción y Emprendimiento (EDACE), la UDI se enfoca en satisfacer la necesidad de una formación integral para los bolivianos, preparando profesionales altamente calificados que contribuyan al desarrollo de la región y el país en una sociedad globalizada.
      </p>
      <h3 style={{ marginTop: '32px', color: '#20232a' }}>Política de calidad</h3>
      <p>
        La UDI es una institución de educación superior que cumple los requisitos legales, orientada a la mejora continua de sus procesos, apoyada en talento humano comprometido, recursos adecuados y vinculada al sector empresarial para la formación de profesionales competentes e innovadores que aportan al desarrollo del país.
      </p>
      <div style={{ display: 'flex', gap: '32px', marginTop: '32px', marginBottom: '16px' }}>
        <div style={{ flex: 1 }}>
          <h3 style={{ color: '#20232a' }}>Misión</h3>
          <p>Formar profesionales competentes e innovadores que aporten al desarrollo del país.</p>
        </div>
        <div style={{ flex: 1 }}>
          <h3 style={{ color: '#20232a' }}>Visión</h3>
          <p>Ser la universidad más innovadora del país.</p>
        </div>
      </div>
    </div>
  );
}
