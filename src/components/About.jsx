import { siteData } from '../content.js';
import './About.css';

export default function About() {
  return (
    <section id="about" className="about bg-secondary">
      <div className="container about-container">
        <div className="storytelling">
          <h2 className="section-title text-primary">{siteData.about.title}</h2>
          <div className="storytelling-content">
            {siteData.about.paragraphs.map((para, index) => (
              <p key={index} className="about-text">{para}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
