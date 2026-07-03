import Services from '../components/Services';
import About from '../components/About';
import { siteData } from '../content.js';
import './Corporate.css';

export default function Corporate({ setPage }) {
  return (
    <div className="corporate-page fade-in">
      {/* Corporate Hero */}
      <section className="corporate-hero bg-primary">
        <div className="container corporate-hero-container">
          <h1 className="corp-hero-title">AURA CORPORATIVO</h1>
          <p className="corp-hero-subtitle">
            Soluciones de aromatización diseñadas estratégicamente para influir positivamente en las personas, mejorar la experiencia de tus clientes y reforzar el clima laboral de tu empresa.
          </p>
        </div>
      </section>

      {/* Storytelling Section */}
      <About />

      {/* Services Component */}
      <Services />

      {/* Essence Section (moved from about) */}
      <section id="essence" className="corp-essence bg-secondary">
        <div className="container">
          <h2 className="section-title text-primary">{siteData.about.essenceTitle}</h2>
          <div className="essence-grid">
            {siteData.about.essence.map((item) => (
              <div key={item.id} className="essence-card border-primary">
                <h4 className="essence-name text-primary">{item.name}</h4>
                <p className="essence-desc text-primary">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Return to Products CTA */}
      <section className="return-cta bg-white">
        <div className="container return-cta-container">
          <h2 className="return-title text-primary">Descubre nuestra línea de productos</h2>
          <p className="return-description text-primary">
            Lleva la misma experiencia sensorial premium de Aura a tu hogar.
          </p>
          <button onClick={() => setPage('home')} className="btn btn-primary return-btn">
            Ver Productos & Aromas
          </button>
        </div>
      </section>
    </div>
  );
}
