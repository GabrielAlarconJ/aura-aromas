import { siteData } from '../content.js';
import './FloatingWhatsApp.css';

export default function FloatingWhatsApp() {
  const whatsappUrl = `https://wa.me/${siteData.contact.whatsappNumber}?text=${encodeURIComponent(siteData.contact.whatsappMessage)}`;
  
  return (
    <a 
      href={whatsappUrl} 
      target="_blank" 
      rel="noopener noreferrer" 
      className="floating-whatsapp"
      aria-label="Contactar por WhatsApp"
    >
      <span className="whatsapp-tooltip">¡Chatea con nosotros!</span>
      <svg viewBox="0 0 24 24" className="whatsapp-icon">
        <path d="M12.012 2c-5.506 0-9.988 4.482-9.988 9.988 0 1.761.459 3.475 1.33 4.989L2 22l5.161-1.353a9.92 9.92 0 004.851 1.258h.004c5.502 0 9.984-4.482 9.984-9.988 0-2.661-1.036-5.162-2.918-7.045A9.91 9.91 0 0012.012 2zm6.657 14.18c-.273.768-1.572 1.402-2.146 1.488-.512.076-1.18.14-3.376-.773-2.809-1.167-4.606-4.026-4.747-4.212-.14-.187-1.139-1.517-1.139-2.894 0-1.377.721-2.054.978-2.333.256-.279.559-.349.745-.349.186 0 .372.001.535.009.17.008.4-.065.628.488.228.553.778 1.905.848 2.046.07.14.116.303.023.489-.092.186-.14.303-.279.465-.14.162-.294.363-.419.488-.139.14-.284.293-.122.572.162.279.721 1.186 1.547 1.919.826.733 1.524.96 1.83 1.099.306.139.484.116.666-.092.182-.209.778-.906.987-1.21.209-.303.418-.256.702-.15.284.106 1.802.85 2.112.998.31.149.517.221.592.349.075.129.075.745-.198 1.513z"/>
      </svg>
    </a>
  );
}
