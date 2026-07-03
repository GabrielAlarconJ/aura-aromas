import { siteData } from '../content.js';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero">
      <img src={siteData.hero.image} alt="Aura Aromas" className="hero-bg-image" />
      <div className="hero-overlay"></div>
      <div className="container hero-container">
        <div className="hero-content">
          <h1 className="hero-title animate-fade-in-up">
            {siteData.hero.title} {siteData.hero.subtitle}
          </h1>
          <a href="#products" className="btn btn-secondary hero-btn animate-fade-in-up-delayed">
            {siteData.hero.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
