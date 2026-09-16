import React from 'react';
import { motion } from 'framer-motion';
import { Globe, ArrowRight, Apple, Package, Recycle, Cpu, AlertTriangle, ShieldCheck } from 'lucide-react';
import { WasteCategory } from '../data/wasteData';

interface HeroSectionProps {
  onNavigateToExplore?: (category?: WasteCategory) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigateToExplore }) => {
  const handleCardClick = () => {
    if (onNavigateToExplore) {
      onNavigateToExplore();
    }
  };

  const handleStreamClick = (e: React.MouseEvent, category: WasteCategory) => {
    e.stopPropagation();
    if (onNavigateToExplore) {
      onNavigateToExplore(category);
    }
  };

  return (
    <section className="py-12 lg:py-16 bg-gradient-to-b from-[#081b0d] via-[#0c2a14] to-[#06150a] border-b border-emerald-900/40 relative overflow-hidden">
      
      {/* Floating background particles */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-10 left-[10%] w-4 h-4 rounded-full bg-emerald-400/20 blur-xs animate-float-slow" />
        <div className="absolute top-40 right-[15%] w-6 h-6 rounded-full bg-lime-400/20 blur-xs animate-float-delay" />
        <div className="absolute bottom-20 left-[20%] w-3 h-3 rounded-full bg-teal-400/20 blur-xs animate-float-slow" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* LEFT COLUMN: Hero Copy & CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 text-left space-y-6"
          >
            
            {/* SDG 11 Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1, duration: 0.4 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0d3319] text-emerald-300 text-xs font-bold border border-emerald-700/60 shadow-[0_0_12px_rgba(52,211,153,0.15)]"
            >
              <Globe className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 animate-pulse" />
              <span>SDG 11 • Sustainable Cities & Communities</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12]"
            >
              Know Your Waste. <br />
              <span className="text-emerald-400 bg-gradient-to-r from-emerald-300 via-emerald-400 to-lime-300 bg-clip-text text-transparent">
                Sort It Right.
              </span>
            </motion.h1>

            {/* Supporting Paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed"
            >
              Identify everyday waste items, understand where they belong, and learn how to dispose of them responsibly to support cleaner, smarter communities.
            </motion.p>

            {/* CTA Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              <motion.a
                whileHover={{ y: -3, scale: 1.02, boxShadow: "0 10px 25px -5px rgba(16, 185, 129, 0.4)" }}
                whileTap={{ scale: 0.97 }}
                href="#search"
                className="group bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-6 py-3.5 rounded-xl text-sm transition-all shadow-md inline-flex items-center gap-2 cursor-pointer"
              >
                Check Your Waste{' '}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-200" />
              </motion.a>

              <motion.a
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                href="#categories"
                className="bg-[#0b2413] hover:bg-[#0f321b] text-white font-bold px-6 py-3.5 rounded-xl text-sm border border-emerald-700/60 shadow-xs hover:border-emerald-500 transition-all cursor-pointer"
              >
                Explore Categories
              </motion.a>
            </motion.div>

            {/* Trust Indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="flex items-center gap-2 pt-2 text-xs text-slate-400 font-medium"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>Deterministic local classification taxonomy covering 320+ everyday items.</span>
            </motion.div>
          </motion.div>

          {/* RIGHT COLUMN: Floating Waste-Segregation Visual Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <motion.div
              onClick={handleCardClick}
              whileHover={{ y: -4, scale: 1.015, borderColor: 'rgba(52, 211, 153, 0.7)' }}
              whileTap={{ scale: 0.99 }}
              className="bg-[#0b2413]/90 backdrop-blur-xl border border-emerald-800/60 rounded-3xl p-6 sm:p-7 shadow-[0_0_35px_rgba(74,222,128,0.15)] hover:shadow-[0_0_40px_rgba(74,222,128,0.25)] transition-all max-w-md w-full relative overflow-hidden cursor-pointer group"
            >
              
              {/* Subtle accent glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-lime-500/15 rounded-full blur-2xl pointer-events-none" />

              <div className="flex items-center justify-between border-b border-emerald-900/60 pb-4 mb-5">
                <div>
                  <h3 className="text-sm font-bold text-white group-hover:text-emerald-300 transition-colors flex items-center gap-1.5">
                    Segregation Categories
                  </h3>
                  <p className="text-[11px] text-slate-400">Official Municipal Waste Streams</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-900/80 text-emerald-300 border border-emerald-700/50 uppercase tracking-wider">
                    5 Streams
                  </span>
                  <span className="text-xs font-bold text-emerald-400 group-hover:translate-x-1 transition-transform flex items-center gap-0.5">
                    Explore <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>

              {/* 5 Streams Preview Stack */}
              <div className="space-y-3">
                
                <motion.div
                  whileHover={{ x: 4, backgroundColor: 'rgba(6, 40, 18, 0.9)' }}
                  onClick={(e) => handleStreamClick(e, 'Wet')}
                  className="flex items-center justify-between p-3 rounded-xl bg-emerald-950/70 border border-emerald-700/60 hover:border-emerald-400/80 transition-colors cursor-pointer group/stream"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center shadow-xs">
                      <Apple className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white group-hover/stream:text-emerald-300 transition-colors">Wet Waste</h4>
                      <p className="text-[10px] text-slate-300">Organic & Kitchen Scraps</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-900 text-emerald-200 border border-emerald-700/60">Green Bin</span>
                    <ArrowRight className="w-3.5 h-3.5 text-emerald-400 opacity-0 group-hover/stream:opacity-100 group-hover/stream:translate-x-0.5 transition-all" />
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ x: 4, backgroundColor: 'rgba(10, 30, 60, 0.9)' }}
                  onClick={(e) => handleStreamClick(e, 'Dry')}
                  className="flex items-center justify-between p-3 rounded-xl bg-blue-950/70 border border-blue-700/60 hover:border-blue-400/80 transition-colors cursor-pointer group/stream"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center shadow-xs">
                      <Package className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white group-hover/stream:text-blue-300 transition-colors">Dry Waste</h4>
                      <p className="text-[10px] text-slate-300">Paper & Packaging</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-900 text-blue-200 border border-blue-700/60">Blue Bin</span>
                    <ArrowRight className="w-3.5 h-3.5 text-blue-400 opacity-0 group-hover/stream:opacity-100 group-hover/stream:translate-x-0.5 transition-all" />
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ x: 4, backgroundColor: 'rgba(6, 45, 45, 0.9)' }}
                  onClick={(e) => handleStreamClick(e, 'Recyclable')}
                  className="flex items-center justify-between p-3 rounded-xl bg-teal-950/70 border border-teal-700/60 hover:border-teal-400/80 transition-colors cursor-pointer group/stream"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-teal-600 text-white flex items-center justify-center shadow-xs">
                      <Recycle className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white group-hover/stream:text-teal-300 transition-colors">Recyclables</h4>
                      <p className="text-[10px] text-slate-300">Clean Plastic & Metals</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-teal-900 text-teal-200 border border-teal-700/60">Yellow Bin</span>
                    <ArrowRight className="w-3.5 h-3.5 text-teal-400 opacity-0 group-hover/stream:opacity-100 group-hover/stream:translate-x-0.5 transition-all" />
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ x: 4, backgroundColor: 'rgba(45, 30, 10, 0.9)' }}
                  onClick={(e) => handleStreamClick(e, 'E-Waste')}
                  className="flex items-center justify-between p-3 rounded-xl bg-amber-950/70 border border-amber-700/60 hover:border-amber-400/80 transition-colors cursor-pointer group/stream"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-amber-600 text-white flex items-center justify-center shadow-xs">
                      <Cpu className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white group-hover/stream:text-amber-300 transition-colors">E-Waste</h4>
                      <p className="text-[10px] text-slate-300">Electronics & Cables</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-900 text-amber-200 border border-amber-700/60">Orange Bin</span>
                    <ArrowRight className="w-3.5 h-3.5 text-amber-400 opacity-0 group-hover/stream:opacity-100 group-hover/stream:translate-x-0.5 transition-all" />
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ x: 4, backgroundColor: 'rgba(45, 10, 20, 0.9)' }}
                  onClick={(e) => handleStreamClick(e, 'Hazardous')}
                  className="flex items-center justify-between p-3 rounded-xl bg-rose-950/70 border border-rose-700/60 hover:border-rose-400/80 transition-colors cursor-pointer group/stream"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-rose-600 text-white flex items-center justify-center shadow-xs">
                      <AlertTriangle className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white group-hover/stream:text-rose-300 transition-colors">Hazardous</h4>
                      <p className="text-[10px] text-slate-300">Batteries & Chemicals</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-rose-900 text-rose-200 border border-rose-700/60">Red Bin</span>
                    <ArrowRight className="w-3.5 h-3.5 text-rose-400 opacity-0 group-hover/stream:opacity-100 group-hover/stream:translate-x-0.5 transition-all" />
                  </div>
                </motion.div>

              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

