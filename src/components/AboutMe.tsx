'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Cpu, Lightbulb, Shield, Code, LineChart, Award } from 'lucide-react';

const pillars = [
  { icon: Lightbulb, title: 'Creativity', desc: 'Envisioning out-of-the-box approaches to complex digital challenges.' },
  { icon: Cpu, title: 'Automation', desc: 'Streamlining repetitive processes to maximize efficiency and speed.' },
  { icon: Brain, title: 'Intelligent Systems', desc: 'Designing cognitive agents that learn, adapt, and make predictions.' },
  { icon: Shield, title: 'Problem Solving', desc: 'Tackling technical hurdles with solid algorithms and secure networking.' },
];

const stats = [
  { value: '15+', label: 'Projects Completed', icon: Code, color: 'text-neon-cyan' },
  { value: '20+', label: 'Tech Stack Learned', icon: Cpu, color: 'text-indigo-400' },
  { value: '8+', label: 'AI Systems Built', icon: Brain, color: 'text-neon-purple' },
  { value: '12+', label: 'Certifications', icon: Award, color: 'text-neon-pink' },
  { value: '92%', label: 'Learning Progress', icon: LineChart, color: 'text-emerald-400' },
];

const coreActivities = [
  'AI projects & neural nets',
  'Machine learning systems',
  'Automation scripts',
  'Recommendation platforms',
  'Dashboard & BI systems',
  'Intelligent voice/chat assistants',
];

export default function AboutMe() {
  return (
    <section id="about" className="relative py-24 bg-cyber-bg overflow-hidden">
      {/* Background visual indicators */}
      <div className="cyber-grid absolute inset-0 opacity-10 pointer-events-none" />
      <div className="glow-orb bg-neon-purple/10 w-[300px] h-[300px] top-[20%] right-[5%]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-orbitron font-extrabold tracking-wide uppercase"
          >
            &gt; <span className="bg-gradient-to-r from-slate-100 to-slate-400 bg-clip-text text-transparent">About Me</span>
          </motion.h2>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-cyan to-neon-purple mx-auto mt-4 rounded-full shadow-[0_0_8px_rgba(0,242,254,0.5)]" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Biography and Pillars */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-panel p-6 sm:p-8 border-l-4 border-l-neon-cyan"
            >
              <h3 className="font-orbitron font-bold text-lg text-slate-100 mb-4 tracking-wider uppercase text-neon-cyan">
                Who is Vishwajith?
              </h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
                Vishwajith is an enthusiastic Artificial Intelligence and Data Science student passionate about building intelligent systems and futuristic technology platforms. He enjoys exploring Machine Learning, AI automation, web technologies, database systems, networking, and data visualization.
              </p>
              
              <h4 className="font-mono text-xs text-slate-400 uppercase tracking-widest mb-3">Active Focus Areas:</h4>
              <div className="flex flex-wrap gap-2">
                {coreActivities.map((act, i) => (
                  <span 
                    key={i} 
                    className="px-3 py-1 rounded bg-slate-900/60 border border-cyber-border text-xs text-slate-300 hover:border-neon-purple/40 hover:text-neon-purple transition-all duration-300"
                  >
                    // {act}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Core Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {pillars.map((pil, index) => {
                const Icon = pil.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="glass-panel glass-panel-hover p-5"
                  >
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-neon-cyan/20 to-neon-purple/20 flex items-center justify-center border border-neon-cyan/30 mb-3 text-neon-cyan">
                      <Icon size={20} />
                    </div>
                    <h4 className="font-orbitron font-bold text-sm text-slate-200 mb-1">{pil.title}</h4>
                    <p className="text-slate-400 text-xs leading-relaxed">{pil.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Statistics Grid */}
          <div className="lg:col-span-5 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-panel p-6 sm:p-8"
            >
              <h3 className="font-orbitron font-bold text-lg text-slate-100 mb-6 tracking-wider uppercase text-neon-purple">
                System Diagnostics // Stats
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {stats.map((stat, i) => {
                  const Icon = stat.icon;
                  return (
                    <div 
                      key={i} 
                      className={`p-4 rounded-lg bg-black/40 border border-cyber-border/60 hover:border-slate-800 flex items-center space-x-4 transition-all duration-300 ${
                        i === stats.length - 1 ? 'sm:col-span-2' : ''
                      }`}
                    >
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center bg-slate-900 border border-slate-800 ${stat.color}`}>
                        <Icon size={18} />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-2xl font-orbitron font-extrabold text-white tracking-tight">
                          {stat.value}
                        </span>
                        <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400">
                          {stat.label}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Holographic activity bar */}
              <div className="mt-8 pt-6 border-t border-cyber-border/40">
                <div className="flex justify-between items-center mb-2 text-[10px] font-mono text-slate-400">
                  <span>SYSTEM OVERLOAD LIMIT:</span>
                  <span className="text-neon-cyan">8.4% CAP</span>
                </div>
                <div className="h-2 w-full bg-slate-950 rounded-full overflow-hidden border border-cyber-border/40">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: '92%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, ease: 'easeOut' }}
                    className="h-full bg-gradient-to-r from-neon-cyan via-indigo-500 to-neon-purple shadow-[0_0_8px_rgba(0,242,254,0.6)]"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>

      </div>
    </section>
  );
}
