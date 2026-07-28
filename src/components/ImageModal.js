// ImageModal.js
import React from 'react';
import './ImageModal.css';

const ImageModal = ({ image, closeModal, onShare }) => {
  return (
    <div className="image-modal">
      <div className="image-modal-content">
        <img src={image.src} alt={image.caption} />
        <p>{image.caption}</p>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center', color: '#666' }}>
          <span>{image.date}</span>
          <span>{(image.views || 0)} views</span>
          <button className="download-btn" onClick={(e) => { e.stopPropagation(); onShare?.(image); }}>Share</button>
        </div>
        <a href={image.src} download className="download-btn">Download</a>
        <button onClick={closeModal} className="close-btn">Close</button>
      </div>
    </div>
  );
};

export default ImageModal;