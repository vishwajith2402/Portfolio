import React from 'react';
import Navbar from '@/components/Navbar';
import ParticleBackground from '@/components/ParticleBackground';
import CursorGlow from '@/components/CursorGlow';
import Hero from '@/components/Hero';
import AboutMe from '@/components/AboutMe';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Education from '@/components/Education';
import LearningJourney from '@/components/LearningJourney';
import InterestsAndAchievements from '@/components/InterestsAndAchievements';
import TerminalConsole from '@/components/TerminalConsole';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import Chatbot from '@/components/Chatbot';
import ThemeSelector from '@/components/ThemeSelector';

export default function Home() {
  return (
    <div className="relative min-h-screen bg-cyber-bg text-slate-100 overflow-hidden flex flex-col">
      {/* Interactive Global Visual Effects */}
      <ParticleBackground />
      <CursorGlow />

      {/* Floating Header */}
      <Navbar />

      {/* Structured Page Sections */}
      <main className="flex-grow">
        <Hero />
        <AboutMe />
        <Skills />
        <Projects />
        <Education />
        <LearningJourney />
        <InterestsAndAchievements />
        <TerminalConsole />
        <Contact />
      </main>

      {/* Theme selection panel */}
      <ThemeSelector />

      {/* Conversational chatbot interface */}
      <Chatbot />

      {/* Futuristic footer quotes & copyright details */}
      <Footer />
    </div>
  );
}
