import React from 'react';
import ExpandableText from './ExpandableText';
import { publications } from '../data/profile';
import './PublicationList.css';
import './ActionButton.css';

const PublicationList = () => {
  const openLink = (url) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="publication-list">
      {publications.map((pub) => (
        <div key={pub.id} className="publication-item">
          <h3>{pub.title}</h3>
          <p className="publication-venue">{pub.venue}</p>
          <div className="action-btn-row">
            {(pub.links || [{ label: 'Paper', url: pub.link }]).map((item) => (
              <button
                key={item.url}
                type="button"
                className="action-btn"
                onClick={() => openLink(item.url)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <ExpandableText items={pub.bullets} summary={pub.summary} />
        </div>
      ))}
    </div>
  );
};

export default PublicationList;
