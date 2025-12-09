import React from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowRight } from 'lucide-react';
import { RESUME_DATA } from '../constants';

const Contact: React.FC = () => {
  const navigateToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    window.location.hash = '/contact';
  };

  return (
    <section id="contact" className="py-24 px-6 sm:px-12 lg:px-24 bg-gradient-to-b from-slate-950/80 to-slate-900/80 backdrop-blur-sm">
      <div className="max-w-4xl mx-auto text-center">
        <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl font-bold text-slate-100 mb-6"
        >
            Let's Build Something Together
        </motion.h2>
        
        <motion.p 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-slate-400 text-lg mb-12 max-w-xl mx-auto"
        >
          I'm currently looking for new opportunities. Whether you have a question or just want to say hi, my inbox is always open.
        </motion.p>
        
        <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.2 }}
        >
            <button 
              onClick={navigateToContact}
              className="group inline-flex items-center gap-2 px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-medium transition-all hover:scale-105 shadow-lg shadow-indigo-900/50"
            >
              <Mail size={20} className="group-hover:-translate-y-1 transition-transform" />
              <span>Say Hello</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
        </motion.div>

        <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: false }}
            transition={{ delay: 0.5 }}
            className="mt-24 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center text-slate-500 text-sm"
        >
          <p>© {new Date().getFullYear()} {RESUME_DATA.name}. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
             <a href="#/privacy" className="hover:text-indigo-400 transition-colors">Privacy</a>
             <a href="#/terms" className="hover:text-indigo-400 transition-colors">Terms</a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;