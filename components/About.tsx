import React from 'react';
import { motion } from 'framer-motion';
import { SKILLS, EXPERIENCE } from '../constants';
import { Briefcase, Code } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 px-6 sm:px-12 lg:px-24 bg-slate-900/50 relative overflow-hidden">
      <div className="max-w-6xl mx-auto z-10 relative">
        <div className="grid md:grid-cols-2 gap-16">
          {/* Experience Column */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="flex items-center gap-2 mb-8">
              <Briefcase className="text-indigo-500" />
              <h2 className="text-2xl font-bold text-slate-100">Experience</h2>
            </div>
            
            <div className="relative border-l border-slate-700 ml-3 space-y-12">
              {EXPERIENCE.map((job, index) => (
                <motion.div 
                    key={job.id} 
                    className="relative pl-8"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false, amount: 0.5 }}
                    transition={{ delay: 0.2 + (index * 0.1), duration: 0.5 }}
                >
                  <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-indigo-500 ring-4 ring-slate-900"></div>
                  <h3 className="text-lg font-semibold text-slate-100">{job.role}</h3>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-indigo-400 font-medium">{job.company}</span>
                    <span className="text-xs text-slate-500 bg-slate-800 px-2 py-1 rounded">{job.period}</span>
                  </div>
                  <ul className="space-y-2">
                    {job.description.map((desc, i) => (
                      <li key={i} className="text-slate-400 text-sm leading-relaxed list-disc list-outside ml-4 marker:text-slate-600">
                        {desc}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Skills Column */}
          <motion.div
             initial={{ opacity: 0, x: 50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: false, amount: 0.3 }}
             transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="flex items-center gap-2 mb-8">
              <Code className="text-indigo-500" />
              <h2 className="text-2xl font-bold text-slate-100">Skills & Tech Stack</h2>
            </div>

            <div className="grid gap-6">
              {SKILLS.map((skill, index) => (
                <motion.div 
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false }}
                    transition={{ delay: 0.1 * index }}
                >
                  <div className="flex justify-between mb-1">
                    <span className="text-slate-300 font-medium">{skill.name}</span>
                    <span className="text-slate-500 text-sm">{skill.level}%</span>
                  </div>
                  <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: false }}
                      transition={{ duration: 1.2, delay: 0.2 + (index * 0.1), ease: "easeOut" }}
                      className="h-full bg-indigo-600 rounded-full shadow-[0_0_10px_rgba(79,70,229,0.5)]"
                    />
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ delay: 0.8 }}
                className="mt-12 p-6 bg-slate-800/50 rounded-xl border border-slate-700/50 hover:border-indigo-500/30 transition-colors"
            >
              <h3 className="text-lg font-semibold text-slate-100 mb-2">Looking for something specific?</h3>
              <p className="text-slate-400 text-sm mb-4">
                Ask my AI assistant (bottom right) about any specific technology or methodology you don't see listed here.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;