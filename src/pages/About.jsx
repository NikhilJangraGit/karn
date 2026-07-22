import React from 'react';
import { motion } from 'framer-motion';
import { Compass, ShieldCheck } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen pt-32 pb-24 relative z-10 flex flex-col items-center">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12 w-full max-w-6xl">
        
        {/* Main Hero Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="max-w-4xl mx-auto text-center mb-20"
        >
          <p className="text-[#c5a059] font-sans font-light tracking-[0.4em] uppercase text-[9px] sm:text-[10px] md:text-xs mb-4 sm:mb-6">
            About Karn Ventures
          </p>
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-serif leading-tight glow-gold px-2 mb-8">
            Building Businesses That <br className="hidden sm:block"/>
            <span className="text-gradient-gold italic font-light">Solve Real Problems</span>
          </h1>
          
          <div className="space-y-6 text-gray-300 font-light text-base sm:text-lg md:text-xl leading-relaxed text-left sm:text-center max-w-3xl mx-auto">
            <p>
              Karn Ventures is a venture-building company focused on creating innovative brands that solve real-world problems through technology, education, marketing, and consumer businesses. Every brand under Karn Ventures is built with a clear purpose—to identify market gaps, develop practical solutions, and create meaningful opportunities for people and businesses.
            </p>
            <p className="text-gray-400">
              Rather than simply discussing problems, we believe in building solutions that make a measurable impact. Our ecosystem brings together ventures across AI learning, real estate, digital marketing, construction technology, and consumer products, all working towards one common vision: creating value, generating employment, and improving everyday experiences.
            </p>
          </div>
        </motion.div>
        
        {/* Mission & Vision Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-28">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 1 }}
            className="cinematic-border p-8 sm:p-10 bg-white/[0.02] backdrop-blur-md rounded-2xl relative overflow-hidden group hover:border-[#c5a059]/50 transition-colors duration-500"
          >
            <div className="w-12 h-12 rounded-full border border-[#c5a059]/30 flex items-center justify-center text-[#c5a059] mb-6">
              <Compass size={24} strokeWidth={1.5} />
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif mb-4 text-[#c5a059]">Our Mission</h2>
            <p className="text-gray-300 font-light text-base sm:text-lg leading-relaxed">
              To build purpose-driven brands that solve real-world problems, empower people with opportunities, and create lasting value through innovation, technology, and entrepreneurship.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 1, delay: 0.2 }}
            className="cinematic-border p-8 sm:p-10 bg-white/[0.02] backdrop-blur-md rounded-2xl relative overflow-hidden group hover:border-[#c5a059]/50 transition-colors duration-500"
          >
            <div className="w-12 h-12 rounded-full border border-[#c5a059]/30 flex items-center justify-center text-[#c5a059] mb-6">
              <ShieldCheck size={24} strokeWidth={1.5} />
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif mb-4 text-[#c5a059]">Our Vision</h2>
            <p className="text-gray-300 font-light text-base sm:text-lg leading-relaxed">
              To establish Karn Ventures as one of India’s most trusted venture-building companies by creating impactful businesses that improve industries, generate employment, and contribute to the nation’s growth.
            </p>
          </motion.div>
        </div>

        {/* Leadership Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-16 text-center"
        >
          <p className="text-[#c5a059] font-sans font-light tracking-[0.4em] uppercase text-[9px] sm:text-[10px] md:text-xs mb-4">
            Leadership & Strategy
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-white glow-gold">
            Guided by <span className="text-gradient-gold italic">Visionaries</span>
          </h2>
        </motion.div>

        <div className="space-y-12 md:space-y-16">
          {/* Dr. Ramesh Kumar Lal */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 1.2 }}
            className="cinematic-border p-8 sm:p-12 bg-[#060606] backdrop-blur-md rounded-3xl relative overflow-hidden hover:border-[#c5a059]/40 transition-all duration-700"
          >
            <div className="flex flex-col md:flex-row gap-8 items-center md:items-start text-center md:text-left">
              <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-2xl overflow-hidden border border-[#c5a059]/40 shrink-0 bg-black/60 shadow-2xl">
                <img 
                  src="/Dr. Ramesh Kumar Lal.PNG" 
                  alt="Dr. Ramesh Kumar Lal" 
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="flex-1">
                <div className="mb-6">
                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-serif text-white mb-1">Dr. Ramesh Kumar Lal</h3>
                  <p className="text-[#c5a059] font-sans font-light tracking-[0.2em] uppercase text-xs">Chairman</p>
                </div>
                <div className="space-y-4 text-gray-300 font-light text-base sm:text-lg leading-relaxed">
                  <p>
                    Dr. Ramesh Kumar Lal brings over 35 years of professional medical experience and serves as the Chairman of Karn Ventures. His philosophy has shaped the foundation of the company: great businesses are built by solving real problems, not merely talking about them.
                  </p>
                  <p className="text-gray-400">
                    His vision is to establish Karn Ventures as a trusted organization that develops purpose-driven brands capable of delivering practical solutions, creating long-term value, and positively impacting society.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Rishabh Raj */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 1.2 }}
            className="cinematic-border p-8 sm:p-12 bg-[#060606] backdrop-blur-md rounded-3xl relative overflow-hidden hover:border-[#c5a059]/40 transition-all duration-700"
          >
            <div className="flex flex-col md:flex-row gap-8 items-center md:items-start text-center md:text-left">
              <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-2xl overflow-hidden border border-[#c5a059]/40 shrink-0 bg-black/60 shadow-2xl">
                <img 
                  src="/rishabh raj.PNG" 
                  alt="Rishabh Raj" 
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="flex-1">
                <div className="mb-6">
                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-serif text-white mb-1">Rishabh Raj</h3>
                  <p className="text-[#c5a059] font-sans font-light tracking-[0.2em] uppercase text-xs">Founder & CEO</p>
                </div>
                <div className="space-y-4 text-gray-300 font-light text-base sm:text-lg leading-relaxed">
                  <p>
                    Rishabh Raj is the Founder and Chief Executive Officer of Karn Ventures, leading the vision, strategy, and execution of every venture within the ecosystem.
                  </p>
                  <p className="text-gray-400">
                    A lawyer by profession, he entered the real estate industry in September 2022, where he gained first-hand insight into market challenges, operational inefficiencies, and customer pain points. These experiences inspired the creation of multiple specialized brands under Karn Ventures to address gaps within the industry.
                  </p>
                  <p className="text-gray-400">
                    With a strong background in Digital Marketing and Performance Marketing since 2015, Rishabh has extensive experience in branding, customer acquisition, content strategy, and business growth.
                  </p>
                  <p className="text-gray-400">
                    He also spent four years in the education industry, where he successfully operated his own training institute. This experience gave him deep insights into professional skill development, career-focused education, and talent creation—knowledge that now drives the vision behind Promogex’s Learn & Earn ecosystem.
                  </p>
                  <p className="text-gray-300 pt-2 border-t border-white/5">
                    Every brand within Karn Ventures reflects his practical experience across multiple industries and is supervised with a long-term focus on innovation, scalability, and solving genuine market problems.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </div>
  );
};

export default About;
