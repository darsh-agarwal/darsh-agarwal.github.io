// App.js
import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import DotBackground from './components/DotBackground';
import Header from './components/Header';
import Home from './pages/Home';
import Blog from './pages/Blog';
import Creative from './pages/Creative';
import './App.css';

function App() {
  return (
    <Router>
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
    </Router>
  );
}

export default App;
