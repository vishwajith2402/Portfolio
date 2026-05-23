'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Network, Search, GitBranch, Target, Flame } from 'lucide-react';

const roadmapSteps = [
  {
    phase: '01',
    title: 'Theoretical Foundations',
    subtitle: 'Statistics & Math for AI',
    icon: Search,
    desc: 'Deep diving into linear algebra, calculus, and mathematical modeling. Gaining clarity on probability distributions and statistical inference necessary for machine learning architectures.',
    status: 'COMPLETED'
  },
  {
    phase: '02',
    title: 'Algorithmic Mastery',
    subtitle: 'Data Structures & Logic',
    icon: GitBranch,
    desc: 'Structuring algorithms, optimization models, ER-Diagram databases, and normalized architectures. Practicing problem-solving across Python, R, and Java modules.',
    status: 'COMPLETED'
  },
  {
    phase: '03',
    title: 'Model Engineering',
    subtitle: 'ML Training & Validation',
    icon: Network,
    desc: 'Applying regression, classification, random forests, and gradient boosting (XGBoost). Designing validation routines with Caret, Scikit-Learn, and visualizing trends using ggplot2.',
    status: 'IN PROGRESS'
  },
  {
    phase: '04',
    title: 'Cognitive Automation',
    subtitle: 'AI Assistants & Dashboards',
    icon: Target,
    desc: 'Building intelligent desktop/web assistants (Phoenix Assistant), full-stack cloud storages, and real-time visualization dashboards (Tableau/Power BI) for visual intelligence.',
    status: 'PLANNING'
  }
];

export default function LearningJourney() {
  return (
    <section id="journey" className="relative py-24 bg-cyber-bg overflow-hidden border-t border-cyber-border/20">
      <div className="cyber-grid absolute inset-0 opacity-10 pointer-events-none" />
      <div className="glow-orb bg-neon-cyan/5 w-[500px] h-[500px] top-1/4 left-1/4" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-orbitron font-extrabold tracking-wide uppercase"
          >
            &gt; <span className="bg-gradient-to-r from-slate-100 to-slate-400 bg-clip-text text-transparent">Learning Roadmap</span>
          </motion.h2>
          <p className="text-slate-400 font-mono text-xs mt-2 uppercase tracking-widest">// CONTINUOUS GROWTH & PROBLEM-SOLVING METHODOLOGY</p>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-cyan to-neon-purple mx-auto mt-4 rounded-full shadow-[0_0_8px_rgba(0,242,254,0.5)]" />
        </div>

        {/* Roadmap Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {roadmapSteps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-panel p-6 flex flex-col justify-between h-[360px] hover:border-neon-cyan/40 transition-all duration-300 relative group"
              >
                {/* Neon vertical status marker */}
                <div className={`absolute top-0 left-6 right-6 h-0.5 ${
                  step.status === 'COMPLETED' 
                    ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]'
                    : step.status === 'IN PROGRESS'
                    ? 'bg-neon-cyan shadow-[0_0_8px_rgba(0,242,254,0.5)]'
                    : 'bg-slate-800'
                }`} />

                <div>
                  <div className="flex justify-between items-center mb-6">
                    <span className="font-orbitron font-extrabold text-3xl text-slate-800 group-hover:text-neon-cyan/20 transition-colors">
                      {step.phase}
                    </span>
                    <span className={`text-[8px] font-mono tracking-widest px-2 py-0.5 rounded border ${
                      step.status === 'COMPLETED'
                        ? 'border-emerald-500/30 bg-emerald-500/5 text-emerald-400'
                        : step.status === 'IN PROGRESS'
                        ? 'border-neon-cyan/30 bg-neon-cyan/5 text-neon-cyan'
                        : 'border-slate-800 bg-slate-900/50 text-slate-500'
                    }`}>
                      {step.status}
                    </span>
                  </div>

                  <div className="flex items-center space-x-2 text-neon-cyan mb-2">
                    <Icon size={16} />
                    <h3 className="font-orbitron font-bold text-xs text-slate-200 tracking-wider">
                      {step.title}
                    </h3>
                  </div>

                  <h4 className="font-mono text-[10px] text-slate-400 uppercase tracking-wider mb-4">
                    {step.subtitle}
                  </h4>

                  <p className="text-slate-400 text-xs leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <div className="flex items-center space-x-1.5 text-[9px] font-mono text-slate-500 border-t border-cyber-border/40 pt-4">
                  <Flame size={10} className={step.status === 'IN PROGRESS' ? 'text-neon-cyan animate-pulse' : ''} />
                  <span>METHODOLOGY: PROJECT_BASED</span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
