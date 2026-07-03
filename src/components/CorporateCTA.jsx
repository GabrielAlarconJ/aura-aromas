import { siteData } from '../content.js';
import './CorporateCTA.css';

export default function CorporateCTA({ setPage }) {
  return (
    <section className="corporate-cta">
      <img src={siteData.services.backgroundImage} alt="Espacio Corporativo Aura" className="cta-bg-image" />
      <div className="cta-overlay"></div>
      <div className="container corporate-cta-container">
        <h2 className="cta-title">¿Buscas aromatización para tu empresa?</h2>
        <button onClick={() => setPage('corporate')} className="btn btn-secondary cta-btn">
          Descubre Aura Corporativo
        </button>
      </div>
    </section>
  );
}
