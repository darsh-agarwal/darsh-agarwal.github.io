import React from 'react';
import { withBasePath } from '../utils/sitePaths';
import './HaikuGrid.css';

const HaikuGrid = ({ haikus, onSelect }) => {
  return (
    <div className="haiku-grid">
      {haikus.map((haiku) => (
        <button
          key={haiku.id}
          type="button"
          className="haiku-card"
          onClick={() => onSelect(haiku)}
          aria-label={haiku.caption.replace(/\n/g, ', ')}
        >
          <div className="haiku-card-image-wrap">
            <img src={withBasePath(haiku.src)} alt="" loading="lazy" />
          </div>
        </button>
      ))}
    </div>
  );
};

export default HaikuGrid;
