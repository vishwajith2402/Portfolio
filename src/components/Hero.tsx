'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Linkedin, Mail, Instagram, ArrowRight, Download, Terminal } from 'lucide-react';
import Image from 'next/image';
import MatrixRain from '@/components/MatrixRain';
import TiltCard from '@/components/TiltCard';
import HUDFrame from '@/components/HUDFrame';

const subtitles = [
  'AI & ML Engineer',
  'AI Systems Builder',
  'Automation Creator',
  'Data Science Enthusiast',
  'Future Technology Developer',
];

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % subtitles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  // Mock Resume download
  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = '#';
    link.setAttribute('download', 'Vishwajith_Premanand_Resume.pdf');
    const content = new Blob(['Mock Resume Content for Vishwajith Premanand - AI & ML Engineer'], { type: 'text/plain' });
    link.href = URL.createObjectURL(content);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden"
    >
      {/* Falling Code Overlay Background */}
      <MatrixRain />

      {/* Decorative Neon Blurs */}
      <div className="glow-orb bg-neon-cyan/20 w-[400px] h-[400px] top-[10%] left-[-10%]" />
      <div className="glow-orb bg-neon-purple/20 w-[400px] h-[400px] bottom-[10%] right-[-10%]" />
      
      <div className="cyber-grid absolute inset-0 opacity-20 pointer-events-none" />
      <div className="cyber-grid-dots absolute inset-0 opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left column - Info */}
        <div className="lg:col-span-7 flex flex-col space-y-6 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center self-center lg:self-start px-3 py-1 rounded-full border border-neon-cyan/30 bg-neon-cyan/5 text-neon-cyan text-xs font-mono tracking-widest"
          >
            <span className="w-2 h-2 rounded-full bg-neon-cyan animate-pulse mr-2" />
            V0.4.2 // INITIALIZATION COMPLETE
          </motion.div>

          <div className="space-y-2">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-6xl font-orbitron font-extrabold tracking-tight text-slate-100"
            >
              Hi, I’m <span className="bg-gradient-to-r from-neon-cyan via-indigo-400 to-neon-purple bg-clip-text text-transparent neon-text-cyan">Vishwajith</span>
            </motion.h1>

            {/* Rotating Subtitles */}
            <div className="h-10 sm:h-12 relative flex items-center justify-center lg:justify-start overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={index}
                  initial={{ y: 25, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -25, opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="absolute text-xl sm:text-2xl font-mono text-neon-cyan font-semibold tracking-wider"
                >
                  &gt; {subtitles[index]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-400 max-w-xl mx-auto lg:mx-0 text-sm sm:text-base leading-relaxed"
          >
            I build intelligent systems, AI-powered applications, automation platforms, and futuristic digital experiences that combine creativity, innovation, and technology.
          </motion.p>

          {/* Social Links & Call to Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2"
          >
            <button
              onClick={() => handleScrollTo('projects')}
              className="px-6 py-3 rounded-lg bg-gradient-to-r from-neon-cyan to-neon-blue text-slate-900 font-semibold text-sm hover:shadow-[0_0_20px_rgba(0,242,254,0.4)] transition-all duration-300 flex items-center group cursor-pointer"
            >
              View Projects
              <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button
              onClick={handleDownloadResume}
              className="px-6 py-3 rounded-lg border border-cyber-border bg-cyber-card/50 text-slate-200 font-semibold text-sm hover:bg-cyber-card hover:text-white transition-all flex items-center group cursor-pointer"
            >
              Download Resume
              <Download size={16} className="ml-2 group-hover:translate-y-0.5 transition-transform" />
            </button>

            <button
              onClick={() => handleScrollTo('contact')}
              className="px-6 py-3 rounded-lg border border-neon-purple/40 bg-neon-purple/5 text-neon-purple font-semibold text-sm hover:bg-neon-purple/15 transition-all flex items-center cursor-pointer"
            >
              Contact Me
            </button>
          </motion.div>

          {/* Social Media Icons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex items-center justify-center lg:justify-start space-x-6 pt-4 text-slate-400"
          >
            <a 
              href="https://github.com/vishwajith2402" 
              target="_blank" 
              rel="noreferrer" 
              className="hover:text-neon-cyan transition-colors"
              title="GitHub Profile 1"
            >
              <Github size={20} />
            </a>
            <a 
              href="https://github.com/vishwajithprem-stack" 
              target="_blank" 
              rel="noreferrer" 
              className="hover:text-neon-cyan transition-colors"
              title="GitHub Profile 2"
            >
              <Terminal size={20} />
            </a>
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noreferrer" 
              className="hover:text-neon-cyan transition-colors"
              title="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a 
              href="mailto:vishwajithprem@gmail.com" 
              className="hover:text-neon-cyan transition-colors"
              title="Gmail"
            >
              <Mail size={20} />
            </a>
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noreferrer" 
              className="hover:text-neon-cyan transition-colors"
              title="Instagram"
            >
              <Instagram size={20} />
            </a>
          </motion.div>
        </div>

        {/* Right column - Graphic */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="lg:col-span-5 flex justify-center"
        >
          <TiltCard className="w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96">
            <HUDFrame tag="SYS.AI_CORE" className="w-full h-full glass-panel overflow-hidden p-3 bg-cyber-card/60 shadow-[0_0_30px_var(--accent-glow-primary)]">
              <div className="relative w-full h-full rounded-lg overflow-hidden bg-black/40 relative flex items-center justify-center">
                <Image
                  src="/avatar.png"
                  alt="Vishwajith Premanand AI Hub"
                  fill
                  className="object-cover scale-105 group-hover:scale-110 transition-transform duration-700"
                  priority
                />
                
                {/* Overlay Scanning Line */}
                <div className="absolute left-0 w-full h-0.5 bg-neon-cyan/70 shadow-[0_0_8px_var(--accent-glow-primary-strong)] opacity-70 animate-[bounce_6s_infinite]" />
                
                {/* Tech diagnostic elements */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 px-3 py-1 rounded bg-black/80 border border-cyber-border/40 backdrop-blur-sm text-[8px] font-mono text-neon-cyan flex items-center space-x-1 tracking-widest">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                  <span>CORE.BRAIN: STABLE</span>
                </div>
              </div>
            </HUDFrame>
          </TiltCard>
        </motion.div>
      </div>
    </section>
  );
}
