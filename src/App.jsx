import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar, Footer } from './components/Shared';
import Home from './pages/Home';
import About from './pages/About';
import Brands from './pages/Brands';
import Contact from './pages/Contact';
import { CinematicEffects } from './components/Effects';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-black font-sans text-white relative">
        <CinematicEffects />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/brands" element={<Brands />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
