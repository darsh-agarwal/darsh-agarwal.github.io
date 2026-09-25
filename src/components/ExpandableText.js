import React, { useId, useState } from 'react';
import './ExpandableText.css';
import './SiteButton.css';

function summarizeFromItems(items) {
  if (!items?.length) return '';
  const first = items[0].replace(/\s+/g, ' ').trim();
  if (first.length <= 120) return first;
  const cut = first.slice(0, 117);
  const lastSpace = cut.lastIndexOf(' ');
  return `${lastSpace > 80 ? cut.slice(0, lastSpace) : cut}…`;
}

const ExpandableText = ({
  items,
  summary,
  className = '',
  expandLabel = 'Show details',
  collapseLabel = 'Hide details',
  keepSummaryWhenExpanded = false,
}) => {
  const [expanded, setExpanded] = useState(false);
  const controlId = useId();

  if (!items?.length) return null;

  const line = summary || summarizeFromItems(items);

  return (
    <div className={`expandable-text ${className}`.trim()}>
      {(!expanded || keepSummaryWhenExpanded) && (
        <p className="expandable-text-summary">{line}</p>
      )}
      {expanded && (
        <ul id={controlId} className="expandable-text-list">
          {items.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      )}
      <button
        type="button"
        className="expandable-text-toggle"
        aria-expanded={expanded}
        aria-controls={controlId}
        onClick={() => setExpanded((value) => !value)}
      >
        {expanded ? collapseLabel : expandLabel}
      </button>
    </div>
  );
};

export default ExpandableText;
