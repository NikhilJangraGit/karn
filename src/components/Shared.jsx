import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export const Logo = ({ className = "" }) => {
  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      <span className="font-serif text-[2.5em] leading-none tracking-widest text-gradient-gold pb-1 glow-gold">
        KARN
      </span>
      <div className="flex items-center gap-3 mt-1 w-full max-w-[90%]">
        <div className="h-[1px] flex-grow bg-gradient-to-r from-transparent to-[#c5a059]"></div>
        <span className="font-sans text-[0.6em] font-light tracking-[0.5em] text-[#c5a059] uppercase">
          VENTURES
        </span>
        <div className="h-[1px] flex-grow bg-gradient-to-l from-transparent to-[#c5a059]"></div>
      </div>
    </div>
  );
};

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Brands', path: '/brands' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <motion.nav 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
      className={`fixed w-full z-50 transition-all duration-700 ${scrolled ? 'bg-black/90 backdrop-blur-xl py-4 border-b border-[#c5a059]/20' : 'bg-transparent py-6 md:py-8 border-transparent'}`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-12 flex justify-between items-center">
        <Link to="/" className="flex items-center">
          <Logo className="text-[12px] md:text-[16px] hover:scale-105 transition-transform duration-700" />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 lg:gap-12 items-center">
          {links.map((link) => (
            <Link 
              key={link.name} 
              to={link.path} 
              className={`text-[10px] lg:text-xs font-light uppercase tracking-[0.2em] transition-all duration-500
                ${location.pathname === link.path ? 'text-[#c5a059]' : 'text-gray-400 hover:text-white'}`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-[#c5a059] p-2" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} strokeWidth={1} /> : <Menu size={28} strokeWidth={1} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black/95 backdrop-blur-2xl border-b border-[#c5a059]/20 overflow-hidden absolute w-full top-full left-0"
          >
            <div className="flex flex-col px-6 py-8 gap-6 items-center">
              {links.map((link) => (
                <Link 
                  key={link.name} 
                  to={link.path} 
                  onClick={() => setIsOpen(false)}
                  className={`uppercase text-xs font-light tracking-[0.3em] transition-colors py-2
                    ${location.pathname === link.path ? 'text-[#c5a059]' : 'text-gray-400 hover:text-white'}`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export const Footer = () => {
  return (
    <footer className="bg-[#020202] pt-16 md:pt-24 pb-8 md:pb-12 border-t border-[#c5a059]/10 relative z-10 w-full overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 mb-12 md:mb-20">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <Logo className="text-[16px] md:text-[20px] mb-6 md:mb-8" />
            <p className="text-gray-400 font-serif italic text-lg md:text-2xl max-w-sm font-light leading-relaxed">Building Brands.<br/>Creating Opportunities.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 md:gap-12 text-sm pt-2 text-center md:text-left">
            <div className="flex flex-col gap-4">
              <h5 className="text-[#c5a059] font-sans font-light uppercase tracking-[0.2em] mb-2 text-[10px] md:text-xs">Company</h5>
              <Link to="/about" className="text-gray-500 hover:text-white transition-colors duration-300 font-light tracking-wider text-xs md:text-sm">About</Link>
              <Link to="/brands" className="text-gray-500 hover:text-white transition-colors duration-300 font-light tracking-wider text-xs md:text-sm">Brands</Link>
              <Link to="/contact" className="text-gray-500 hover:text-white transition-colors duration-300 font-light tracking-wider text-xs md:text-sm">Careers</Link>
            </div>
            <div className="flex flex-col gap-4">
              <h5 className="text-[#c5a059] font-sans font-light uppercase tracking-[0.2em] mb-2 text-[10px] md:text-xs">Contact</h5>
              <a href="mailto:karnventures@gmail.com" className="text-gray-500 hover:text-white transition-colors duration-300 font-light tracking-wider text-[10px] sm:text-xs md:text-sm break-all">karnventures@gmail.com</a>
            </div>
          </div>
        </div>
        <div className="border-t border-[#c5a059]/10 pt-6 md:pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[8px] md:text-[10px] text-gray-600 font-sans font-light tracking-[0.2em] md:tracking-[0.3em] uppercase text-center w-full">
          <p>© {new Date().getFullYear()} Karn Ventures</p>
          <p>All Rights Reserved</p>
        </div>
      </div>
    </footer>
  );
};
