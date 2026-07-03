import { useState } from 'react';
import { siteData } from '../content.js';
import './ProductDetail.css';

export default function ProductDetail() {
  const images = [
    '/multimedia/Producto1imagen1.jpg',
    '/multimedia/Producto1imagen2.jpg',
    '/multimedia/Producto1imagen3.jpg',
    '/multimedia/Producto1imagen4.jpg',
    '/multimedia/Producto1imagen5.jpg',
    '/multimedia/Producto1imagen6.jpg'
  ];

  const [activeImage, setActiveImage] = useState(images[0]);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('descripcion');
  const [showModal, setShowModal] = useState(false);

  const price = 34990;
  const formattedPrice = new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
    minimumFractionDigits: 0
  }).format(price);

  const handleAcquire = () => {
    setShowModal(true);
  };

  const handleWhatsAppRedirect = () => {
    const text = `Hola Aura Aromas, estoy interesado en adquirir la Nebulizadora AE-109 (Línea Herbal) - Cantidad: ${quantity}. ¿Me podrían indicar los pasos a seguir?`;
    const url = `https://wa.me/${siteData.contact.whatsappNumber.replace('+', '')}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
    setShowModal(false);
  };

  return (
    <div className="product-detail-page fade-in">
      <div className="container">
        {/* Navigation Breadcrumb */}
        <div className="breadcrumb">
          <span>Inicio</span> &gt; <span>Productos</span> &gt; <span className="active">Nebulizadora AE-109</span>
        </div>

        <div className="product-main-grid">
          {/* Gallery Block */}
          <div className="product-gallery">
            <div className="main-image-container">
              <img src={activeImage} alt="Nebulizadora AE-109 Principal" className="main-image" />
            </div>
            <div className="thumbnails-grid">
              {images.map((img, idx) => (
                <div 
                  key={idx} 
                  className={`thumbnail-wrapper ${img === activeImage ? 'active' : ''}`}
                  onClick={() => setActiveImage(img)}
                >
                  <img src={img} alt={`Nebulizadora AE-109 Vista ${idx + 1}`} className="thumbnail-img" />
                </div>
              ))}
            </div>
          </div>

          {/* Info Block */}
          <div className="product-info-block">
            <span className="product-subtitle">Línea Herbal</span>
            <h1 className="product-title">Nebulizadora AE-109</h1>
            
            <div className="price-tag">{formattedPrice}</div>
            
            <p className="short-description">
              Tecnología de doble nebulización que permite que los aceites esenciales se dispersen uniformemente en cualquier ambiente sin dejar residuos.
            </p>

            <div className="purchase-controls">
              <div className="quantity-selector">
                <button 
                  onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                  className="qty-btn"
                >
                  -
                </button>
                <span className="qty-value">{quantity}</span>
                <button 
                  onClick={() => setQuantity(prev => prev + 1)}
                  className="qty-btn"
                >
                  +
                </button>
              </div>

              <button onClick={handleAcquire} className="btn btn-primary acquire-btn">
                Adquirir Producto
              </button>
            </div>

            {/* Additional info badge */}
            <div className="shipping-info">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                <path d="M19 8h-2v3h2v-3zm2-3h-4V3H3v15h2c0 1.66 1.34 3 3 3s3-1.34 3-3h2c0 1.66 1.34 3 3 3s3-1.34 3-3h2V9l-3-4zM8 19.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm9 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/>
              </svg>
              <span>Envío a todo Chile. Consultar tiempos de entrega.</span>
            </div>
          </div>
        </div>

        {/* Details Accordion / Tabs */}
        <div className="product-details-tabs">
          <div className="tabs-header">
            <button 
              className={`tab-link ${activeTab === 'descripcion' ? 'active' : ''}`}
              onClick={() => setActiveTab('descripcion')}
            >
              Descripción
            </button>
            <button 
              className={`tab-link ${activeTab === 'caracteristicas' ? 'active' : ''}`}
              onClick={() => setActiveTab('caracteristicas')}
            >
              Ventajas Principales
            </button>
            <button 
              className={`tab-link ${activeTab === 'especificaciones' ? 'active' : ''}`}
              onClick={() => setActiveTab('especificaciones')}
            >
              Especificaciones Técnicas
            </button>
            <button 
              className={`tab-link ${activeTab === 'aromas' ? 'active' : ''}`}
              onClick={() => setActiveTab('aromas')}
            >
              Aromas Recomendados
            </button>
          </div>

          <div className="tab-content">
            {activeTab === 'descripcion' && (
              <div className="tab-pane fade-in-fast">
                <p>
                  El difusor de aroma <strong>AE-109</strong> cuenta con tecnología de doble nebulización que permite que los aceites esenciales se dispersen uniformemente en cualquier ambiente sin dejar residuos. Puedes elegir la intensidad de la fragancia que desees. La tecnología de nebulización con aire frío convierte los aceites esenciales en una fina niebla de aproximadamente 1 a 3 micras, y la fragancia impregnará el espacio en minutos.
                </p>
              </div>
            )}

            {activeTab === 'caracteristicas' && (
              <div className="tab-pane fade-in-fast">
                <ul className="features-list">
                  <li>
                    <strong>1. Diseño elegante y moderno:</strong> Ligero y elegante, este difusor complementa fácilmente la decoración de cualquier hogar u oficina gracias a su sofisticada construcción.
                  </li>
                  <li>
                    <strong>2. Inalámbrico y portátil:</strong> ¡Olvídate de los cables enredados! Funciona con pilas D, lo que permite colocarlo en cualquier lugar: en el escritorio o en la mesita de noche, para que puedas disfrutar de la fragancia en cualquier momento y lugar.
                  </li>
                  <li>
                    <strong>3. Funcionamiento silencioso:</strong> Con menos de 30 decibelios, proporciona una difusión de fragancia tranquila y sin interrupciones, ideal para el dormitorio, el trabajo o la habitación de hotel, donde la tranquilidad es fundamental.
                  </li>
                  <li>
                    <strong>4. Apagado automático inteligente:</strong> El temporizador integrado (ajustable mediante la app) evita que se queme y ahorra batería, garantizando un uso seguro y eficiente en todo momento.
                  </li>
                </ul>
              </div>
            )}

            {activeTab === 'especificaciones' && (
              <div className="tab-pane fade-in-fast">
                <table className="specs-table">
                  <tbody>
                    <tr>
                      <th>Modelo</th>
                      <td>AE-109B3</td>
                    </tr>
                    <tr>
                      <th>Alimentación</th>
                      <td>3 Pilas tipo D o Cable USB Tipo C</td>
                    </tr>
                    <tr>
                      <th>Voltaje</th>
                      <td>5 V</td>
                    </tr>
                    <tr>
                      <th>Potencia</th>
                      <td>1.4 W (máx)</td>
                    </tr>
                    <tr>
                      <th>Capacidad</th>
                      <td>150 ml</td>
                    </tr>
                    <tr>
                      <th>Peso</th>
                      <td>420 g</td>
                    </tr>
                    <tr>
                      <th>Tamaño</th>
                      <td>16.7 cm (alto) x 13.8 cm (largo) x 6.7 cm (ancho)</td>
                    </tr>
                    <tr>
                      <th>Alcance</th>
                      <td>120 m³ - 360 m³</td>
                    </tr>
                    <tr>
                      <th>Ruido</th>
                      <td>&lt; 30 dba</td>
                    </tr>
                    <tr>
                      <th>Montaje</th>
                      <td>Incluye set de montaje a pared.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === 'aromas' && (
              <div className="tab-pane fade-in-fast">
                <p style={{ marginBottom: '28px', opacity: 0.8, lineHeight: 1.7 }}>
                  La Nebulizadora AE-109 está diseñada para difundir cualquier aceite esencial o fragancia de Aura Aromas. Según el ambiente que desees crear en tu espacio, te recomendamos las siguientes experiencias olfativas:
                </p>
                <div className="recommended-aromas-grid">
                  {[
                    { keyword: 'ACTIVAR', color: '#D4A843', bg: 'rgba(212,168,67,0.08)', fragrance: 'Citric Tea Air', desc: 'Para oficinas y espacios de trabajo que necesitan energía y productividad.' },
                    { keyword: 'ENFOCAR', color: '#2E8B6F', bg: 'rgba(46,139,111,0.08)', fragrance: 'Mint Care', desc: 'Para salas de reuniones y entornos que exigen concentración.' },
                    { keyword: 'CALMAR', color: '#7B68A8', bg: 'rgba(123,104,168,0.08)', fragrance: 'Fresh Lavender Care', desc: 'Para clínicas, spas y espacios de bienestar y descanso.' },
                    { keyword: 'CONECTAR', color: '#9B4F72', bg: 'rgba(155,79,114,0.08)', fragrance: 'Purple Flowers Care', desc: 'Para tiendas, lobbies y espacios que buscan generar vínculos.' },
                    { keyword: 'INSPIRAR', color: '#6B4C2A', bg: 'rgba(107,76,42,0.08)', fragrance: 'Kingdom Air', desc: 'Para entornos ejecutivos y espacios de distinción.' },
                  ].map((item) => (
                    <div key={item.keyword} className="recommended-aroma-item" style={{ background: item.bg, borderColor: item.color }}>
                      <span className="rec-aroma-keyword" style={{ color: item.color }}>{item.keyword}</span>
                      <span className="rec-aroma-fragrance">{item.fragrance}</span>
                      <p className="rec-aroma-desc">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* WhatsApp Acquisition Modal */}
      {showModal && (
        <div className="modal-backdrop" onClick={() => setShowModal(false)}>
          <div className="modal-content bg-secondary" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowModal(false)}>
              &times;
            </button>
            <h3 className="modal-title">¿Cómo adquirir este producto?</h3>
            <p className="modal-text">
              Actualmente, nuestro sitio web se encuentra en proceso de implementación y no cuenta con pasarela de pagos directa online.
            </p>
            <p className="modal-text">
              Para concretar tu compra de forma rápida y segura, haz clic en el botón inferior para contactar directamente a nuestro canal de ventas por <strong>WhatsApp</strong>.
            </p>
            <div className="modal-details">
              <strong>Producto:</strong> Nebulizadora AE-109 <br />
              <strong>Cantidad seleccionada:</strong> {quantity} <br />
              <strong>Total estimado:</strong> {new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', minimumFractionDigits: 0 }).format(price * quantity)} CLP
            </div>
            <button onClick={handleWhatsAppRedirect} className="btn btn-primary modal-action-btn">
              Contactar por WhatsApp
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
