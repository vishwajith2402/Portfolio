'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Trophy, Brain, Shield, Terminal, MonitorPlay, Zap, HeartHandshake, Compass, FileSpreadsheet } from 'lucide-react';

const interests = [
  { name: 'Artificial Intelligence', icon: Brain, color: 'text-neon-cyan' },
  { name: 'Machine Learning', icon: Zap, color: 'text-indigo-400' },
  { name: 'Data Science', icon: FileSpreadsheet, color: 'text-neon-purple' },
  { name: 'Automation', icon: Terminal, color: 'text-neon-pink' },
  { name: 'AI Assistants', icon: Sparkles, color: 'text-emerald-400' },
  { name: 'Cybersecurity', icon: Shield, color: 'text-rose-400' },
  { name: 'Dashboard Development', icon: Trophy, color: 'text-amber-400' },
  { name: 'Gaming Technology', icon: MonitorPlay, color: 'text-sky-400' },
];

const strengths = [
  {
    title: 'Fast Learner & Adaptive',
    desc: 'Rapidly absorbing new tech stacks, methodologies, and architectural patterns.',
    metric: '98%',
    icon: Zap,
  },
  {
    title: 'Creative Thinker & Innovator',
    desc: 'Bringing unique UX patterns and smart automation ideas to traditional software pipelines.',
    metric: 'A+',
    icon: Sparkles,
  },
  {
    title: 'Analytical Mindset',
    desc: 'Breaking down large systems into manageable pipelines; diagnosing data leaks and training issues.',
    metric: 'LOGIC',
    icon: Brain,
  },
  {
    title: 'Collaborative Team Player',
    desc: 'Active communicator who works closely with designers, backend developers, and product testers.',
    metric: 'SYNCED',
    icon: HeartHandshake,
  },
];

export default function InterestsAndAchievements() {
  return (
    <section id="interests-strengths" className="relative py-24 bg-cyber-bg overflow-hidden border-t border-cyber-border/20">
      <div className="cyber-grid absolute inset-0 opacity-10 pointer-events-none" />
      <div className="glow-orb bg-neon-cyan/5 w-[300px] h-[300px] top-[10%] right-[10%]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Interests */}
          <div className="lg:col-span-5 space-y-6">
            <div className="mb-8">
              <motion.h2
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-2xl sm:text-3xl font-orbitron font-extrabold tracking-wide uppercase text-slate-200"
              >
                &gt; <span className="text-neon-cyan">Interests</span>
              </motion.h2>
              <div className="w-16 h-1 bg-neon-cyan mt-3 rounded-full shadow-[0_0_8px_rgba(0,242,254,0.5)]" />
              <p className="text-slate-400 text-xs font-mono mt-3 uppercase">// SCI-FI FRONTIERS & FUTURE TECH PASSIONS</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {interests.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    className="p-4 rounded-lg bg-cyber-card border border-cyber-border/40 flex flex-col justify-between hover:border-neon-cyan/40 hover:shadow-[0_0_15px_rgba(0,242,254,0.1)] transition-all duration-300 cursor-default"
                  >
                    <div className={`w-8 h-8 rounded bg-slate-950 flex items-center justify-center border border-slate-800 ${item.color} mb-3`}>
                      <Icon size={16} />
                    </div>
                    <span className="font-orbitron font-bold text-xs text-slate-200">
                      {item.name}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Achievements & Strengths */}
          <div className="lg:col-span-7 space-y-6">
            <div className="mb-8">
              <motion.h2
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-2xl sm:text-3xl font-orbitron font-extrabold tracking-wide uppercase text-slate-200"
              >
                &gt; <span className="text-neon-purple">Strengths</span>
              </motion.h2>
              <div className="w-16 h-1 bg-neon-purple mt-3 rounded-full shadow-[0_0_8px_rgba(189,0,255,0.5)]" />
              <p className="text-slate-400 text-xs font-mono mt-3 uppercase">// CORE COGNITIVE CAPABILITIES</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {strengths.map((str, index) => {
                const Icon = str.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="glass-panel p-5 hover:border-neon-purple/40 hover:shadow-[0_0_15px_rgba(189,0,255,0.1)] transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex justify-between items-center mb-4">
                        <div className="w-8 h-8 rounded bg-slate-950 border border-slate-800 flex items-center justify-center text-neon-purple">
                          <Icon size={16} />
                        </div>
                        <span className="font-mono text-xs font-extrabold text-neon-purple">
                          [{str.metric}]
                        </span>
                      </div>
                      <h3 className="font-orbitron font-bold text-xs sm:text-sm text-slate-200 mb-2">
                        {str.title}
                      </h3>
                      <p className="text-slate-400 text-xs leading-relaxed">
                        {str.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
