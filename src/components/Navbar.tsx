import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Search, Grid, Gamepad2, Menu, X, ArrowRight } from 'lucide-react';
import { EcoSortLogo } from './EcoSortLogo';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#06150a]/90 backdrop-blur-md border-b border-emerald-900/50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo & Name */}
        <motion.a
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          href="#home"
          className="flex items-center gap-3 select-none"
        >
          <motion.div
            whileHover={{ rotate: 10, scale: 1.1 }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
            className="w-10 h-10 rounded-xl bg-[#0c2613] text-emerald-400 flex items-center justify-center shadow-[0_0_15px_rgba(74,222,128,0.25)] border border-emerald-700/60"
          >
            <EcoSortLogo className="w-6 h-6" />
          </motion.div>
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-extrabold tracking-tight text-white">EcoSort</span>
            <span className="hidden sm:inline-block text-xs font-semibold text-emerald-400/80 border-l border-emerald-800/80 pl-2">
              Smart Waste Guide
            </span>
          </div>
        </motion.a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300">
          <motion.a
            whileHover={{ y: -1 }}
            href="#home"
            className="hover:text-emerald-400 transition-colors relative py-1 group"
          >
            <span>Home</span>
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-emerald-400 group-hover:w-full transition-all duration-300" />
          </motion.a>
          <motion.a
            whileHover={{ y: -1 }}
            href="#search"
            className="hover:text-emerald-400 transition-colors flex items-center gap-1.5 relative py-1 group"
          >
            <Search className="w-4 h-4 text-emerald-400/80 group-hover:scale-110 transition-transform" />
            <span>Search</span>
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-emerald-400 group-hover:w-full transition-all duration-300" />
          </motion.a>
          <motion.a
            whileHover={{ y: -1 }}
            href="#categories"
            className="hover:text-emerald-400 transition-colors flex items-center gap-1.5 relative py-1 group"
          >
            <Grid className="w-4 h-4 text-emerald-400/80 group-hover:scale-110 transition-transform" />
            <span>Categories</span>
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-emerald-400 group-hover:w-full transition-all duration-300" />
          </motion.a>
          <motion.a
            whileHover={{ y: -1 }}
            href="#learn-and-play"
            className="hover:text-emerald-400 transition-colors flex items-center gap-1.5 relative py-1 group"
          >
            <Gamepad2 className="w-4 h-4 text-emerald-400/80 group-hover:scale-110 transition-transform" />
            <span>Learn / Games</span>
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-emerald-400 group-hover:w-full transition-all duration-300" />
          </motion.a>
          <motion.a
            whileHover={{ y: -1 }}
            href="#sdg11"
            className="hover:text-emerald-400 transition-colors flex items-center gap-1.5 relative py-1 group"
          >
            <Globe className="w-4 h-4 text-emerald-400/80 group-hover:scale-110 transition-transform" />
            <span>SDG 11</span>
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-emerald-400 group-hover:w-full transition-all duration-300" />
          </motion.a>
        </nav>

        {/* Desktop CTA & Badge */}
        <div className="hidden md:flex items-center gap-3">
          <motion.a
            whileHover={{ y: -2, scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            href="#search"
            className="group inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-4 py-2 rounded-xl text-xs sm:text-sm transition-all shadow-md cursor-pointer"
          >
            Check Your Waste{' '}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </motion.a>
        </div>

        {/* Mobile Hamburger Toggle Button */}
        <div className="flex items-center md:hidden gap-2">
          <a href="#search" className="bg-emerald-600 text-white text-xs font-semibold px-3 py-1.5 rounded-lg shadow-xs">
            Check Waste
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-300 hover:text-white rounded-lg hover:bg-emerald-900/50 focus:outline-none transition-colors"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden bg-[#07190c] border-b border-emerald-900/80 px-4 pt-2 pb-6 space-y-3 shadow-2xl overflow-hidden"
          >
            <a
              href="#home"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-semibold text-slate-200 hover:text-emerald-400 border-b border-emerald-950"
            >
              Home
            </a>
            <a
              href="#search"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-semibold text-slate-200 hover:text-emerald-400 border-b border-emerald-950"
            >
              Search Waste Checker
            </a>
            <a
              href="#categories"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-semibold text-slate-200 hover:text-emerald-400 border-b border-emerald-950"
            >
              Explore Categories
            </a>
            <a
              href="#learn-and-play"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-semibold text-slate-200 hover:text-emerald-400 border-b border-emerald-950"
            >
              Learn & Games
            </a>
            <a
              href="#sdg11"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-semibold text-slate-200 hover:text-emerald-400"
            >
              About SDG 11
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
