import React, { useEffect } from 'react';
import { withBasePath } from '../utils/sitePaths';
import './HaikuModal.css';

const HaikuModal = ({ haiku, onClose }) => {
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  if (!haiku) return null;

  const imageUrl = withBasePath(haiku.src);

  return (
    <div className="haiku-modal-backdrop" onClick={onClose} role="presentation">
      <div
        className="haiku-modal"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={haiku.caption.replace(/\n/g, ', ')}
      >
        <button type="button" className="haiku-modal-close" onClick={onClose} aria-label="Close">
          ×
        </button>
        <img className="haiku-modal-image" src={imageUrl} alt="" />
        {haiku.date && <p className="haiku-modal-date">{haiku.date}</p>}
      </div>
    </div>
  );
};

export default HaikuModal;
