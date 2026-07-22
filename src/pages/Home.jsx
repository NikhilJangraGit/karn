import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-[100dvh] flex flex-col justify-center relative z-10 overflow-hidden pt-32 pb-24 md:pb-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12 flex flex-col items-center text-center">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.98, filter: 'blur(5px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="max-w-5xl w-full"
        >
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.5 }}
            className="text-[#c5a059] font-sans font-light tracking-[0.3em] sm:tracking-[0.4em] uppercase text-[9px] sm:text-[10px] md:text-xs mb-8 md:mb-12"
          >
            Venture Architecture
          </motion.p>
          
          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-serif leading-tight mb-8 md:mb-12 glow-gold px-2 sm:px-4">
            Dream Big.<br/>
            <span className="text-gradient-gold italic font-light">Build Bigger.</span>
          </h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 1 }}
            className="text-sm sm:text-base md:text-xl text-gray-400 font-light leading-relaxed max-w-2xl mx-auto mb-12 sm:mb-16 px-4"
          >
            We empower visionaries to scale innovative businesses across education, tech, real estate, and consumer products. We don't just invest; we architect the future.
          </motion.p>

          {/* Quick Metrics Section */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, delay: 1.5 }}
            className="flex flex-col sm:flex-row flex-wrap justify-center gap-8 sm:gap-12 md:gap-24 mb-12 sm:mb-16 border-t border-b border-[#c5a059]/20 py-8 mx-auto max-w-4xl w-full"
          >
            <div className="flex flex-col items-center">
              <span className="text-2xl sm:text-3xl md:text-4xl font-serif text-white mb-2">05</span>
              <span className="text-[#c5a059] text-[9px] sm:text-[10px] uppercase tracking-[0.2em] font-sans">Power Brands</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-2xl sm:text-3xl md:text-4xl font-serif text-white mb-2">10k+</span>
              <span className="text-[#c5a059] text-[9px] sm:text-[10px] uppercase tracking-[0.2em] font-sans">Clients Served</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-2xl sm:text-3xl md:text-4xl font-serif text-white mb-2">Pan India</span>
              <span className="text-[#c5a059] text-[9px] sm:text-[10px] uppercase tracking-[0.2em] font-sans">Presence</span>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 2 }}
          >
            <Link to="/brands" className="group relative inline-flex items-center justify-center px-8 sm:px-10 py-3 sm:py-4 overflow-hidden rounded-full cinematic-border cinematic-border-hover transition-all duration-700 bg-black/50 backdrop-blur-sm">
              <span className="relative z-10 text-[#c5a059] font-sans font-light uppercase tracking-[0.2em] text-[10px] sm:text-xs transition-colors duration-500 group-hover:text-white">
                Explore Ecosystem
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#e3c78a] via-[#c5a059] to-[#b08d4c] opacity-0 group-hover:opacity-20 transition-opacity duration-700"></div>
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Animated Brand Ticker */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, delay: 2.5 }}
        className="absolute bottom-6 md:bottom-10 w-full overflow-hidden flex whitespace-nowrap opacity-30 md:opacity-40 hover:opacity-100 transition-opacity duration-500"
      >
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
          className="flex items-center gap-12 md:gap-16 text-gray-500 font-sans text-[10px] md:text-xs tracking-[0.3em] md:tracking-[0.4em] uppercase pl-12"
        >
          <span>Promogex</span>
          <span className="w-1 h-1 rounded-full bg-[#c5a059]"></span>
          <span>Estate Studio</span>
          <span className="w-1 h-1 rounded-full bg-[#c5a059]"></span>
          <span>Plotyards</span>
          <span className="w-1 h-1 rounded-full bg-[#c5a059]"></span>
          <span>Promohomex</span>
          <span className="w-1 h-1 rounded-full bg-[#c5a059]"></span>
          <span>Dulaari</span>
          <span className="w-1 h-1 rounded-full bg-[#c5a059]"></span>
          <span>Promogex</span>
          <span className="w-1 h-1 rounded-full bg-[#c5a059]"></span>
          <span>Estate Studio</span>
          <span className="w-1 h-1 rounded-full bg-[#c5a059]"></span>
          <span>Plotyards</span>
          <span className="w-1 h-1 rounded-full bg-[#c5a059]"></span>
          <span>Promohomex</span>
          <span className="w-1 h-1 rounded-full bg-[#c5a059]"></span>
          <span>Dulaari</span>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Home;
