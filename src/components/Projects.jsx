 import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Dialog } from "@headlessui/react";
import { ExternalLink, Github, X, FolderOpen } from "lucide-react";
import { PROJECTS } from "../data.js";

export const Projects = () => {
  const [selectedId, setSelectedId] = useState(null);
  const selectedProject = PROJECTS.find((p) => p.id === selectedId);

  return (
    <section id="projects" className="py-24">
      <div className="container mx-auto px-6">
         <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4 uppercase tracking-tighter">Featured Projects</h2>
          <div className="h-1.5 w-24 bg-scarlet-500 mx-auto"></div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {PROJECTS.map((project) => (
            <motion.div
              key={project.id}
              layoutId={`card-${project.id}`}
              className="glass-panel p-10 rounded-3xl cursor-pointer group hover:border-scarlet-500 transition-colors duration-500 flex flex-col h-full"
              onClick={() => setSelectedId(project.id)}
            >
              <div className="flex justify-between items-start mb-6">
                 <div className="p-3 bg-void-800 rounded-xl border border-white/5 group-hover:border-scarlet-500/50 transition-colors">
                    <FolderOpen size={24} className="text-gray-400 group-hover:text-scarlet-500" />
                 </div>
                 <div className="px-3 py-1 rounded-full border border-white/10 text-xs text-gray-500 group-hover:border-scarlet-500 group-hover:text-scarlet-500 transition-colors">
                    VIEW DETAILS
                 </div>
              </div>
              
              <h3 className="text-3xl font-bold text-white mb-3 group-hover:text-scarlet-500 transition-colors">{project.title}</h3>
              <p className="text-gray-400 mb-8 grow leading-relaxed">{project.tagline}</p>
              
              <div className="flex gap-2 flex-wrap">
                {project.tech.slice(0, 3).map((t) => (
                  <span key={t} className="text-xs font-mono px-3 py-1 rounded bg-void-800 text-gray-400 border border-white/5">
                    {t}
                  </span>
                ))}
                {project.tech.length > 3 && (
                  <span className="text-xs font-mono px-3 py-1 text-gray-600">+ more</span>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        <AnimatePresence>
          {selectedId && selectedProject && (
            <Dialog
              static
              as={motion.div}
              open={true}
              onClose={() => setSelectedId(null)}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
            >
              <motion.div
                className="fixed inset-0 bg-void-900/90 backdrop-blur-md"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedId(null)}
              />

              <motion.div
                layoutId={`card-${selectedId}`}
                className="w-full max-w-2xl bg-void-900 border border-white/10 rounded-3xl relative z-10 flex flex-col max-h-[90vh] overflow-hidden shadow-2xl"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
              >
                {/* Modal Header */}
                <div className="p-8 border-b border-white/10 flex justify-between items-start bg-void-800">
                   <div>
                      <h3 className="text-3xl font-bold text-white mb-2">{selectedProject.title}</h3>
                      <p className="text-scarlet-500 font-mono text-sm">{selectedProject.tagline}</p>
                   </div>
                   <button onClick={() => setSelectedId(null)} className="text-gray-500 hover:text-white p-2 hover:bg-white/10 rounded-full transition-colors">
                      <X size={24} />
                   </button>
                </div>

                <div className="overflow-y-auto p-8 space-y-8 bg-void-900">
                  <div>
                    <h4 className="text-xs font-bold text-scarlet-500 uppercase tracking-widest mb-4">Project Overview</h4>
                    <p className="text-gray-300 leading-relaxed text-lg">{selectedProject.description}</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-scarlet-500 uppercase tracking-widest mb-4">Core Technologies</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tech.map((t) => (
                        <span key={t} className="px-4 py-2 rounded bg-void-800 border border-white/10 text-gray-300 text-sm hover:border-scarlet-500 transition-colors">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-8 border-t border-white/10 bg-void-800 flex flex-col sm:flex-row gap-4">
                  <a href={selectedProject.live} target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-2 bg-scarlet-600 text-white py-4 rounded-lg font-bold hover:bg-scarlet-500 transition-all shadow-[0_0_20px_rgba(225,29,72,0.3)]">
                    <ExternalLink size={18} /> Launch Live Demo
                  </a>
                  <a href={selectedProject.github} target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-2 bg-transparent border border-white/20 text-white py-4 rounded-lg font-bold hover:bg-white/5 hover:border-white/50 transition-all">
                    <Github size={18} /> View Source Code
                  </a>
                </div>
              </motion.div>
            </Dialog>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};