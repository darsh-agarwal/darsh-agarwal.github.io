import React, { useEffect, useMemo, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { FiCalendar, FiClock, FiShare2 } from 'react-icons/fi';
import { useLocation, useNavigate } from 'react-router-dom';
import Toast from '../components/Toast';
import { withBasePath } from '../utils/sitePaths';
import { stripFrontmatter } from '../utils/frontmatter';
import { readingTimeFromText } from '../utils/readTime';
import './Blog.css';
import '../components/SiteButton.css';
import '../components/ActionButton.css';

function formatBlogDate(dateStr) {
  const date = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

const BlogMeta = ({ date, readTime }) => (
  <div className="site-meta">
    <span className="site-meta-item">
      <FiCalendar aria-hidden="true" />
      {formatBlogDate(date)}
    </span>
    {readTime && (
      <>
        <span className="site-meta-sep" aria-hidden="true">
          ·
        </span>
        <span className="site-meta-item">
          <FiClock aria-hidden="true" />
          {readTime}
        </span>
      </>
    )}
  </div>
);

const BlogShareButton = ({ onClick }) => (
  <button
    type="button"
    className="site-btn--icon blog-share-icon"
    aria-label="Share post"
    title="Share"
    onClick={onClick}
  >
    <FiShare2 aria-hidden="true" />
  </button>
);

const Blog = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [openSlug, setOpenSlug] = useState(null);
  const [markdownCache, setMarkdownCache] = useState({});
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState('');

  const openEntry = useMemo(
    () => entries.find((entry) => entry.slug === openSlug) || null,
    [entries, openSlug]
  );

  useEffect(() => {
    setLoading(true);
    fetch(withBasePath('/blog-manifest.json'))
      .then((response) => (response.ok ? response.json() : []))
      .then((posts) => {
        const withMeta = posts.map((post) => ({
          ...post,
          // The static share page (see generate-blog-manifest.mjs), so link previews show this post.
          shareUrl: `${window.location.origin}${withBasePath(`/blog/${encodeURIComponent(post.slug)}/`)}`,
        }));
        setEntries(withMeta);
      })
      .catch(() => setEntries([]))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!openEntry || markdownCache[openEntry.path]) return;

    fetch(withBasePath(openEntry.path))
      .then((response) => (response.ok ? response.text() : '# Coming soon'))
      .then((text) => {
        const body = stripFrontmatter(text);
        setMarkdownCache((cache) => ({
          ...cache,
          [openEntry.path]: body,
        }));
        const readTime = readingTimeFromText(body);
        if (readTime) {
          setEntries((prev) =>
            prev.map((entry) =>
              entry.slug === openEntry.slug ? { ...entry, readTime } : entry
            )
          );
        }
      })
      .catch(() => {
        setMarkdownCache((cache) => ({
          ...cache,
          [openEntry.path]: '# Coming soon',
        }));
      });
  }, [openEntry, markdownCache]);

  useEffect(() => {
    if (!entries.length) return;
    const params = new URLSearchParams(location.search);
    const slug = params.get('post');
    if (!slug) {
      setOpenSlug(null);
      return;
    }
    if (entries.some((entry) => entry.slug === slug)) {
      setOpenSlug(slug);
    }
  }, [entries, location.search]);

  const openPost = (slug) => {
    setOpenSlug(slug);
    navigate(`/blog?post=${encodeURIComponent(slug)}`);
  };

  const closePost = () => {
    setOpenSlug(null);
    navigate('/blog', { replace: true });
  };

  const handleShare = async (entry, event) => {
    event?.stopPropagation();
    const url = entry.shareUrl || (typeof window !== 'undefined' ? window.location.href : '');
    if (navigator.share) {
      navigator.share({ title: entry.title, text: entry.title, url }).catch(() => {});
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      setToast('Link copied to clipboard');
    } catch {
      setToast('Could not copy link');
    }
  };

  if (loading) {
    return <div className="blog-page">Loading posts...</div>;
  }

  if (!entries.length) {
    return (
      <div className="blog-page">
        <h1 className="blog-page-title">Blog</h1>
        <p className="blog-page-subtitle">Technology, trivia, and everything in between.</p>
        <p className="blog-empty">Nothing published yet — the first posts are on their way.</p>
      </div>
    );
  }

  if (openEntry) {
    return (
      <div className="blog-page">
        <article className="blog-post">
          <button type="button" className="blog-back" onClick={closePost}>
            ← All posts
          </button>
          <h1 className="blog-post-title">{openEntry.title}</h1>
          <div className="blog-post-meta">
            <BlogMeta date={openEntry.date} readTime={openEntry.readTime} />
            <BlogShareButton onClick={(e) => handleShare(openEntry, e)} />
          </div>
          <div className="blog-markdown">
            <ReactMarkdown>{markdownCache[openEntry.path] || 'Loading...'}</ReactMarkdown>
          </div>
        </article>
        <Toast message={toast} onDone={() => setToast('')} />
      </div>
    );
  }

  return (
    <div className="blog-page">
      <h1 className="blog-page-title">Blog</h1>
      <p className="blog-page-subtitle">Technology, trivia, and everything in between.</p>
      <ul className="blog-index">
        {entries.map((entry) => (
          <li key={entry.slug}>
            <div
              className="blog-index-item"
              role="button"
              tabIndex={0}
              onClick={() => openPost(entry.slug)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openPost(entry.slug);
                }
              }}
            >
              <h3 className="blog-index-title">{entry.title}</h3>
              <div className="blog-index-meta">
                <BlogMeta date={entry.date} readTime={entry.readTime} />
                <BlogShareButton onClick={(e) => handleShare(entry, e)} />
              </div>
              {entry.excerpt && <p className="blog-excerpt">{entry.excerpt}</p>}
            </div>
          </li>
        ))}
      </ul>
      <Toast message={toast} onDone={() => setToast('')} />
    </div>
  );
};

export default Blog;
