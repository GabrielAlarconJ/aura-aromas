import './PresentationModal.css';

export default function PresentationModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-window">
        {/* Header ("techo") */}
        <div className="modal-header">
          <h2 className="modal-title">Bienvenido a Aura Aromas</h2>
          <button className="modal-close-btn" onClick={onClose} aria-label="Cerrar presentación">
            <div className="modal-close-circle">
              <span className="modal-close-x">&times;</span>
            </div>
          </button>
        </div>
        {/* Body (light square, empty for video) */}
        <div className="modal-body">
          <div className="video-placeholder">
            {/* Vacío de momento para el futuro video de Youtube */}
          </div>
        </div>
      </div>
    </div>
  );
}
