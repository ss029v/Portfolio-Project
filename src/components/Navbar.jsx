import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Code2 } from 'lucide-react';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'auto';
  }, [isOpen]);

  const navLinks = [
    { title: 'About', href: '#about' },
    { title: 'Skills', href: '#skills' },
    { title: 'Projects', href: '#projects' },
    { title: 'Contact', href: '#contact' },
  ];

  return (
    <>
      {/* FLOATING ISLAND NAVBAR */}
      <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
        <motion.nav 
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full max-w-5xl glass-panel rounded-2xl px-6 py-3 flex items-center justify-between"
        >
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 text-xl font-bold text-white tracking-wider group">
            <div className="p-1.5 bg-scarlet-500/10 rounded-lg group-hover:bg-scarlet-500 transition-colors duration-300">
               <Code2 className="text-scarlet-500 group-hover:text-white" size={20} />
            </div>
            <span>Shreyash<span className="text-scarlet-500">.Dev</span></span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((item) => (
              <a 
                key={item.title} 
                href={item.href} 
                className="text-sm font-medium text-gray-400 hover:text-white transition-colors relative group"
              >
                {item.title}
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-scarlet-500 transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
            <a 
              href="https://docs.google.com/document/d/16-Ni2IZq9gqaOjfh88ozT0MEDFXiAMCt6vUdwyYB1fA/edit?tab=t.0#heading=h.dqp673c086so" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-5 py-2 bg-white text-void-900 text-sm font-bold rounded-lg hover:bg-scarlet-500 hover:text-white transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.2)]"
            >
              Resume
            </a>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white hover:text-scarlet-500 transition-colors">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </motion.nav>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="md:hidden fixed inset-0 z-40 bg-void-900/95 backdrop-blur-xl flex flex-col items-center justify-center gap-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {navLinks.map((item) => (
              <a 
                key={item.title} 
                href={item.href} 
                onClick={() => setIsOpen(false)}
                className="text-3xl font-bold text-gray-400 hover:text-scarlet-500 transition-colors"
              >
                {item.title}
              </a>
            ))}
             <a 
              href="https://docs.google.com/document/d/16-Ni2IZq9gqaOjfh88ozT0MEDFXiAMCt6vUdwyYB1fA/edit?tab=t.0#heading=h.dqp673c086so"
              target="_blank"
              onClick={() => setIsOpen(false)}
              className="px-8 py-3 border border-scarlet-500 text-scarlet-500 rounded-lg text-xl font-bold"
            >
              View Resume
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
