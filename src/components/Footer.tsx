'use client';

import React from 'react';
import { Github, Linkedin, Instagram, Mail, ArrowUp } from 'lucide-react';

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-slate-950 border-t border-cyber-border/40 py-12 overflow-hidden z-20">
      <div className="cyber-grid absolute inset-0 opacity-5 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 flex flex-col md:flex-row justify-between items-center gap-8">
        
        {/* Left Branding */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-2">
          <div className="flex items-center space-x-2">
            <span className="font-orbitron font-extrabold text-sm text-slate-100 tracking-wider">
              VISHWAJITH.AI
            </span>
            <span className="text-[8px] font-mono text-neon-cyan px-1.5 py-0.5 border border-neon-cyan/20 bg-neon-cyan/5 rounded">
              v1.0.0
            </span>
          </div>
          <p className="text-[11px] text-slate-500 font-mono italic max-w-xs">
            “Continuous learning and consistent improvement lead to innovation and success.”
          </p>
        </div>

        {/* Center Navigation Shortcuts */}
        <div className="flex flex-wrap justify-center gap-6 font-mono text-[10px] text-slate-400 uppercase tracking-wider">
          <button onClick={() => handleScrollTo('hero')} className="hover:text-neon-cyan transition-colors">Home</button>
          <button onClick={() => handleScrollTo('about')} className="hover:text-neon-cyan transition-colors">About</button>
          <button onClick={() => handleScrollTo('skills')} className="hover:text-neon-cyan transition-colors">Skills</button>
          <button onClick={() => handleScrollTo('projects')} className="hover:text-neon-cyan transition-colors">Projects</button>
          <button onClick={() => handleScrollTo('education')} className="hover:text-neon-cyan transition-colors">Education</button>
          <button onClick={() => handleScrollTo('contact')} className="hover:text-neon-cyan transition-colors">Contact</button>
        </div>

        {/* Right Socials & Scroll to Top */}
        <div className="flex flex-col items-center md:items-end space-y-4">
          <div className="flex space-x-4 text-slate-500">
            <a href="https://github.com/vishwajith2402" target="_blank" rel="noreferrer" className="hover:text-neon-cyan transition-colors">
              <Github size={16} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-neon-cyan transition-colors">
              <Linkedin size={16} />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-neon-cyan transition-colors">
              <Instagram size={16} />
            </a>
            <a href="mailto:vishwajithprem@gmail.com" className="hover:text-neon-cyan transition-colors">
              <Mail size={16} />
            </a>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-[9px] font-mono text-slate-600">
              © {new Date().getFullYear()} VISHWAJITH PREMANAND. ALL SYSTEMS DEPLOYED.
            </span>
            <button 
              onClick={handleScrollToTop} 
              className="p-1.5 rounded bg-slate-900 border border-slate-800 text-slate-400 hover:text-neon-cyan hover:border-neon-cyan/40 transition-all"
              title="Return to System Core"
            >
              <ArrowUp size={12} />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
