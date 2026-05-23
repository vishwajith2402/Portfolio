'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, MapPin, Phone, Github, Linkedin, Instagram, ShieldCheck } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus('sending');

    // Simulate database post and return status
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });

      // Trigger high-tech success confetti!
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#00f2fe', '#bd00ff', '#ffffff']
      });
    }, 1200);
  };

  return (
    <section id="contact" className="relative py-24 bg-cyber-bg overflow-hidden border-t border-cyber-border/20">
      <div className="cyber-grid absolute inset-0 opacity-10 pointer-events-none" />
      <div className="glow-orb bg-neon-purple/10 w-[400px] h-[400px] bottom-[5%] left-[5%]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-orbitron font-extrabold tracking-wide uppercase"
          >
            &gt; <span className="bg-gradient-to-r from-slate-100 to-slate-400 bg-clip-text text-transparent">Establish Connection</span>
          </motion.h2>
          <p className="text-slate-400 font-mono text-xs mt-2 uppercase tracking-widest">// DECODE MESSAGE PACKETS & INQUIRE</p>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-cyan to-neon-purple mx-auto mt-4 rounded-full shadow-[0_0_8px_rgba(0,242,254,0.5)]" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-5xl mx-auto">
          
          {/* Left Column: Diagnostics info */}
          <div className="lg:col-span-5 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-panel p-6 sm:p-8"
            >
              <h3 className="font-orbitron font-extrabold text-sm text-slate-100 mb-6 uppercase tracking-wider text-neon-cyan">
                Contact Terminal Details
              </h3>

              <div className="space-y-6 text-slate-300">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded bg-slate-900 border border-slate-800 flex items-center justify-center text-neon-cyan shrink-0">
                    <Mail size={16} />
                  </div>
                  <div>
                    <h4 className="font-orbitron font-bold text-xs text-slate-400 uppercase">Secure Mailbox</h4>
                    <a href="mailto:vishwajithprem@gmail.com" className="text-xs sm:text-sm hover:text-neon-cyan transition-colors">
                      vishwajithprem@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded bg-slate-900 border border-slate-800 flex items-center justify-center text-neon-purple shrink-0">
                    <MapPin size={16} />
                  </div>
                  <div>
                    <h4 className="font-orbitron font-bold text-xs text-slate-400 uppercase">Geographical Coordinates</h4>
                    <p className="text-xs sm:text-sm text-slate-300">
                      Tamil Nadu, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded bg-slate-900 border border-slate-800 flex items-center justify-center text-neon-pink shrink-0">
                    <ShieldCheck size={16} />
                  </div>
                  <div>
                    <h4 className="font-orbitron font-bold text-xs text-slate-400 uppercase">Diagnostic Status</h4>
                    <p className="text-xs sm:text-sm text-emerald-400 font-mono">
                      SYS_AVAILABILITY: ONLINE
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Channels grid */}
              <div className="mt-8 pt-6 border-t border-cyber-border/40">
                <h4 className="font-orbitron font-bold text-xs text-slate-400 uppercase mb-4 tracking-wider">Social Channels</h4>
                <div className="flex space-x-4">
                  <a href="https://github.com/vishwajith2402" target="_blank" rel="noreferrer" className="w-8 h-8 rounded bg-slate-950 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-neon-cyan hover:border-neon-cyan/40 transition-all">
                    <Github size={16} />
                  </a>
                  <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded bg-slate-950 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-neon-cyan hover:border-neon-cyan/40 transition-all">
                    <Linkedin size={16} />
                  </a>
                  <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded bg-slate-950 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-neon-cyan hover:border-neon-cyan/40 transition-all">
                    <Instagram size={16} />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-panel p-6 sm:p-8"
            >
              <h3 className="font-orbitron font-extrabold text-sm text-slate-100 mb-6 uppercase tracking-wider text-neon-purple">
                Transmit Packet Input
              </h3>

              {status === 'success' ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-6 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-center space-y-3"
                >
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto text-emerald-400">
                    <ShieldCheck size={24} />
                  </div>
                  <h4 className="font-orbitron font-bold text-sm text-slate-100">TRANSMISSION_SUCCESS</h4>
                  <p className="text-xs text-slate-300">
                    Message packets received and logged. Vishwajith will follow up shortly.
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="mt-2 text-[10px] font-mono text-neon-cyan hover:underline"
                  >
                    [ SEND_ANOTHER_PACKET ]
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
                  <div className="space-y-1">
                    <label className="text-slate-400 uppercase tracking-widest block">Sender Name:</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. HAL 9000"
                      className="w-full px-4 py-3 bg-black/40 border border-cyber-border/40 rounded-lg text-slate-200 placeholder-slate-600 focus:outline-none focus:border-neon-cyan transition-all"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-slate-400 uppercase tracking-widest block">Sender Email Address:</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. address@server.com"
                      className="w-full px-4 py-3 bg-black/40 border border-cyber-border/40 rounded-lg text-slate-200 placeholder-slate-600 focus:outline-none focus:border-neon-cyan transition-all"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-slate-400 uppercase tracking-widest block">Message Content Payload:</label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Compile message packet..."
                      className="w-full px-4 py-3 bg-black/40 border border-cyber-border/40 rounded-lg text-slate-200 placeholder-slate-600 focus:outline-none focus:border-neon-cyan transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="w-full py-3.5 rounded-lg bg-gradient-to-r from-neon-cyan to-neon-purple text-slate-900 font-extrabold tracking-widest uppercase hover:shadow-[0_0_20px_rgba(0,242,254,0.4)] hover:scale-[1.01] active:scale-95 transition-all duration-300 flex items-center justify-center cursor-pointer"
                  >
                    {status === 'sending' ? (
                      <span>TRANSMITTING PACKET...</span>
                    ) : (
                      <>
                        <span>TRANSMIT PACKET</span>
                        <Send size={14} className="ml-2" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
