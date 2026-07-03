import { siteData } from '../content.js';
import './Footer.css';

export default function Footer() {
  return (
    <footer id="footer" className="footer bg-primary">
      <div className="container footer-container">
        <p className="footer-email">{siteData.contact.email}</p>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} {siteData.brand.name}. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}
