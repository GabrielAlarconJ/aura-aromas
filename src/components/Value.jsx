import { siteData } from '../content.js';
import './Value.css';

export default function Value() {
  return (
    <section id="value" className="value-proposition">
      <div className="value-container-split">
        <div className="value-image-column">
          <img src={siteData.valueProposition.image} alt="Aura Aromas Esencia" className="value-split-img" />
        </div>
        <div className="value-content-column bg-secondary">
          <div className="value-content-wrapper">
            <h2 className="value-title-left">{siteData.valueProposition.title}</h2>
            <ul className="value-list">
              {siteData.valueProposition.items.map((item, index) => (
                <li key={index} className="value-list-item">
                  <span className="value-list-icon">✦</span>
                  <span className="value-list-text">{item}</span>
                </li>
              ))}
            </ul>
            <hr className="value-divider" />
            <p className="value-footer">{siteData.valueProposition.footer}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
