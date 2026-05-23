'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, ExternalLink, Search, Cpu, Database, Layout, ShieldAlert } from 'lucide-react';
import TiltCard from '@/components/TiltCard';
import HUDFrame from '@/components/HUDFrame';

interface Project {
  id: string;
  title: string;
  category: 'ai-ml' | 'web-automation' | 'dashboards';
  categoryLabel: string;
  tech: string[];
  desc: string;
  features: string[];
  github: string;
  demo: string;
  glowColor: string;
  icon: React.ElementType;
}

const projects: Project[] = [
  {
    id: 'traffic-prediction',
    title: 'Traffic Prediction System',
    category: 'ai-ml',
    categoryLabel: 'AI & Machine Learning',
    tech: ['R Programming', 'Random Forest', 'Caret', 'ggplot2', 'Shiny'],
    desc: 'Machine learning-based traffic forecasting system designed for intelligent traffic analysis and congestion prediction.',
    features: ['Congestion forecasting', 'Interactive map visualizations', 'Shiny dashboard UI', 'Time-series forecasting models'],
    github: 'https://github.com/vishwajith2402?tab=repositories',
    demo: '#',
    glowColor: 'shadow-cyan-500/20 hover:border-cyan-500/40',
    icon: Cpu,
  },
  {
    id: 'studyflow-ai',
    title: 'StudyFlow AI Planner',
    category: 'web-automation',
    categoryLabel: 'Web & Automation',
    tech: ['React', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'MongoDB'],
    desc: 'AI-powered smart study planner and productivity management platform to optimize academic schedules.',
    features: ['Automated study scheduling', 'AI progress suggestions', 'Kanban productivity boards', 'Task analytics indicators'],
    github: 'https://github.com/vishwajithprem-stack?tab=repositories',
    demo: '#',
    glowColor: 'shadow-purple-500/20 hover:border-purple-500/40',
    icon: Layout,
  },
  {
    id: 'phoenix-ai',
    title: 'Phoenix AI Assistant',
    category: 'web-automation',
    categoryLabel: 'Web & Automation',
    tech: ['Python', 'SpeechRecognition', 'Pyttsx3', 'OpenCV', 'Automation API'],
    desc: 'Jarvis-inspired intelligent AI assistant system with desktop automation and speech interaction capabilities.',
    features: ['Voice control & execution', 'Smart application launching', 'Vision detection controls', 'Automated web searches'],
    github: 'https://github.com/vishwajithprem-stack?tab=repositories',
    demo: '#',
    glowColor: 'shadow-pink-500/20 hover:border-pink-500/40',
    icon: Cpu,
  },
  {
    id: 'credit-card-fraud',
    title: 'Credit Card Fraud Detection',
    category: 'ai-ml',
    categoryLabel: 'AI & Machine Learning',
    tech: ['Python', 'Scikit-Learn', 'XGBoost', 'Pandas', 'Imbalanced-Learn'],
    desc: 'Machine learning system for detecting fraudulent credit card transactions using predictive modeling and data balancing.',
    features: ['SMOTE data rebalancing', 'Real-time anomaly identification', 'High precision-recall rates', 'XGBoost ensemble classifier'],
    github: 'https://github.com/vishwajith2402?tab=repositories',
    demo: '#',
    glowColor: 'shadow-blue-500/20 hover:border-blue-500/40',
    icon: ShieldAlert,
  },
  {
    id: 'product-recommendation',
    title: 'Product Recommendation Engine',
    category: 'ai-ml',
    categoryLabel: 'AI & Machine Learning',
    tech: ['Python', 'Collaborative Filtering', 'TF-IDF', 'Scikit-Learn', 'Flask'],
    desc: 'AI-powered engine suggesting products to users based on behavioral analysis and item similarity networks.',
    features: ['User-based & Item-based filtering', 'Content-based text matching', 'RESTful API integration', 'Cold-start mitigations'],
    github: 'https://github.com/vishwajith2402?tab=repositories',
    demo: '#',
    glowColor: 'shadow-emerald-500/20 hover:border-emerald-500/40',
    icon: Database,
  },
  {
    id: 'movie-recommendation',
    title: 'Movie Recommendation Platform',
    category: 'ai-ml',
    categoryLabel: 'AI & Machine Learning',
    tech: ['Python', 'Cosine Similarity', 'Streamlit', 'TMDB API', 'Pandas'],
    desc: 'Interactive platform providing personalized movie recommendations using correlation matrices and metadata clusters.',
    features: ['Cosine similarity algorithms', 'Live poster fetching from TMDB', 'Interactive Streamlit UI', 'Genre-based filtering'],
    github: 'https://github.com/vishwajith2402?tab=repositories',
    demo: '#',
    glowColor: 'shadow-orange-500/20 hover:border-orange-500/40',
    icon: Database,
  },
  {
    id: 'crime-data-analysis',
    title: 'Crime Data Analysis Dashboard',
    category: 'dashboards',
    categoryLabel: 'BI & Dashboards',
    tech: ['Tableau', 'Data Cleaning', 'Geospatial Mapping', 'Excel'],
    desc: 'Interactive, Tableau-based business intelligence dashboard visualizing crime trends, hotspot maps, and demographics.',
    features: ['Geographic crime hotspot maps', 'Temporal crime distribution graphs', 'Interactive filter parameters', 'Actionable security insights'],
    github: 'https://github.com/vishwajith2402?tab=repositories',
    demo: '#',
    glowColor: 'shadow-indigo-500/20 hover:border-indigo-500/40',
    icon: Layout,
  },
  {
    id: 'storage-cloud',
    title: 'Storage Cloud Platform',
    category: 'web-automation',
    categoryLabel: 'Web & Automation',
    tech: ['React', 'TypeScript', 'Node.js', 'Express', 'Firebase'],
    desc: 'Modern cloud storage platform featuring a futuristic dashboard interface, file sharing, and folder structure controls.',
    features: ['Drag-and-drop file uploads', 'Real-time progress bars', 'Futuristic UI folder navigation', 'Secure authorization controls'],
    github: 'https://github.com/vishwajithprem-stack?tab=repositories',
    demo: '#',
    glowColor: 'shadow-rose-500/20 hover:border-rose-500/40',
    icon: Layout,
  },
];

export default function Projects() {
  const [filter, setFilter] = useState<'all' | 'ai-ml' | 'web-automation' | 'dashboards'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory = filter === 'all' || project.category === filter;
      const matchesSearch = 
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.tech.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [filter, searchQuery]);

  return (
    <section id="projects" className="relative py-24 bg-cyber-bg overflow-hidden border-t border-cyber-border/20">
      <div className="cyber-grid absolute inset-0 opacity-10 pointer-events-none" />
      <div className="glow-orb bg-neon-cyan/5 w-[500px] h-[500px] top-[10%] left-1/3" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-orbitron font-extrabold tracking-wide uppercase"
          >
            &gt; <span className="bg-gradient-to-r from-slate-100 to-slate-400 bg-clip-text text-transparent">Project Hub</span>
          </motion.h2>
          <p className="text-slate-400 font-mono text-xs mt-2 uppercase tracking-widest">// SYSTEM APPLICATIONS & INTELLECTUAL PORTFOLIO</p>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-cyan to-neon-purple mx-auto mt-4 rounded-full shadow-[0_0_8px_rgba(0,242,254,0.5)]" />
        </div>

        {/* Filter Toolbar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-10 bg-cyber-card/60 border border-cyber-border/40 p-4 rounded-xl backdrop-blur-md">
          {/* Category Filters */}
          <div className="flex flex-wrap gap-2">
            {(['all', 'ai-ml', 'web-automation', 'dashboards'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-mono tracking-wider transition-all uppercase ${
                  filter === cat
                    ? 'bg-neon-cyan/20 text-neon-cyan border border-neon-cyan/50 shadow-[0_0_8px_rgba(0,242,254,0.2)]'
                    : 'bg-black/30 border border-cyber-border/40 text-slate-400 hover:text-slate-200'
                }`}
              >
                {cat === 'all' ? 'All Systems' : cat.replace('-', ' ')}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
            <input
              type="text"
              placeholder="Search stack or title..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-1.5 bg-black/40 border border-cyber-border/40 rounded-lg text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-neon-cyan focus:shadow-[0_0_10px_rgba(0,242,254,0.2)] transition-all font-mono"
            />
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((proj) => {
              const ProjIcon = proj.icon;
              return (
                <motion.div
                  layout
                  key={proj.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="h-full"
                >
                  <TiltCard 
                    className="h-full cursor-pointer"
                    onClick={() => window.open(proj.github, '_blank')}
                  >
                    <HUDFrame tag={proj.id.toUpperCase().replace('-', '_')} className={`glass-panel p-6 flex flex-col justify-between h-full bg-cyber-card/40 transition-all duration-300 hover:shadow-lg ${proj.glowColor}`}>
                      <div className="space-y-4">
                        {/* Header */}
                        <div className="flex justify-between items-start">
                          <span className="text-[9px] font-mono tracking-widest text-neon-cyan bg-neon-cyan/5 px-2 py-0.5 border border-neon-cyan/10 rounded">
                            {proj.categoryLabel}
                          </span>
                          <div className="flex space-x-2 text-slate-400">
                            <a 
                              href={proj.github} 
                              target="_blank" 
                              rel="noreferrer" 
                              onClick={(e) => e.stopPropagation()} 
                              className="hover:text-neon-cyan transition-colors"
                              title="View Repository"
                            >
                              <Github size={16} />
                            </a>
                            <a 
                              href={proj.demo} 
                              onClick={(e) => {
                                e.stopPropagation();
                                if (proj.demo === '#') alert('Mock Live Environment Initializing...');
                              }} 
                              className="hover:text-neon-cyan transition-colors"
                              title="View Demo"
                            >
                              <ExternalLink size={16} />
                            </a>
                          </div>
                        </div>

                        {/* Title */}
                        <div className="flex items-center space-x-2">
                          <div className="p-1.5 bg-black/40 rounded border border-cyber-border text-neon-purple group-hover:text-neon-cyan transition-colors">
                            <ProjIcon size={16} />
                          </div>
                          <h3 className="font-orbitron font-extrabold text-sm text-slate-100 group-hover:text-neon-cyan transition-colors">
                            {proj.title}
                          </h3>
                        </div>

                        {/* Description */}
                        <p className="text-slate-400 text-xs leading-relaxed line-clamp-3">
                          {proj.desc}
                        </p>

                        {/* Features checklist */}
                        <ul className="text-[10px] font-mono text-slate-500 space-y-1 pt-1 border-t border-cyber-border/40">
                          {proj.features.slice(0, 3).map((f, i) => (
                            <li key={i} className="flex items-start">
                              <span className="text-neon-cyan mr-1.5">&gt;</span>
                              <span className="truncate">{f}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Technology Tags */}
                      <div className="flex flex-wrap gap-1.5 pt-4 mt-4 border-t border-cyber-border/20">
                        {proj.tech.map((t) => (
                          <span 
                            key={t} 
                            className="text-[9px] font-mono bg-slate-900 px-2 py-0.5 rounded text-slate-300 border border-slate-800"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </HUDFrame>
                  </TiltCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Empty Search Feedback */}
        {filteredProjects.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20 bg-cyber-card border border-dashed border-cyber-border rounded-xl"
          >
            <p className="font-mono text-xs text-slate-400 uppercase tracking-widest">
              [ ERROR: NO_PROJECTS_FOUND_MATCHING_QUERY ]
            </p>
          </motion.div>
        )}

      </div>
    </section>
  );
}
