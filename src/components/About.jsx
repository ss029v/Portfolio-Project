import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Cpu } from 'lucide-react';
import { TIMELINE, PERSONAL_DETAILS } from '../data';

export const About = () => (
  <section id="about" className="py-24 relative overflow-hidden">
    <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center relative z-10">
      
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        <div className="flex items-center gap-4 mb-8">
           <div className="p-3 bg-scarlet-500/10 rounded-xl border border-scarlet-500/20">
             <Terminal className="text-scarlet-500" size={28} />
           </div>
           <h2 className="text-4xl font-bold text-white">{PERSONAL_DETAILS.about.heading} </h2>
        </div>
        
        <div 
          className="text-gray-400 text-lg leading-relaxed mb-10 border-l-2 border-white/10 pl-6"
          dangerouslySetInnerHTML={{ __html: PERSONAL_DETAILS.about.bio }} 
        />
        
        {/* Bento Grid Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="glass-panel p-6 rounded-2xl hover:border-scarlet-500/50 transition-colors">
            <h3 className="text-5xl font-black text-white mb-2">{PERSONAL_DETAILS.about.stats.expValue}</h3>
            <p className="text-sm text-gray-500 font-mono uppercase">{PERSONAL_DETAILS.about.stats.expLabel}</p>
          </div>
          <div className="glass-panel p-6 rounded-2xl hover:border-scarlet-500/50 transition-colors">
            <h3 className="text-5xl font-black text-white mb-2">{PERSONAL_DETAILS.about.stats.projValue}</h3>
            <p className="text-sm text-gray-500 font-mono uppercase">{PERSONAL_DETAILS.about.stats.projLabel}</p>
          </div>
        </div>
      </motion.div>

      {/* Technical Timeline */}
      <motion.div 
        className="relative"
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-scarlet-500 via-white/10 to-transparent"></div>
        
        <div className="space-y-12 pl-12">
          {TIMELINE.map((item, index) => (
            <div key={index} className="relative group">
              {/* Glowing Node */}
              <div className="absolute -left-[41px] top-1 h-5 w-5 rounded-full bg-void-900 border-2 border-scarlet-500 group-hover:bg-scarlet-500 group-hover:shadow-[0_0_15px_rgba(244,63,94,1)] transition-all duration-300"></div>
              
              <h3 className="text-2xl font-bold text-white group-hover:text-scarlet-500 transition-colors">{item.title}</h3>
              <div className="flex items-center gap-2 text-sm font-mono text-gray-500 mb-2 mt-1">
                 <span className="text-scarlet-400">{item.year}</span>
                 <span>|</span>
                 <span>{item.subtitle}</span>
              </div>
              <p className="text-gray-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  </section>
);