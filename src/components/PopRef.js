import React, { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import './PopRef.css';

const VIEWPORT_MARGIN = 12;
const TRIGGER_GAP = 10;

const PopRef = ({ children, card, variant = 'default', href, external }) => {
  const [pinned, setPinned] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [pos, setPos] = useState(null);
  const wrapRef = useRef(null);
  const cardRef = useRef(null);
  const cardId = useId();

  const visible = pinned || hovered;

  // The card is fixed-positioned rather than absolute: anchored to an inline
  // word it would otherwise hang off a narrow viewport and widen the page.
  // Fixed elements never contribute to document overflow, so we can place it
  // against the viewport without the layout feeding back into itself.
  const place = useCallback(() => {
    const wrap = wrapRef.current;
    const el = cardRef.current;
    if (!wrap || !el) return;

    const trigger = wrap.querySelector('.pop-trigger') || wrap;
    const rect = trigger.getBoundingClientRect();
    const width = el.offsetWidth;
    const height = el.offsetHeight;
    const vw = window.visualViewport?.width ?? document.documentElement.clientWidth;
    const vh = window.visualViewport?.height ?? document.documentElement.clientHeight;

    // The anchor scrolled out of view — there is nothing left to point at.
    if (rect.bottom < 0 || rect.top > vh) {
      setPinned(false);
      setHovered(false);
      return;
    }

    const left = Math.max(
      VIEWPORT_MARGIN,
      Math.min(rect.left + rect.width / 2 - width / 2, vw - width - VIEWPORT_MARGIN)
    );

    // Prefer above the word; drop below when there is no room up top.
    let top = rect.top - height - TRIGGER_GAP;
    if (top < VIEWPORT_MARGIN) top = rect.bottom + TRIGGER_GAP;
    // Unconditional guarantee that the card stays on screen.
    top = Math.max(VIEWPORT_MARGIN, Math.min(top, vh - height - VIEWPORT_MARGIN));

    setPos({ left: Math.round(left), top: Math.round(top) });
  }, []);

  useLayoutEffect(() => {
    if (visible) place();
  }, [visible, place]);

  useEffect(() => {
    if (!visible) return undefined;
    const reposition = () => place();
    window.addEventListener('scroll', reposition, true);
    window.addEventListener('resize', reposition);
    return () => {
      window.removeEventListener('scroll', reposition, true);
      window.removeEventListener('resize', reposition);
    };
  }, [visible, place]);

  const triggerProps = {
    className: 'pop-trigger',
    'aria-expanded': visible,
    'aria-describedby': cardId,
    onClick: () => setPinned((value) => !value),
    onFocus: () => setHovered(true),
    onBlur: (event) => {
      if (!event.currentTarget.parentElement?.contains(event.relatedTarget)) {
        setPinned(false);
        setHovered(false);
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
        setPinned((value) => !value);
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
    <span
      ref={wrapRef}
      className={`pop-wrap pop-wrap--${variant}${visible ? ' pop-wrap--open' : ''}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {trigger}
      <span
        id={cardId}
        ref={cardRef}
        className="ref-card"
        role="tooltip"
        style={pos ? { left: `${pos.left}px`, top: `${pos.top}px` } : undefined}
      >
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
