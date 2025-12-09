import React, { useState, useEffect } from 'react';
import { motion, Variants } from 'framer-motion';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import { RESUME_DATA } from '../constants';

const Hero: React.FC = () => {
  const [displayedGreeting, setDisplayedGreeting] = useState('');
  const [displayedName, setDisplayedName] = useState('');
  const [showSubtitle, setShowSubtitle] = useState(false);

  const greeting = "HELLO, ";
  const name = `I AM ${RESUME_DATA.name.toUpperCase()}.`;

  // Standard fade-up for non-typing elements
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    },
  };

  // Optimized Typewriter Effect
  useEffect(() => {
    let greetingIndex = 0;
    let nameIndex = 0;
    
    // Typing speed in ms
    const speed = 75; 
    
    const typeGreeting = () => {
      if (greetingIndex < greeting.length) {
        setDisplayedGreeting(greeting.slice(0, greetingIndex + 1));
        greetingIndex++;
        setTimeout(typeGreeting, speed);
      } else {
        // Start typing name after greeting finishes
        setTimeout(typeName, 200);
      }
    };

    const typeName = () => {
      if (nameIndex < name.length) {
        setDisplayedName(name.slice(0, nameIndex + 1));
        nameIndex++;
        setTimeout(typeName, speed);
      } else {
        // Show subtitle after name finishes
        setShowSubtitle(true);
      }
    };

    // Start immediately on mount
    typeGreeting();

  }, []); // Empty dependency array ensures this runs strictly once on mount

  const handleScrollToProjects = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById('projects');
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const navigateToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    window.location.hash = '/contact';
  };

  return (
    <section id="home" className="min-h-screen flex flex-col justify-center relative px-6 sm:px-12 lg:px-24 pt-20 overflow-hidden">
      <div className="max-w-4xl z-10">
        <div>
          {/* Greeting - Fixed height to prevent layout shift */}
          <div className="min-h-[1.75rem] mb-4">
             <span className="text-indigo-400 font-medium tracking-wider text-lg font-mono">
               {displayedGreeting}
               {displayedGreeting.length < greeting.length && <span className="animate-pulse">|</span>}
             </span>
          </div>
          
          {/* Name - Fixed height to prevent layout shift */}
          <div className="min-h-[4rem] sm:min-h-[6rem] mb-6">
            <h1 className="text-5xl sm:text-7xl font-bold text-slate-100 tracking-tight">
              {displayedName}
              {displayedName.length < name.length && displayedGreeting.length === greeting.length && <span className="animate-pulse text-indigo-500">_</span>}
            </h1>
          </div>

          <motion.div
             initial={{ opacity: 0, y: 10 }}
             animate={{ opacity: showSubtitle ? 1 : 0, y: showSubtitle ? 0 : 10 }}
             transition={{ duration: 0.8 }}
          >
              <span className="text-slate-500 block text-xl mb-8">
                  Specializing in Data Science and AI/ML.
              </span>
          </motion.div>
          
          <motion.p 
            variants={itemVariants} 
            initial="hidden"
            animate={showSubtitle ? "visible" : "hidden"}
            className="text-slate-400 text-lg sm:text-xl max-w-2xl leading-relaxed mb-8"
          >
            {RESUME_DATA.bio}
          </motion.p>

          <motion.div 
            variants={itemVariants}
            initial="hidden"
            animate={showSubtitle ? "visible" : "hidden"}
            className="flex flex-wrap gap-4"
          >
            <a 
              href="#projects" 
              onClick={handleScrollToProjects}
              className="px-8 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-medium transition-all hover:scale-105 active:scale-95 cursor-pointer shadow-lg shadow-indigo-900/20"
            >
              Check out my work
            </a>
            <div className="flex items-center gap-4 px-4">
              <a href={RESUME_DATA.social.github} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition-colors hover:scale-110 transform duration-200"><Github size={24} /></a>
              <a href={RESUME_DATA.social.linkedin} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition-colors hover:scale-110 transform duration-200"><Linkedin size={24} /></a>
              <button onClick={navigateToContact} className="text-slate-400 hover:text-white transition-colors hover:scale-110 transform duration-200 outline-none"><Mail size={24} /></button>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: showSubtitle ? 1 : 0, y: showSubtitle ? 0 : -10 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2 text-slate-500"
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={20} />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;