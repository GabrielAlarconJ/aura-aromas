import { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import PresentationModal from './components/PresentationModal';
import Home from './pages/Home';
import Corporate from './pages/Corporate';
import ProductDetail from './pages/ProductDetail';

function App() {
  const [page, setPage] = useState('home');
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [page]);

  useEffect(() => {
    const presented = localStorage.getItem('aura_presented');
    if (!presented) {
      setShowModal(true);
    }
  }, []);

  const closeModal = () => {
    setShowModal(false);
    localStorage.setItem('aura_presented', 'true');
  };

  return (
    <>
      <Header currentPage={page} setPage={setPage} openModal={() => setShowModal(true)} />
      <main>
        {page === 'home' ? (
          <Home setPage={setPage} />
        ) : page === 'corporate' ? (
          <Corporate setPage={setPage} />
        ) : (
          <ProductDetail />
        )}
      </main>
      <Footer />
      <FloatingWhatsApp />
      <PresentationModal isOpen={showModal} onClose={closeModal} />
    </>
  );
}

export default App;
