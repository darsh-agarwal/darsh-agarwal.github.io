// ImageGrid.js
import React from 'react';
import { withBasePath } from '../utils/sitePaths';
import './ImageGrid.css';

const ImageGrid = ({ images, setSelectedImage, onShare }) => {
  return (
    <div className="image-grid">
      {images.map((image) => (
        <div key={image.id} className="image-item" onClick={() => setSelectedImage(image)}>
          <img
            src={image.src.startsWith('/creative/') ? (localStorage.getItem(`file:${image.src}`) || withBasePath(image.src)) : withBasePath(image.src)}
            alt={image.caption}
          />
          <div className="image-overlay">
            <div className="overlay-top">
              <span className="image-date">{image.date}</span>
              <span className="image-views">{image.views || 0} views</span>
            </div>
            <div className="overlay-bottom">
              <span className="image-caption">{image.caption}</span>
              <button className="image-share" onClick={(e) => { e.stopPropagation(); onShare?.(image); }}>Share</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ImageGrid;