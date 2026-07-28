// App.js
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import DotBackground from './components/DotBackground';
import Header from './components/Header';
import About from './pages/About';
import MyWork from './pages/MyWork';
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
          <Route path="/" element={<About />} />
          <Route path="/my-work" element={<MyWork />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/creative" element={<Creative />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
