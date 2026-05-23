'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Palette, Check } from 'lucide-react';

type Theme = 'cyan' | 'purple' | 'emerald';

const themes: { id: Theme; name: string; class: string; glow: string }[] = [
  { id: 'cyan', name: 'Cyan Core', class: 'bg-[#00f2fe]', glow: 'shadow-[0_0_10px_rgba(0,242,254,0.5)]' },
  { id: 'purple', name: 'Nebula Purple', class: 'bg-[#bd00ff]', glow: 'shadow-[0_0_10px_rgba(189,0,255,0.5)]' },
  { id: 'emerald', name: 'Bio Emerald', class: 'bg-[#10b981]', glow: 'shadow-[0_0_10px_rgba(16,185,129,0.5)]' },
];

export default function ThemeSelector() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTheme, setActiveTheme] = useState<Theme>('cyan');

  // Load theme on startup
  useEffect(() => {
    const savedTheme = localStorage.getItem('user-neon-theme') as Theme;
    if (savedTheme && ['cyan', 'purple', 'emerald'].includes(savedTheme)) {
      setActiveTheme(savedTheme);
      document.documentElement.setAttribute('data-theme', savedTheme);
    }
  }, []);

  const changeTheme = (theme: Theme) => {
    setActiveTheme(theme);
    localStorage.setItem('user-neon-theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  };

  return (
    <div className="fixed bottom-6 left-6 z-40 flex items-center space-x-3">
      {/* Theme selection options */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: -20, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -20, scale: 0.95 }}
            className="flex items-center space-x-2 bg-black/85 border border-cyber-border/80 px-3 py-2 rounded-xl backdrop-blur-md shadow-[0_0_20px_rgba(0,0,0,0.5)]"
          >
            {themes.map((theme) => (
              <button
                key={theme.id}
                onClick={() => changeTheme(theme.id)}
                className={`relative w-6 h-6 rounded-full cursor-pointer transition-all hover:scale-110 active:scale-95 ${theme.class} ${theme.glow} flex items-center justify-center`}
                title={theme.name}
              >
                {activeTheme === theme.id && (
                  <Check size={12} className="text-slate-900 font-extrabold" />
                )}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-4 rounded-full bg-cyber-card border border-cyber-border/80 text-slate-300 hover:text-neon-cyan hover:border-neon-cyan/50 hover:scale-110 active:scale-95 shadow-[0_0_15px_rgba(0,0,0,0.4)] transition-all duration-300 flex items-center justify-center cursor-pointer"
        title="Change Accent Theme"
      >
        <Palette size={20} className={isOpen ? 'text-neon-cyan' : ''} />
      </button>
    </div>
  );
}
