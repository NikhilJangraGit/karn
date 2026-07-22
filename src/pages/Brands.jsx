import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, CheckCircle2, Layers, Target, Compass } from 'lucide-react';

const Brands = () => {
  const [selectedBrand, setSelectedBrand] = useState(null);

  // Prevent background scrolling when modal is active
  useEffect(() => {
    if (selectedBrand) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedBrand]);

  const brands = [
    {
      id: "promogex",
      name: "Promogex",
      tagline: "Master AI, Work Globally",
      sector: "EdTech & Career Accelerator",
      desc: "Promogex is an AI-powered Learn & Earn platform where students and professionals master in-demand digital skills and access real work opportunities.",
      details: "Promogex is an AI-powered Learn & Earn platform where students and professionals master in-demand digital skills such as Video Editing, Graphic Design, AI Tools, Content Creation, Digital Marketing, and more. After training, learners get access to freelance projects, remote jobs, internships, and full-time career opportunities through the Promogex ecosystem.",
      mission: "Learn Skills. Build Careers. Earn with Confidence.",
      vision: "To build India’s largest AI-powered Learn & Earn ecosystem, connecting skill development directly with real work opportunities.",
      image: "/promogex.png",
      features: [
        "Master In-Demand Skills: Video Editing, Graphic Design & AI Tools",
        "Content Creation & Performance Digital Marketing",
        "Direct Access to Freelance Projects & Remote Jobs",
        "Internships & Full-Time Career Opportunities"
      ],
      impact: "Connecting skill development directly with real work opportunities to empower professionals globally."
    },
    {
      id: "estate-studio",
      name: "Estate Studio",
      tagline: "Real Estate Marketing Venture",
      sector: "PropTech & Performance Marketing",
      desc: "Comprehensive marketing venture helping builders and brokers multiply their growth.",
      details: "Estate Studio redefines real estate marketing by providing end-to-end strategic solutions. From hyper-targeted digital campaigns to immersive 3D property tours, we act as a growth multiplier for prominent builders and independent brokers alike.",
      mission: "Multiply Real Estate Growth Through Precision Marketing.",
      vision: "To become the undisputed performance marketing partner for real estate leaders nationwide.",
      image: "/EstateStudio.png",
      features: [
        "High-Intent Lead Generation Engine",
        "3D Virtual Tours & Immersive Branding",
        "Channel Partner CRM & Growth Analytics",
        "Developer Launch Strategy & Media Buying"
      ],
      impact: "Accelerating inventory velocity and driving real estate sales across prime markets."
    },
    {
      id: "plotyards",
      name: "Plotyards",
      tagline: "Dedicated Plot Marketplace",
      sector: "Land & Real Estate Exchange",
      desc: "Connecting buyers, builders and channel partners seamlessly through powerful technology.",
      details: "Plotyards is a specialized marketplace exclusively for land and plots. By bringing buyers, builders, and channel partners onto a single, transparent digital ecosystem, we streamline the historically complex process of land acquisition and sales.",
      mission: "Transparent, Seamless & Tech-Driven Land Transactions.",
      vision: "To build India's premier digital exchange for verified plot and land acquisitions.",
      image: "/plotyards.png",
      features: [
        "Verified Land Titles & Legal Due Diligence",
        "Direct Buyer-to-Builder Network",
        "Interactive Masterplan Map Previews",
        "Dedicated Channel Partner Portal"
      ],
      impact: "Eliminating friction in land deals and creating India's most trusted plot exchange ecosystem."
    },
    {
      id: "promohomex",
      name: "Promohomex",
      tagline: "Construction Update Platform",
      sector: "ConTech & Transparency Solution",
      desc: "Transparent construction progress tracking ensuring absolute peace of mind for property buyers.",
      details: "Promohomex solves one of the biggest anxiety points in real estate: waiting for construction to finish. Our platform provides real-time, transparent tracking of construction milestones, keeping buyers informed and ensuring builders maintain absolute accountability.",
      mission: "Restoring Complete Buyer Trust in Real Estate Construction.",
      vision: "To make construction progress tracking transparent, verifiable, and stress-free for every property owner.",
      image: "/promohomex.png",
      features: [
        "Real-Time Milestone Tracking",
        "High-Resolution Photo & Video Progress Verification",
        "Automated Buyer Progress Alerts",
        "Builder Project Dashboard & Compliance Tools"
      ],
      impact: "Fostering absolute transparency between developers and home buyers to eliminate project delays and mistrust."
    },
    {
      id: "dulaari",
      name: "Dulaari",
      tagline: "Consumer & Lifestyle Products",
      sector: "D2C & Heritage Goods",
      desc: "Premium Foods, Home Decor & Lifestyle products honoring quality and rich culture.",
      details: "Dulaari is a celebration of rich culture and unparalleled quality. We curate and craft premium foods, exquisite home decor, and lifestyle products that bring a touch of luxury and heritage into everyday living.",
      mission: "Honoring Rich Culture Through Premium Consumer Products.",
      vision: "To elevate authentic Indian heritage and artisanal craftsmanship into a globally cherished luxury lifestyle brand.",
      image: "/dulaari.png",
      features: [
        "Artisanal & Sustainable Sourcing",
        "Authentic Heritage Product Recipes",
        "Eco-Conscious Premium Packaging",
        "Seamless Direct-to-Consumer Distribution"
      ],
      impact: "Bringing authentic cultural heritage and premium craftsmanship into modern households nationwide."
    }
  ];

  return (
    <div className="min-h-screen pt-32 pb-24 relative z-10 flex flex-col items-center">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12 w-full max-w-7xl">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="mb-16 md:mb-24 text-center"
        >
          <p className="text-[#c5a059] font-sans font-light tracking-[0.4em] uppercase text-[9px] sm:text-[10px] md:text-xs mb-4 sm:mb-6">
            The Ecosystem
          </p>
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-serif leading-tight glow-gold px-2">
            Five independent forces. <br className="hidden sm:block"/>
            <span className="text-gradient-gold italic">One unified mission.</span>
          </h1>
        </motion.div>

        {/* Brands List */}
        <div className="flex flex-col gap-16 md:gap-24">
          {brands.map((brand, idx) => (
            <motion.div
              key={brand.id}
              initial={{ opacity: 0, y: 40, filter: 'blur(5px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              onClick={() => setSelectedBrand(brand)}
              className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center group cursor-pointer hover:bg-white/[0.02] p-4 sm:p-8 rounded-3xl transition-colors duration-500"
            >
              <div className={`h-full w-full ${idx % 2 !== 0 ? 'md:order-2' : ''}`}>
                <div className="cinematic-border p-2 sm:p-3 bg-black/60 backdrop-blur-md group-hover:border-[#c5a059]/50 transition-all duration-700 rounded-2xl w-full overflow-hidden shadow-2xl">
                   {/* Browser Mockup Header */}
                   <div className="flex items-center gap-1.5 px-3 py-2 border-b border-white/10 mb-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-500/80"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-green-500/80"></div>
                      <span className="text-[9px] text-gray-500 font-mono ml-2 truncate">https://{brand.name.toLowerCase().replace(/\s+/g, '')}.com</span>
                   </div>

                   <div className="w-full flex items-center justify-center overflow-hidden rounded-xl bg-black/40">
                     <img 
                       src={brand.image} 
                       alt={brand.name} 
                       className="w-full h-auto max-h-[320px] object-contain rounded-xl transform group-hover:scale-[1.02] transition-transform duration-700" 
                       onError={(e) => { e.target.style.display = 'none' }} 
                     />
                     {!brand.image && <h4 className="text-xl sm:text-3xl font-serif font-light text-white uppercase tracking-widest text-center py-12">{brand.name}</h4>}
                   </div>
                </div>
              </div>
              
              <div className={`flex flex-col justify-center text-center md:text-left ${idx % 2 !== 0 ? 'md:order-1 md:items-end md:text-right' : 'md:items-start'}`}>
                <span className="text-[#c5a059] font-sans font-light tracking-[0.2em] uppercase text-[9px] sm:text-[10px] mb-2">{brand.sector}</span>
                <h3 className="text-2xl sm:text-4xl md:text-5xl font-serif mb-2 sm:mb-4 text-white group-hover:text-[#c5a059] transition-colors duration-500">{brand.name}</h3>
                <p className="text-[#c5a059] font-sans font-light tracking-[0.15em] uppercase text-[10px] md:text-xs mb-4 sm:mb-6">{brand.tagline}</p>
                <p className="text-gray-400 text-sm sm:text-base font-light leading-relaxed mb-6 max-w-lg">{brand.desc}</p>
                <div className={`inline-flex items-center justify-center md:justify-start gap-3 text-[#c5a059] text-xs font-sans font-light tracking-[0.2em] uppercase px-5 py-2.5 rounded-full cinematic-border group-hover:bg-[#c5a059]/10 transition-all duration-500 ${idx % 2 !== 0 ? 'md:justify-end' : ''}`}>
                  <span>View Details & Overview</span>
                  <ExternalLink size={14} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Brand Details Modal */}
      <AnimatePresence>
        {selectedBrand && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-2xl"
            onClick={() => setSelectedBrand(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="bg-[#0a0a0a] cinematic-border max-w-5xl w-full rounded-3xl relative shadow-[0_0_80px_rgba(197,160,89,0.2)] max-h-[90vh] flex flex-col overflow-hidden"
              onClick={e => e.stopPropagation()}
            >
              {/* Modal Top Bar */}
              <div className="flex justify-between items-center px-6 sm:px-8 py-5 border-b border-white/10 bg-black/60 shrink-0">
                <div className="flex items-center gap-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#c5a059]"></span>
                  <span className="text-[#c5a059] font-sans font-light tracking-[0.2em] text-[10px] sm:text-xs uppercase">{selectedBrand.sector}</span>
                </div>
                <button 
                  onClick={() => setSelectedBrand(null)}
                  className="text-gray-400 hover:text-white transition-colors p-2 rounded-full hover:bg-white/10"
                >
                  <X size={22} strokeWidth={1.5} />
                </button>
              </div>

              {/* Modal Scrollable Body */}
              <div className="p-6 sm:p-10 overflow-y-auto space-y-10">
                
                {/* 2-Column Split: Image Preview + Brand Hero Info */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-6 border border-white/10 rounded-2xl p-3 bg-black/40 shadow-inner">
                    <div className="flex items-center gap-1.5 px-3 py-1.5 border-b border-white/10 mb-2">
                      <div className="w-2 h-2 rounded-full bg-red-500/80"></div>
                      <div className="w-2 h-2 rounded-full bg-yellow-500/80"></div>
                      <div className="w-2 h-2 rounded-full bg-green-500/80"></div>
                    </div>
                    <img 
                      src={selectedBrand.image} 
                      alt={selectedBrand.name} 
                      className="w-full h-auto max-h-[300px] object-contain rounded-xl"
                      onError={(e) => { e.target.style.display = 'none' }}
                    />
                  </div>

                  <div className="lg:col-span-6 space-y-4 text-left">
                    <h2 className="text-3xl sm:text-5xl font-serif text-white glow-gold">{selectedBrand.name}</h2>
                    <p className="text-[#c5a059] font-sans font-light tracking-[0.25em] text-xs uppercase">{selectedBrand.tagline}</p>
                    <p className="text-gray-300 font-light text-base leading-relaxed">
                      {selectedBrand.details}
                    </p>
                  </div>
                </div>

                {/* Features & Core Capabilities Grid */}
                <div className="border-t border-white/10 pt-8">
                  <h4 className="text-[#c5a059] font-sans font-light tracking-[0.25em] text-xs uppercase mb-6 flex items-center gap-2">
                    <Layers size={16} /> Key Capabilities & Skills Covered
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {selectedBrand.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-3 p-4 rounded-xl bg-white/[0.02] border border-white/5">
                        <CheckCircle2 size={18} className="text-[#c5a059] shrink-0 mt-0.5" />
                        <span className="text-gray-300 font-light text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Mission & Vision */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                  <div className="p-6 rounded-2xl cinematic-border bg-white/[0.01]">
                    <h5 className="text-[#c5a059] font-sans font-light tracking-[0.2em] text-[10px] uppercase mb-2 flex items-center gap-2">
                      <Target size={14} /> Mission
                    </h5>
                    <p className="text-white font-serif text-lg italic">
                      "{selectedBrand.mission}"
                    </p>
                  </div>

                  <div className="p-6 rounded-2xl cinematic-border bg-white/[0.01]">
                    <h5 className="text-[#c5a059] font-sans font-light tracking-[0.2em] text-[10px] uppercase mb-2 flex items-center gap-2">
                      <Compass size={14} /> Vision
                    </h5>
                    <p className="text-gray-300 font-light text-sm leading-relaxed">
                      {selectedBrand.vision || selectedBrand.impact}
                    </p>
                  </div>
                </div>

              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Brands;
