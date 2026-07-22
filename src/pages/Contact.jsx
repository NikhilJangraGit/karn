import React from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  return (
    <div className="min-h-screen pt-32 pb-20 relative z-10 flex flex-col items-center justify-center text-center">
      <div className="container mx-auto px-6 lg:px-12 w-full">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="max-w-4xl mx-auto"
        >
          <p className="text-[#c5a059] font-sans font-light tracking-[0.4em] uppercase text-[10px] sm:text-xs mb-6">
            Connect
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif leading-tight mb-12 glow-gold px-4">
            Start a Conversation.
          </h1>
          
          <div className="mt-16 md:mt-24 px-4">
            <p className="text-lg sm:text-xl md:text-2xl text-gray-400 mb-12 md:mb-16 font-light leading-relaxed max-w-2xl mx-auto">
              Interested in collaborating, investing, or learning more about our ventures? We are ready to listen.
            </p>
            
            <a href="mailto:karnventures@gmail.com" className="group inline-flex flex-col items-center gap-4 sm:gap-6 text-2xl sm:text-3xl md:text-5xl font-serif text-gradient-gold transition-all duration-700 hover:scale-105 break-all sm:break-normal px-4">
              <span>karnventures@gmail.com</span>
              <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#c5a059] to-transparent opacity-30 group-hover:opacity-100 transition-opacity duration-700"></div>
            </a>
          </div>
        </motion.div>
        
      </div>
    </div>
  );
};

export default Contact;
