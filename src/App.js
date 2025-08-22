import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/home';
import Search from './pages/search';
import Lawyers from './pages/lawyers';
import Service from './pages/Service'; // ✅ Import your new Service page

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<Search />} />
        <Route path="/lawyers" element={<Lawyers />} />
        <Route path="/service" element={<Service />} /> {/* ✅ Add Service route */}
      </Routes>
    </Router>
  );
}

export default App;
