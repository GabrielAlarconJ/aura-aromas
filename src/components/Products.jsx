import { useState } from 'react';
import { siteData } from '../content.js';
import './Products.css';

export default function Products({ setPage }) {
  const [activeView, setActiveView] = useState('equipos');
  const [aromaModal, setAromaModal] = useState(null);

  const productItems = [
    {
      id: 1,
      name: "Nebulizadora AE-109",
      type: "Línea Herbal",
      desc: "Tecnología de doble nebulización que permite que los aceites esenciales se dispersen uniformemente en cualquier ambiente sin dejar residuos.",
      image: "/multimedia/Producto1imagen1.jpg"
    },
    {
      id: 2,
      name: "Cremas e Hidratación",
      type: "Cuidado Personal",
      desc: "Fórmulas exclusivas de cuidado corporal que enriquecen la piel y el bienestar cotidiano, integrando aromaterapia y activos naturales.",
      image: "/multimedia/producto.jpg"
    },
    {
      id: 3,
      name: "Difusores de Varitas",
      type: "Difusión Continua",
      desc: "Difusión constante, sutil y elegante de fragancias de autor que se integran como un elemento de diseño en tus espacios más preciados.",
      image: "/multimedia/sala.jpg"
    }
  ];

  const aromaExperiences = [
    {
      id: 'activar',
      keyword: 'ACTIVAR',
      tagline: 'Energía · Motivación · Productividad',
      description: 'Despierta el ambiente con notas cítricas y herbales que estimulan la mente y activan la energía colectiva. Ideal para arrancar el día con fuerza.',
      fragrances: 'Citric Tea Air · Bergamot Fresh',
      spaces: 'Oficinas, recepciones y áreas de capacitación',
      image: '/multimedia/aroma-activar.jpg',
      accent: '#D4A843',
      accentLight: 'rgba(212,168,67,0.12)',
    },
    {
      id: 'enfocar',
      keyword: 'ENFOCAR',
      tagline: 'Claridad · Concentración · Precisión',
      description: 'Notas frescas y mentoladas que despejan la mente y crean el ambiente perfecto para el trabajo profundo, el estudio y la toma de decisiones.',
      fragrances: 'Mint Care · Fresh Ocean',
      spaces: 'Salas de reuniones, estudios y laboratorios',
      image: '/multimedia/aroma-enfocar.jpg',
      accent: '#2E8B6F',
      accentLight: 'rgba(46,139,111,0.12)',
    },
    {
      id: 'calmar',
      keyword: 'CALMAR',
      tagline: 'Paz · Bienestar · Descanso',
      description: 'Fragancias suaves de lavanda y manzanilla que reducen el estrés, alivian la tensión y generan un espacio de seguridad emocional para todos.',
      fragrances: 'Fresh Lavender Care · Chamomile Care · Keep Calm Air',
      spaces: 'Clínicas, spas, áreas de descanso y hoteles',
      image: '/multimedia/aroma-calmar.jpg',
      accent: '#7B68A8',
      accentLight: 'rgba(123,104,168,0.12)',
    },
    {
      id: 'conectar',
      keyword: 'CONECTAR',
      tagline: 'Confianza · Pertenencia · Calidez',
      description: 'Aromas florales y amaderados que crean lazos emocionales entre personas y espacios, potenciando la identidad de tu marca y el sentido de comunidad.',
      fragrances: 'Purple Flowers Care · Silky Air',
      spaces: 'Tiendas, restaurantes, lobbies y áreas comunes',
      image: '/multimedia/aroma-conectar.jpg',
      accent: '#9B4F72',
      accentLight: 'rgba(155,79,114,0.12)',
    },
    {
      id: 'inspirar',
      keyword: 'INSPIRAR',
      tagline: 'Sofisticación · Presencia · Distinción',
      description: 'Fragancias de autor con profundidad y carácter que elevan la percepción del espacio, comunican excelencia y dejan una huella olfativa memorable.',
      fragrances: 'Kingdom Air · Seduction Air',
      spaces: 'Salas ejecutivas, boutiques y espacios VIP',
      image: '/multimedia/aroma-inspirar.jpg',
      accent: '#6B4C2A',
      accentLight: 'rgba(107,76,42,0.12)',
    }
  ];

  const handleAromaQuote = (aroma) => {
    const text = `Hola Aura Aromas, me interesa cotizar el aroma "${aroma.fragrances.split('·')[0].trim()}" para ${aroma.keyword} mi espacio (${aroma.spaces}). ¿Me podrían entregar más información?`;
    const url = `https://wa.me/${siteData.contact.whatsappNumber.replace('+', '')}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
    setAromaModal(null);
  };

  return (
    <section id="products" className="products">
      <div className="container">
        <h2 className="section-title text-primary">Nuestros Aromas & Productos</h2>
        <p className="products-subtitle">Diseñados para transformar tu bienestar cotidiano a través del sentido más potente.</p>

        {/* View Toggle */}
        <div className="view-toggle-wrapper">
          <div className="view-toggle">
            <button
              className={`view-toggle-btn ${activeView === 'equipos' ? 'active' : ''}`}
              onClick={() => setActiveView('equipos')}
            >
              Equipos & Productos
            </button>
            <button
              className={`view-toggle-btn ${activeView === 'aromas' ? 'active' : ''}`}
              onClick={() => setActiveView('aromas')}
            >
              Experiencias Olfativas
            </button>
          </div>
        </div>

        {/* EQUIPOS VIEW */}
        {activeView === 'equipos' && (
          <div className="products-grid fade-in-fast">
            {productItems.map((prod) => (
              <div
                key={prod.id}
                className={`product-card ${prod.id === 1 ? 'clickable' : ''}`}
                onClick={() => {
                  if (prod.id === 1 && setPage) {
                    setPage('product-ae-109');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
              >
                <div className="product-img-wrapper">
                  <img src={prod.image} alt={prod.name} className="product-img" />
                  <div className="product-hover-overlay">
                    <p className="product-hover-desc">{prod.desc}</p>
                    {prod.id === 1 && (
                      <span className="product-click-hint">Ver detalles / Adquirir</span>
                    )}
                  </div>
                </div>
                <div className="product-info">
                  <span className="product-type">{prod.type}</span>
                  <h3 className="product-name">{prod.name}</h3>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* AROMAS VIEW */}
        {activeView === 'aromas' && (
          <div className="fade-in-fast">
            {/* Philosophy Banner */}
            <div className="aroma-philosophy">
              <span className="aroma-philosophy-label">Método A.U.R.A.</span>
              <p className="aroma-philosophy-quote">
                "No elegimos aromas porque huelen bien. Elegimos aromas según la emoción<br />
                y experiencia que las personas necesitan vivir en cada espacio."
              </p>
            </div>

            <div className="aroma-grid">
              {aromaExperiences.map((aroma) => (
                <div
                  key={aroma.id}
                  className="aroma-card"
                  style={{ '--accent': aroma.accent, '--accent-light': aroma.accentLight }}
                >
                  <div className="aroma-img-wrapper">
                    <img src={aroma.image} alt={`Aroma ${aroma.keyword}`} className="aroma-img" />
                    <div className="aroma-img-overlay">
                      <span className="aroma-keyword">{aroma.keyword}</span>
                    </div>
                  </div>
                  <div className="aroma-card-body">
                    <div className="aroma-accent-bar" style={{ background: aroma.accent }} />
                    <div className="aroma-tagline">{aroma.tagline}</div>
                    <p className="aroma-description">{aroma.description}</p>
                    <div className="aroma-meta">
                      <div className="aroma-meta-item">
                        <span className="aroma-meta-label">Fragancias</span>
                        <span className="aroma-meta-value">{aroma.fragrances}</span>
                      </div>
                      <div className="aroma-meta-item">
                        <span className="aroma-meta-label">Ideal para</span>
                        <span className="aroma-meta-value">{aroma.spaces}</span>
                      </div>
                    </div>
                    <button
                      className="aroma-quote-btn"
                      style={{ borderColor: aroma.accent, color: aroma.accent }}
                      onClick={() => setAromaModal(aroma)}
                    >
                      Cotizar este aroma
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Aroma Quote Modal */}
      {aromaModal && (
        <div className="modal-backdrop" onClick={() => setAromaModal(null)}>
          <div className="modal-content bg-secondary" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setAromaModal(null)}>&times;</button>
            <span className="modal-aroma-keyword" style={{ color: aromaModal.accent }}>
              {aromaModal.keyword}
            </span>
            <h3 className="modal-title">Cotiza tu experiencia olfativa</h3>
            <p className="modal-text">
              Te contactaremos para diseñar la experiencia perfecta para tu espacio, eligiendo la fragancia e intensidad ideal.
            </p>
            <div className="modal-details">
              <strong>Experiencia:</strong> {aromaModal.keyword} — {aromaModal.tagline}<br />
              <strong>Fragancias disponibles:</strong> {aromaModal.fragrances}<br />
              <strong>Espacios ideales:</strong> {aromaModal.spaces}
            </div>
            <button
              onClick={() => handleAromaQuote(aromaModal)}
              className="btn btn-primary modal-action-btn"
            >
              Contactar por WhatsApp
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
