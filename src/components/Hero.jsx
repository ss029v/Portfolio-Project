 import React from 'react';
import { motion } from 'framer-motion';
import { PERSONAL_DETAILS } from '../data';
import { ArrowRight, ChevronDown } from 'lucide-react';

export const Hero = () => (
  <section className="min-h-screen flex flex-col justify-center relative pt-20">
    <div className="container mx-auto px-6 relative z-10">
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-5xl mx-auto text-center"
      >
        {/* Status Indicator */}
        <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-scarlet-500/30 bg-scarlet-500/5 backdrop-blur-sm mb-10">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-scarlet-500 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-scarlet-500"></span>
          </span>
          <span className="text-sm font-mono text-scarlet-400 uppercase tracking-widest">{PERSONAL_DETAILS.hero.status}</span>
        </div>

        <h1 className="text-6xl md:text-8xl font-black text-white mb-8 tracking-tight leading-[1.1]">
          {PERSONAL_DETAILS.hero.titleLine1} <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-scarlet-500 via-red-500 to-orange-500">
             {PERSONAL_DETAILS.hero.titleHighlight}
          </span>
          <br />
          <span className="text-white/40">{PERSONAL_DETAILS.hero.titleSuffix}</span>
        </h1>
        
        <p className="text-gray-400 text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
          Hi, I'm <span className="text-white font-bold">{PERSONAL_DETAILS.name}</span>. {PERSONAL_DETAILS.hero.description}
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <a href="#projects" className="group relative px-8 py-4 bg-scarlet-600 text-white font-bold rounded-lg overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(244,63,94,0.4)]">
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            <span className="relative flex items-center gap-2">
              {PERSONAL_DETAILS.hero.btnPrimary} <ArrowRight size={20} />
            </span>
          </a>
          <a href="#contact" className="px-8 py-4 bg-transparent border border-white/10 text-white font-bold rounded-lg hover:bg-white/5 hover:border-white/30 transition-all">
            {PERSONAL_DETAILS.hero.btnSecondary}
          </a>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500"
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <ChevronDown className="animate-bounce text-scarlet-500" />
      </motion.div>
    </div>
  </section>
);