import { siteData } from '../content.js';
import './Services.css';

export default function Services() {
  return (
    <section id="services" className="services bg-primary">
      <div className="container services-container">
        <div className="services-image-box">
          <img src={siteData.services.backgroundImage} alt="Aura Corporativo" className="services-image" />
        </div>
        <div className="services-content">
          <h2 className="section-title text-secondary services-title">{siteData.services.title}</h2>
          <div className="services-list">
            {siteData.services.items.map((srv) => (
              <div key={srv.id} className="service-item">
                <h3 className="service-title text-secondary">{srv.title}</h3>
                <p className="service-desc">{srv.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
