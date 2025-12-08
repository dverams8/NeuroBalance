import React, { ChangeEvent, FC } from 'react';
import '../CSS/ModalNota.css';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  nota: string;
  setNota: (value: string) => void;
}

const ModalNota: FC<ModalProps> = ({ isOpen, onClose, nota, setNota }) => {
  if (!isOpen) return null;

  const handleTextChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setNota(e.target.value);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button className="close-btn" onClick={onClose} aria-label="Cerrar">X</button>
        <h2 className="modal-title">Anotación</h2>
        
        <textarea
          className="modal-textarea"
          placeholder="Contenido de la Nota ..."
          value={nota}
          onChange={handleTextChange}
        />

        <button className="save-note-btn" onClick={onClose}>
          <span className="icon-download">📥</span> Guardar Anotación
        </button>
      </div>
    </div>
  );
};

export default ModalNota;