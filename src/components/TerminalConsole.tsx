'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Terminal as TermIcon, ShieldCheck } from 'lucide-react';

interface TerminalLine {
  text: string;
  type: 'input' | 'output' | 'error' | 'success';
}

export default function TerminalConsole() {
  const [history, setHistory] = useState<TerminalLine[]>([
    { text: 'SYS_BOOT: OK. vishwajith.ai [Version 1.0.0]', type: 'success' },
    { text: 'Type "help" to display available commands.', type: 'output' },
  ]);
  const [inputVal, setInputVal] = useState('');
  const terminalEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleFocus = () => {
    inputRef.current?.focus();
  };

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const command = inputVal.trim().toLowerCase();
    if (!command) return;

    const newHistory = [...history, { text: `user@vishwajith.ai:~$ ${inputVal}`, type: 'input' as const }];
    let responses: TerminalLine[] = [];

    switch (command) {
      case 'help':
        responses = [
          { text: 'Available commands:', type: 'output' },
          { text: '  about      - Display bio & engineering mission', type: 'output' },
          { text: '  skills     - View programming and AI/ML stack', type: 'output' },
          { text: '  projects   - Showcase core systems built', type: 'output' },
          { text: '  contact    - Retrieve contact methods & portals', type: 'output' },
          { text: '  sysinfo    - Run diagnostic check on this environment', type: 'output' },
          { text: '  clear      - Clear terminal screen', type: 'output' },
        ];
        break;
      case 'about':
        responses = [
          { text: 'Vishwajith Premanand is a B.E. AI & ML Student at K. Ramakrishnan College of Technology.', type: 'output' },
          { text: 'Passion: Crafting intelligent assistants, automation tools, and predictive models.', type: 'output' },
          { text: 'Motto: "Continuous learning and consistent improvement lead to success."', type: 'success' },
        ];
        break;
      case 'skills':
        responses = [
          { text: 'Programming  : Python, R, Java, C, SQL, JavaScript', type: 'output' },
          { text: 'AI & ML      : Scikit-learn, Random Forest, XGBoost, Predictive Modeling', type: 'output' },
          { text: 'BI & Web     : React, Next.js, Tailwind CSS, Tableau, Power BI', type: 'output' },
          { text: 'Database     : DBMS, Normalization, ER-Diagrams, MySQL', type: 'output' },
        ];
        break;
      case 'projects':
        responses = [
          { text: 'Traffic Prediction System  - Shiny and ML models forecasting congestion', type: 'output' },
          { text: 'Phoenix AI Assistant       - Voice desktop automation shell', type: 'output' },
          { text: 'Credit Card Fraud System   - Smote + XGBoost anomalies detector', type: 'output' },
          { text: 'StudyFlow Planner          - Fullstack productivity schedule node', type: 'output' },
        ];
        break;
      case 'contact':
        responses = [
          { text: 'Connect portals:', type: 'output' },
          { text: '  Email      : vishwajithprem@gmail.com', type: 'success' },
          { text: '  GitHub     : github.com/vishwajith2402', type: 'success' },
          { text: '             : github.com/vishwajithprem-stack', type: 'success' },
          { text: '  LinkedIn   : linkedin.com', type: 'success' },
        ];
        break;
      case 'sysinfo':
        responses = [
          { text: 'ENVIRONMENT STATS:', type: 'output' },
          { text: '  KERNEL     : Antigravity-OS-v1.4', type: 'output' },
          { text: '  PROCESSOR  : NeuralCore V9.1 (Virtually simulated)', type: 'output' },
          { text: '  STATE      : CONNECTED // SECURE', type: 'success' },
          { text: '  PORTFOLIO  : Static Site Mode Enabled', type: 'output' },
        ];
        break;
      case 'clear':
        setHistory([]);
        setInputVal('');
        return;
      default:
        responses = [
          { text: `Command not found: "${command}". Type "help" for a list of directives.`, type: 'error' },
        ];
        break;
    }

    setHistory([...newHistory, ...responses]);
    setInputVal('');
  };

  return (
    <section id="terminal" className="relative py-24 bg-cyber-bg overflow-hidden border-t border-cyber-border/20">
      <div className="cyber-grid absolute inset-0 opacity-10 pointer-events-none" />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        {/* Section Heading */}
        <div className="text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-orbitron font-extrabold tracking-wide uppercase"
          >
            &gt; <span className="bg-gradient-to-r from-slate-100 to-slate-400 bg-clip-text text-transparent">Virtual Terminal</span>
          </motion.h2>
          <p className="text-slate-400 font-mono text-xs mt-2 uppercase tracking-widest">// SHELL INTERFACE CONSOLE</p>
        </div>

        {/* Terminal Frame */}
        <div 
          onClick={handleFocus}
          className="relative w-full rounded-xl border border-neon-cyan/30 bg-black/80 shadow-[0_0_30px_rgba(0,242,254,0.15)] overflow-hidden cursor-text"
        >
          {/* Scanline CRT overlay */}
          <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] opacity-20" />
          
          {/* Header Bar */}
          <div className="flex justify-between items-center bg-slate-950 px-4 py-2 border-b border-cyber-border/60 text-xs font-mono text-slate-400">
            <div className="flex items-center space-x-2">
              <TermIcon size={12} className="text-neon-cyan animate-pulse" />
              <span>TERMINAL // user@vishwajith.ai</span>
            </div>
            <div className="flex items-center space-x-1.5 text-[10px]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span className="text-slate-500 uppercase tracking-widest">ONLINE</span>
            </div>
          </div>

          {/* Console Area */}
          <div className="h-80 overflow-y-auto p-4 font-mono text-xs space-y-2 select-text">
            {history.map((line, i) => (
              <div 
                key={i} 
                className={`${
                  line.type === 'input' 
                    ? 'text-slate-200' 
                    : line.type === 'error'
                    ? 'text-rose-400'
                    : line.type === 'success'
                    ? 'text-emerald-400'
                    : 'text-cyan-400'
                }`}
              >
                {line.text}
              </div>
            ))}
            <div ref={terminalEndRef} />
          </div>

          {/* Input Form */}
          <form 
            onSubmit={handleCommandSubmit}
            className="flex items-center bg-black/40 border-t border-cyber-border/40 px-4 py-2.5"
          >
            <span className="font-mono text-xs text-neon-purple mr-2">
              user@vishwajith.ai:~$
            </span>
            <input
              ref={inputRef}
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              className="bg-transparent border-none outline-none font-mono text-xs text-slate-200 w-full focus:ring-0"
              autoFocus
              autoComplete="off"
              spellCheck={false}
            />
          </form>
        </div>
      </div>
    </section>
  );
}
