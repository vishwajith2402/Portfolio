'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Shield, Brain, Cpu, MessageSquare } from 'lucide-react';

const navItems = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'terminal', label: 'Terminal' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('hero');
  const [scrolled, setScrolled] = useState(false);
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    // Clock for status diagnostics
    const updateTime = () => {
      const d = new Date();
      setCurrentTime(d.toUTCString().replace('GMT', 'UTC'));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Simple intersection observer simulation
      const sections = navItems.map(item => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'py-3 bg-cyber-bg/75 backdrop-blur-md border-b border-cyber-border' 
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        {/* Logo Branding */}
        <div 
          onClick={() => handleScrollTo('hero')}
          className="flex items-center space-x-2 cursor-pointer group"
        >
          <div className="relative w-8 h-8 rounded-lg bg-gradient-to-tr from-neon-cyan to-neon-purple p-[1px] flex items-center justify-center shadow-[0_0_10px_rgba(0,242,254,0.3)]">
            <div className="w-full h-full rounded-lg bg-cyber-bg flex items-center justify-center overflow-hidden">
              <span className="font-orbitron font-bold text-sm bg-gradient-to-r from-neon-cyan to-neon-purple bg-clip-text text-transparent group-hover:scale-110 transition-transform">
                VP
              </span>
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-orbitron font-bold tracking-wider text-xs md:text-sm text-slate-100 group-hover:text-neon-cyan transition-colors">
              VISHWAJITH.AI
            </span>
            <span className="text-[9px] text-slate-400 font-mono tracking-widest flex items-center space-x-1">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping mr-1" />
              SYSTEM ACTIVE
            </span>
          </div>
        </div>

        {/* Desktop Navigation Link Tabs */}
        <nav className="hidden md:flex items-center space-x-1 bg-cyber-card border border-cyber-border rounded-full p-1 backdrop-blur-md">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleScrollTo(item.id)}
              className={`relative px-4 py-1.5 rounded-full text-xs font-medium tracking-wide uppercase transition-all duration-200 ${
                activeSection === item.id
                  ? 'text-neon-cyan'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {activeSection === item.id && (
                <motion.div
                  layoutId="activeNavIndicator"
                  className="absolute inset-0 bg-gradient-to-r from-neon-cyan/10 to-neon-purple/10 border border-neon-cyan/30 rounded-full shadow-[0_0_8px_rgba(0,242,254,0.1)]"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              {item.label}
            </button>
          ))}
        </nav>

        {/* Diagnostic Monitor Widgets */}
        <div className="hidden lg:flex items-center space-x-4 text-[10px] font-mono text-slate-400 border-l border-cyber-border pl-4">
          <div className="flex flex-col">
            <span>PING: <span className="text-neon-cyan">18ms</span></span>
            <span>CLOCK: <span className="text-slate-300">{currentTime || 'SYS_SYNC'}</span></span>
          </div>
        </div>

        {/* Mobile menu - compact version */}
        <div className="flex md:hidden items-center space-x-2">
          {/* Quick shortcuts for mobile */}
          <button 
            onClick={() => handleScrollTo('terminal')} 
            className="p-1.5 border border-cyber-border rounded-md bg-cyber-card/80 text-neon-cyan"
            title="Terminal"
          >
            <Terminal size={16} />
          </button>
          <button 
            onClick={() => handleScrollTo('projects')} 
            className="p-1.5 border border-cyber-border rounded-md bg-cyber-card/80 text-neon-purple"
            title="Projects"
          >
            <Cpu size={16} />
          </button>
          <button 
            onClick={() => handleScrollTo('contact')} 
            className="p-1.5 border border-cyber-border rounded-md bg-cyber-card/80 text-slate-300"
            title="Contact"
          >
            <MessageSquare size={16} />
          </button>
        </div>
      </div>
    </motion.header>
  );
}
