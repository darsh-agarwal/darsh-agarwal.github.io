// App.js
import React, { useEffect, useRef } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import DotBackground from './components/DotBackground';
import Header from './components/Header';
import Home from './pages/Home';
import Blog from './pages/Blog';
import Creative from './pages/Creative';
import { person } from './data/profile';
import './App.css';

// Date of the last commit, stamped in by the build script (unset under `npm start`).
const lastUpdated = process.env.REACT_APP_LAST_UPDATED;

// GoatCounter counts the first page view itself (see public/index.html); this
// counts each in-app route change after that, e.g. opening a blog post.
function PageViews() {
  const { pathname, search } = useLocation();
  const firstView = useRef(true);

  useEffect(() => {
    if (firstView.current) {
      firstView.current = false;
      return;
    }
    window.goatcounter?.count?.();
  }, [pathname, search]);

  return null;
}

function App() {
  return (
    <Router>
      <PageViews />
      <DotBackground />
      <Header />
      <div className="app-content">
        <Routes>
          {/* Home is one page; these routes land on a section of it. */}
          <Route path="/" element={<Home />} />
          <Route path="/news" element={<Home />} />
          <Route path="/experience" element={<Home />} />
          <Route path="/work" element={<Home />} />
          {/* Old standalone route, kept so existing links don't break. */}
          <Route path="/my-work" element={<Navigate to="/work" replace />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/creative" element={<Creative />} />
        </Routes>
      </div>
      <footer className="site-footer">
        © {lastUpdated ? lastUpdated.slice(0, 4) : new Date().getFullYear()} {person.name}
        {lastUpdated && (
          <>
            {' · '}Last updated{' '}
            {new Date(`${lastUpdated}T00:00:00`).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            })}
          </>
        )}
      </footer>
    </Router>
  );
}

export default App;
