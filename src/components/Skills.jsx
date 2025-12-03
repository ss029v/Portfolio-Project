 import React from 'react';
import { motion } from 'framer-motion';
import { SKILLS } from '../data';

export const Skills = () => {
  return (
    <section id="skills" className="py-32 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4 uppercase tracking-tighter">Technical Expertise</h2>
          <div className="h-1.5 w-24 bg-scarlet-500 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {Object.entries(SKILLS).map(([category, data], idx) => {
            const Icon = data.icon;
            return (
              <motion.div 
                key={category}
                className="glass-panel p-8 rounded-3xl relative overflow-visible hover:border-scarlet-500/40 transition-all duration-500"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center gap-4 mb-8 pb-4 border-b border-white/5">
                  <Icon size={32} className="text-scarlet-500" />
                  <h3 className="text-2xl font-bold text-white tracking-wide">{category}</h3>
                </div>
                
                <div className="flex flex-wrap gap-3">
                  {data.items.map((skill) => (
                    // === THE FIX IS HERE ===
                    <div key={skill.name} className="group relative">
                      
                      {/* 1. THE BUTTON: Default is dark, Hover is Red with White Text */}
                      <div className="px-4 py-2 bg-void-800 border border-white/10 rounded text-sm text-gray-400 font-medium cursor-default transition-all duration-200 group-hover:bg-scarlet-600 group-hover:text-white group-hover:border-scarlet-600 group-hover:shadow-[0_0_15px_rgba(225,29,72,0.4)]">
                        {skill.name}
                      </div>

                      {/* 2. THE TOOLTIP: Floating clearly above with high z-index */}
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-max px-3 py-1 bg-white text-void-900 text-xs font-bold uppercase tracking-wider rounded shadow-xl opacity-0 transform translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 pointer-events-none z-50">
                        {skill.level}
                        {/* Little Arrow pointing down */}
                        <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-white"></div>
                      </div>

                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};