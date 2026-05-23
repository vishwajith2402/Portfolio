'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, BrainCircuit, Globe2, Database, Wrench } from 'lucide-react';

const skillCategories = [
  {
    id: 'programming',
    title: 'Programming Languages',
    icon: Code2,
    color: 'from-cyan-500/20 to-blue-500/20 border-cyan-500/30 text-cyan-400',
    skills: [
      { name: 'Python', level: 92 },
      { name: 'R Programming', level: 85 },
      { name: 'Java', level: 75 },
      { name: 'C Language', level: 80 },
      { name: 'SQL', level: 88 },
      { name: 'JavaScript', level: 82 },
    ],
  },
  {
    id: 'ai-ds',
    title: 'AI & Data Science',
    icon: BrainCircuit,
    color: 'from-purple-500/20 to-pink-500/20 border-purple-500/30 text-purple-400',
    skills: [
      { name: 'Machine Learning', level: 90 },
      { name: 'Data Analysis', level: 88 },
      { name: 'Data Visualization', level: 85 },
      { name: 'Predictive Modeling', level: 86 },
      { name: 'XGBoost & Ensembles', level: 80 },
      { name: 'Data Preprocessing', level: 87 },
    ],
  },
  {
    id: 'web',
    title: 'Web Technologies',
    icon: Globe2,
    color: 'from-blue-500/20 to-indigo-500/20 border-blue-500/30 text-blue-400',
    skills: [
      { name: 'React', level: 84 },
      { name: 'TypeScript', level: 80 },
      { name: 'Tailwind CSS', level: 90 },
      { name: 'HTML5 / CSS3', level: 92 },
      { name: 'Next.js', level: 82 },
    ],
  },
  {
    id: 'db-net',
    title: 'Database & Networking',
    icon: Database,
    color: 'from-emerald-500/20 to-teal-500/20 border-emerald-500/30 text-emerald-400',
    skills: [
      { name: 'DBMS / RDBMS', level: 88 },
      { name: 'ER Diagrams & Normalization', level: 85 },
      { name: 'TCP/IP Protocol Suite', level: 82 },
      { name: 'OSI Reference Model', level: 80 },
      { name: 'MySQL', level: 86 },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    icon: Wrench,
    color: 'from-orange-500/20 to-rose-500/20 border-orange-500/30 text-orange-400',
    skills: [
      { name: 'Tableau', level: 82 },
      { name: 'Power BI', level: 78 },
      { name: 'VS Code & RStudio', level: 90 },
      { name: 'GitHub & Git version control', level: 86 },
      { name: 'Linux / Command Line', level: 75 },
    ],
  },
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  return (
    <section id="skills" className="relative py-24 bg-cyber-bg overflow-hidden">
      <div className="cyber-grid absolute inset-0 opacity-10 pointer-events-none" />
      <div className="glow-orb bg-neon-cyan/10 w-[300px] h-[300px] bottom-[20%] left-[5%]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-orbitron font-extrabold tracking-wide uppercase"
          >
            &gt; <span className="bg-gradient-to-r from-slate-100 to-slate-400 bg-clip-text text-transparent">Technical Skills</span>
          </motion.h2>
          <p className="text-slate-400 font-mono text-xs mt-2 uppercase tracking-widest">// COGNITIVE TECH-STACK AND SYSTEM EXPERTISE</p>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-cyan to-neon-purple mx-auto mt-4 rounded-full shadow-[0_0_8px_rgba(0,242,254,0.5)]" />
        </div>

        {/* Filter Tabs for quick focus */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <button
            onClick={() => setActiveCategory(null)}
            className={`px-4 py-2 rounded-lg text-xs font-mono tracking-wider transition-all duration-300 ${
              activeCategory === null
                ? 'bg-gradient-to-r from-neon-cyan to-neon-blue text-slate-900 border-none shadow-[0_0_15px_rgba(0,242,254,0.3)]'
                : 'bg-cyber-card border border-cyber-border text-slate-400 hover:text-slate-200'
            }`}
          >
            [ ALL_SYSTEMS ]
          </button>
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-lg text-xs font-mono tracking-wider transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'bg-gradient-to-r from-neon-cyan to-neon-blue text-slate-900 border-none shadow-[0_0_15px_rgba(0,242,254,0.3)]'
                  : 'bg-cyber-card border border-cyber-border text-slate-400 hover:text-slate-200'
              }`}
            >
              [ {cat.title.split(' ')[0].toUpperCase()} ]
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories
            .filter((cat) => activeCategory === null || cat.id === activeCategory)
            .map((cat, catIndex) => {
              const Icon = cat.icon;
              return (
                <motion.div
                  key={cat.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className={`glass-panel p-6 border-t-2 bg-gradient-to-b ${cat.color}`}
                >
                  {/* Category Header */}
                  <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-cyber-border/40">
                    <div className="p-2 bg-black/40 rounded-lg border border-cyber-border/80">
                      <Icon size={18} />
                    </div>
                    <h3 className="font-orbitron font-extrabold text-sm tracking-wider uppercase text-slate-200">
                      {cat.title}
                    </h3>
                  </div>

                  {/* Skills Progress Bars */}
                  <div className="space-y-4">
                    {cat.skills.map((skill, skillIndex) => (
                      <div key={skill.name} className="space-y-1">
                        <div className="flex justify-between text-xs font-mono">
                          <span className="text-slate-300 font-medium">{skill.name}</span>
                          <span className="text-neon-cyan">{skill.level}%</span>
                        </div>
                        <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden border border-cyber-border/20">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.2, ease: 'easeOut', delay: skillIndex * 0.05 }}
                            className="h-full bg-gradient-to-r from-neon-cyan to-neon-purple shadow-[0_0_4px_rgba(0,242,254,0.4)]"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
        </div>

      </div>
    </section>
  );
}
