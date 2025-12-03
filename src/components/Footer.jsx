
import React from 'react';
import { FileText } from 'lucide-react';

export const Footer = () => (
  <footer className="py-8 bg-void-900 text-center border-t border-white/5">
    <div className="flex flex-col items-center gap-4">
      <p className="text-gray-600 text-sm">© 2025 Shreyash Vairagade. Developed with intent.</p>
      
      {/* Download Resume Button - Styled for Crimson Ops Theme */}
      <a 
        href="https://docs.google.com/document/d/16-Ni2IZq9gqaOjfh88ozT0MEDFXiAMCt6vUdwyYB1fA/export?format=pdf"
        className="inline-flex items-center gap-2 text-scarlet-500 border border-scarlet-500/30 px-4 py-2 rounded-full hover:bg-scarlet-500 hover:text-white transition-colors text-sm font-bold"
      >
        <FileText size={16} /> Download Resume
      </a>
    </div>
  </footer>
);