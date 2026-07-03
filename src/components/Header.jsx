import { siteData } from '../content.js';
import './Header.css';

export default function Header({ currentPage, setPage, openModal }) {
  const handleLogoClick = () => {
    setPage('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLinkClick = (e, id) => {
    if (currentPage !== 'home' && (id === 'products' || id === 'value')) {
      // If we are on corporate page but click home links, go home first, then scroll
      e.preventDefault();
      setPage('home');
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  return (
    <header className="header bg-secondary">
      <div className="container header-container">
        <div className="logo" onClick={handleLogoClick}>
          <img src={siteData.brand.logoSymbol} alt="Aura Aromas Logo" className="logo-img" />
          <span className="logo-text">AURA</span>
        </div>
        <nav className="nav">
          {currentPage === 'home' ? (
            <>
              <a href="#products" onClick={(e) => handleLinkClick(e, 'products')} className="nav-link">Productos</a>
              <a href="#value" onClick={(e) => handleLinkClick(e, 'value')} className="nav-link">Propuesta</a>
              <button onClick={openModal} className="nav-link nav-link-btn-reset">
                Presentación
              </button>
              <button onClick={() => setPage('corporate')} className="btn btn-primary nav-btn">
                Aura Corporativo
              </button>
            </>
          ) : currentPage === 'corporate' ? (
            <>
              <a href="#services" className="nav-link">Servicios</a>
              <a href="#essence" className="nav-link">Esencia</a>
              <button onClick={() => setPage('home')} className="btn btn-primary nav-btn">
                Volver al Inicio
              </button>
            </>
          ) : (
            <>
              <button 
                onClick={() => { 
                  setPage('home'); 
                  setTimeout(() => { 
                    const el = document.getElementById('products');
                    if (el) el.scrollIntoView({ behavior: 'smooth' }); 
                  }, 100); 
                }} 
                className="nav-link-btn-reset"
              >
                Productos
              </button>
              <button 
                onClick={() => setPage('corporate')} 
                className="nav-link-btn-reset"
              >
                Aura Corporativo
              </button>
              <button onClick={() => setPage('home')} className="btn btn-primary nav-btn">
                Volver al Inicio
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
