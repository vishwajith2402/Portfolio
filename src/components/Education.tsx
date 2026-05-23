'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, Calendar, Award } from 'lucide-react';

const educationDetails = [
  {
    semester: 'Active Academic Journey',
    title: 'Bachelor of Engineering in AI & ML',
    institution: 'K. Ramakrishnan College of Technology',
    period: '2023 - Present',
    details: 'Immersive coursework in Artificial Intelligence, Neural Networks, Advanced Machine Learning algorithms, and Data Science paradigms.',
    highlights: [
      'Focus areas: AI, ML, Data Science',
      'Core modules: DBMS, Computer Networks, Systems Architecture',
      'Advanced components: Data Visualization & predictive model tuning',
    ]
  },
  {
    semester: 'Foundation Phase',
    title: 'Algorithmic Fundamentals & R Programming',
    institution: 'K. Ramakrishnan College of Technology',
    period: '2023 - 2024',
    details: 'Structured study of data structures, procedural coding in C, object-oriented concepts in Java, and introductory data science in R.',
    highlights: [
      'R-Programming Shiny traffic prediction models',
      'Database normalization, ER-diagram modeling',
      'TCP/IP networking models & routing layers'
    ]
  }
];

export default function Education() {
  return (
    <section id="education" className="relative py-24 bg-cyber-bg overflow-hidden border-t border-cyber-border/20">
      <div className="cyber-grid absolute inset-0 opacity-10 pointer-events-none" />
      <div className="glow-orb bg-neon-purple/5 w-[400px] h-[400px] bottom-[10%] right-[10%]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-orbitron font-extrabold tracking-wide uppercase"
          >
            &gt; <span className="bg-gradient-to-r from-slate-100 to-slate-400 bg-clip-text text-transparent">Education Timeline</span>
          </motion.h2>
          <p className="text-slate-400 font-mono text-xs mt-2 uppercase tracking-widest">// ACADEMIC ARCHITECTURE & RESEARCH</p>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-cyan to-neon-purple mx-auto mt-4 rounded-full shadow-[0_0_8px_rgba(0,242,254,0.5)]" />
        </div>

        {/* Timeline Path */}
        <div className="relative max-w-3xl mx-auto">
          {/* Vertical progress line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-slate-900 -translate-x-1/2">
            <motion.div 
              initial={{ height: 0 }}
              whileInView={{ height: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: 'easeInOut' }}
              className="w-full bg-gradient-to-b from-neon-cyan to-neon-purple shadow-[0_0_8px_rgba(0,242,254,0.5)]"
            />
          </div>

          {/* Timeline Nodes */}
          <div className="space-y-12">
            {educationDetails.map((edu, index) => {
              const isEven = index % 2 === 0;
              return (
                <div 
                  key={index} 
                  className={`relative flex flex-col md:flex-row ${
                    isEven ? 'md:flex-row-reverse' : ''
                  } items-start md:items-center`}
                >
                  {/* Timeline bullet dot */}
                  <div className="absolute left-4 md:left-1/2 w-8 h-8 rounded-full bg-black border-2 border-neon-cyan -translate-x-1/2 flex items-center justify-center z-30 shadow-[0_0_10px_rgba(0,242,254,0.6)]">
                    <GraduationCap size={14} className="text-neon-cyan" />
                  </div>

                  {/* Spacer for vertical align */}
                  <div className="w-full md:w-1/2 hidden md:block" />

                  {/* Info Card */}
                  <motion.div 
                    initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="w-full md:w-[calc(50%-2rem)] ml-12 md:ml-0 glass-panel p-6 sm:p-8 hover:border-neon-cyan/40 transition-colors duration-300"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[10px] font-mono tracking-widest text-neon-purple uppercase bg-neon-purple/5 px-2 py-0.5 border border-neon-purple/20 rounded">
                        {edu.semester}
                      </span>
                      <span className="flex items-center text-[10px] font-mono text-slate-400">
                        <Calendar size={12} className="mr-1.5 text-neon-cyan" />
                        {edu.period}
                      </span>
                    </div>

                    <h3 className="font-orbitron font-extrabold text-sm sm:text-base text-slate-100 tracking-wider mb-1">
                      {edu.title}
                    </h3>
                    <h4 className="font-mono text-xs text-neon-cyan mb-4">
                      {edu.institution}
                    </h4>

                    <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-4">
                      {edu.details}
                    </p>

                    {/* Highlights bullet grid */}
                    <div className="space-y-2 pt-4 border-t border-cyber-border/40">
                      {edu.highlights.map((h, i) => (
                        <div key={i} className="flex items-start text-xs text-slate-400">
                          <BookOpen size={12} className="mt-1 mr-2 text-neon-purple shrink-0" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
