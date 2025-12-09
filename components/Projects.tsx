import React, { useState } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { PROJECTS } from '../constants';
import { ExternalLink, Github, Folder } from 'lucide-react';

const Projects: React.FC = () => {
  const [filter, setFilter] = useState<'All' | 'Frontend' | 'Backend' | 'AI' | 'Fullstack'>('All');

  const filteredProjects = PROJECTS.filter(p => filter === 'All' || p.category === filter);
  const categories = ['All', 'Frontend', 'Backend', 'AI', 'Fullstack'];

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { type: "spring", stiffness: 60, damping: 15 }
    },
    exit: { 
      opacity: 0, 
      scale: 0.95, 
      transition: { duration: 0.2 } 
    }
  };

  return (
    <section id="projects" className="py-24 px-6 sm:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        {/* Header - Animates on scroll */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.5 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6"
        >
            <div className="flex items-center gap-2">
                <Folder className="text-indigo-500" />
                <h2 className="text-3xl font-bold text-slate-100">Featured Projects</h2>
            </div>
          
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat as any)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  filter === cat
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30 scale-105'
                    : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Grid Container - Animates on scroll, but content changes immediately */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false, amount: 0.1 }}
          className="min-h-[400px]" 
        >
          <motion.div 
            layout
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  layout
                  key={project.id}
                  variants={itemVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="group relative bg-slate-900 border border-slate-800 rounded-xl overflow-hidden hover:border-indigo-500/50 transition-all hover:shadow-2xl hover:shadow-indigo-900/20 hover:-translate-y-2"
                >
                  <div className="aspect-video overflow-hidden relative">
                      {/* Overlay */}
                      <div className="absolute inset-0 bg-indigo-950/40 group-hover:bg-indigo-900/0 transition-colors z-10 duration-500" />
                      <img 
                          src={project.image} 
                          alt={project.title} 
                          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 grayscale group-hover:grayscale-0"
                      />
                  </div>
                  
                  <div className="p-6">
                      <div className="flex justify-between items-start mb-4">
                          <div>
                              <span className="text-indigo-400 text-xs font-bold uppercase tracking-wider">{project.category}</span>
                              <h3 className="text-xl font-semibold text-slate-100 mt-1 group-hover:text-indigo-300 transition-colors">{project.title}</h3>
                          </div>
                          <div className="flex gap-2">
                              {project.github && (
                                  <a href={project.github} className="p-2 text-slate-400 hover:text-white transition-colors hover:scale-110 bg-slate-800/50 rounded-full hover:bg-indigo-600">
                                      <Github size={18} />
                                  </a>
                              )}
                              {project.link && (
                                  <a href={project.link} className="p-2 text-slate-400 hover:text-white transition-colors hover:scale-110 bg-slate-800/50 rounded-full hover:bg-indigo-600">
                                      <ExternalLink size={18} />
                                  </a>
                              )}
                          </div>
                      </div>
                    
                    <p className="text-slate-400 text-sm mb-6 line-clamp-3">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mt-auto">
                      {project.tech.map((t) => (
                        <span key={t} className="text-xs font-medium text-slate-500 bg-slate-950 px-2 py-1 rounded border border-slate-800">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;