'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Bot, RefreshCw, Sparkles } from 'lucide-react';

interface ChatMessage {
  sender: 'bot' | 'user';
  text: string;
}

const KNOWLEDGE_BASE = {
  skills: 'Vishwajith specializes in AI & Machine Learning. His programming stack includes Python, R Programming, Java, C, SQL, and JavaScript. For data science, he uses Scikit-learn, Random Forest, XGBoost, and Tableau.',
  projects: 'Some key projects include: 1. Traffic Prediction System (R & ML), 2. Phoenix AI Voice Assistant (Python automation), 3. Credit Card Fraud Detection (XGBoost anomaly checker), and 4. StudyFlow AI Planner.',
  education: 'Vishwajith is currently pursuing a Bachelor of Engineering (B.E) in Artificial Intelligence and Machine Learning at K. Ramakrishnan College of Technology.',
  contact: 'You can email him at vishwajithprem@gmail.com, find his repositories at github.com/vishwajith2402 & github.com/vishwajithprem-stack, or connect via LinkedIn.',
  default: 'Hello! I am Phoenix AI, Vishwajith’s digital assistant. You can ask me about his "skills", "projects", "education", or how to "contact" him!'
};

const SUGGESTIONS = [
  { text: 'What are your skills?', type: 'skills' },
  { text: 'Tell me about projects', type: 'projects' },
  { text: 'Where do you study?', type: 'education' },
  { text: 'How do I contact you?', type: 'contact' },
];

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { sender: 'bot', text: 'Phoenix AI v1.0 online. Welcome! Ask me anything about Vishwajith Premanand.' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    // User Message
    const userMessage: ChatMessage = { sender: 'user', text };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate thinking delay
    setTimeout(() => {
      let responseText = KNOWLEDGE_BASE.default;
      const lowerText = text.toLowerCase();

      if (lowerText.includes('skill') || lowerText.includes('stack') || lowerText.includes('languages')) {
        responseText = KNOWLEDGE_BASE.skills;
      } else if (lowerText.includes('project') || lowerText.includes('build') || lowerText.includes('portfolio')) {
        responseText = KNOWLEDGE_BASE.projects;
      } else if (lowerText.includes('education') || lowerText.includes('college') || lowerText.includes('study') || lowerText.includes('school')) {
        responseText = KNOWLEDGE_BASE.education;
      } else if (lowerText.includes('contact') || lowerText.includes('email') || lowerText.includes('reach') || lowerText.includes('github')) {
        responseText = KNOWLEDGE_BASE.contact;
      }

      setMessages(prev => [...prev, { sender: 'bot', text: responseText }]);
      setIsTyping(false);
    }, 850);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSend(input);
  };

  return (
    <>
      {/* Chat Bubble Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-40 p-4 rounded-full bg-gradient-to-tr from-neon-cyan to-neon-purple text-slate-900 border-none shadow-[0_0_20px_rgba(0,242,254,0.4)] hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center cursor-pointer"
        title="Phoenix AI Helper"
      >
        {isOpen ? <X size={20} className="text-white" /> : <MessageSquare size={20} />}
      </button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-24 right-6 w-[340px] sm:w-[380px] h-[480px] rounded-xl border border-neon-cyan/30 bg-black/90 shadow-[0_0_30px_rgba(0,242,254,0.2)] overflow-hidden z-40 flex flex-col justify-between"
          >
            {/* Header */}
            <div className="flex justify-between items-center bg-slate-950 px-4 py-3 border-b border-cyber-border/60">
              <div className="flex items-center space-x-2 text-neon-cyan">
                <Bot size={18} className="animate-pulse" />
                <div>
                  <h3 className="font-orbitron font-extrabold text-xs tracking-wider uppercase text-slate-100">
                    Phoenix AI
                  </h3>
                  <span className="text-[8px] font-mono text-emerald-400 flex items-center">
                    <span className="w-1 h-1 rounded-full bg-emerald-400 mr-1 animate-ping" />
                    ONLINE // KNOWLEDGE_BASE_SYNCED
                  </span>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)} 
                className="text-slate-400 hover:text-slate-200"
              >
                <X size={16} />
              </button>
            </div>

            {/* Scrollable messages area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 select-text">
              {messages.map((msg, i) => (
                <div 
                  key={i} 
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div 
                    className={`max-w-[80%] rounded-lg p-3 text-xs leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-neon-cyan/20 border border-neon-cyan/30 text-slate-100 rounded-br-none'
                        : 'bg-slate-900 border border-cyber-border/50 text-slate-300 rounded-bl-none shadow-md'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-slate-900 border border-cyber-border/50 text-slate-400 rounded-lg rounded-bl-none p-3 text-xs flex items-center space-x-1">
                    <span className="w-1.5 h-1.5 bg-neon-cyan rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 bg-neon-cyan rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 bg-neon-cyan rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Recommendations/Quick action tags */}
            <div className="px-4 py-2 bg-black/40 border-t border-cyber-border/20">
              <span className="text-[8px] font-mono text-slate-500 uppercase tracking-widest block mb-1.5">
                Suggested Queries
              </span>
              <div className="flex flex-wrap gap-1.5">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s.type}
                    onClick={() => handleSend(s.text)}
                    className="text-[9px] font-mono border border-cyber-border/60 rounded bg-slate-950 px-2 py-0.5 text-slate-400 hover:text-neon-cyan hover:border-neon-cyan/50 transition-colors"
                  >
                    {s.text.replace('?', '')}
                  </button>
                ))}
              </div>
            </div>

            {/* Input field */}
            <form 
              onSubmit={handleFormSubmit}
              className="flex items-center bg-slate-950 border-t border-cyber-border/60 px-4 py-2.5"
            >
              <input
                type="text"
                placeholder="Ask about my background..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="bg-transparent border-none outline-none font-mono text-xs text-slate-200 w-full focus:ring-0 placeholder-slate-500"
              />
              <button 
                type="submit" 
                className="text-neon-cyan hover:scale-105 active:scale-95 transition-transform ml-2"
              >
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
