import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiChevronsDown, FiChevronsUp } from 'react-icons/fi';
import { news } from '../data/news';
import './NewsFeed.css';
import './SiteButton.css';

const VISIBLE_COUNT = 5;

const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

// Accepts 'YYYY', 'YYYY-MM' or 'YYYY-MM-DD' so entries can be as precise as they need to be.
function formatNewsDate(value) {
  const [year, month, day] = String(value || '').trim().split('-');
  if (!year) return '';
  const monthLabel = MONTHS[Number(month) - 1];
  if (!monthLabel) return year;
  if (!day) return `${monthLabel} ${year}`;
  return `${monthLabel} ${Number(day)}, ${year}`;
}

// Less precise dates sort to the end of their period, so '2025' lands after '2025-06'.
function sortKey(value) {
  const [year = '0000', month = '12', day = '31'] = String(value || '').trim().split('-');
  return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
}

const isExternal = (href) => /^(https?:|mailto:|tel:)/i.test(href);

const NewsText = ({ item }) => {
  if (!item.href) return <span className="news-text">{item.text}</span>;

  if (isExternal(item.href)) {
    return (
      <a className="news-text news-link" href={item.href} target="_blank" rel="noopener noreferrer">
        {item.text}
      </a>
    );
  }

  return (
    <Link className="news-text news-link" to={item.href}>
      {item.text}
    </Link>
  );
};

const NewsFeed = () => {
  const [expanded, setExpanded] = useState(false);

  const sorted = useMemo(
    () => [...news].sort((a, b) => sortKey(b.date).localeCompare(sortKey(a.date))),
    []
  );

  if (!sorted.length) return null;

  const visible = expanded ? sorted : sorted.slice(0, VISIBLE_COUNT);
  const hasMore = sorted.length > VISIBLE_COUNT;

  return (
    <section className="news" aria-labelledby="news-heading">
      <h1 id="news-heading">News</h1>
      <ol className="news-list">
        {visible.map((item) => (
          <li className="news-item" key={item.id}>
            <time className="news-date" dateTime={item.date}>
              {formatNewsDate(item.date)}
            </time>
            <span className="news-rail" aria-hidden="true">
              <span className="news-dot" />
            </span>
            <div className="news-body">
              {item.tag && <span className="news-tag">({item.tag})</span>}
              <NewsText item={item} />
            </div>
          </li>
        ))}
      </ol>

      {hasMore && (
        <button
          type="button"
          className="chevron-toggle news-toggle"
          aria-expanded={expanded}
          aria-label={expanded ? 'Show less news' : `Show ${sorted.length - VISIBLE_COUNT} earlier news items`}
          title={expanded ? 'Show less' : `${sorted.length - VISIBLE_COUNT} earlier`}
          onClick={() => setExpanded((open) => !open)}
        >
          {expanded ? <FiChevronsUp aria-hidden="true" /> : <FiChevronsDown aria-hidden="true" />}
        </button>
      )}
    </section>
  );
};

export default NewsFeed;
