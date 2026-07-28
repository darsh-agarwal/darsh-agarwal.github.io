import React, { useId, useState } from 'react';
import './PopRef.css';

const PopRef = ({ children, card, variant = 'default', href, external }) => {
  const [open, setOpen] = useState(false);
  const cardId = useId();

  const triggerProps = {
    className: 'pop-trigger',
    'aria-expanded': open,
    'aria-describedby': cardId,
    onClick: () => setOpen((value) => !value),
    onBlur: (event) => {
      if (!event.currentTarget.parentElement?.contains(event.relatedTarget)) {
        setOpen(false);
      }
    },
  };

  const trigger = href ? (
    <a
      {...triggerProps}
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      onClick={(event) => {
        event.preventDefault();
        setOpen((value) => !value);
      }}
    >
      {children}
    </a>
  ) : (
    <button type="button" {...triggerProps}>
      {children}
    </button>
  );

  return (
    <span className={`pop-wrap pop-wrap--${variant}${open ? ' pop-wrap--open' : ''}`}>
      {trigger}
      <span id={cardId} className="ref-card" role="tooltip">
        {card}
        {href && external && (
          <a className="ref-card-link" href={href} target="_blank" rel="noopener noreferrer">
            Listen →
          </a>
        )}
      </span>
    </span>
  );
};

export default PopRef;
