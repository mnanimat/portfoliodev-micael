import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ServicesSection } from './components/ServicesSection';
import { ExperienceSection } from './components/ExperienceSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { AiAssistantModal } from './components/AiAssistantModal';
import { Language, ThemeMode } from './types';
import { Bot } from 'lucide-react';

export default function App() {
  const [lang, setLang] = useState<Language>('pt');
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [activeSection, setActiveSection] = useState<string>('home');
  const [aiChatOpen, setAiChatOpen] = useState<boolean>(false);

  // Sync theme class to HTML root
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
  }, [theme]);

  // Track active scroll section
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'services', 'experience', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className={`min-h-screen transition-colors duration-300 font-sans selection:bg-[#9D4EDD] selection:text-white relative overflow-hidden ${
        theme === 'dark'
          ? 'bg-[#0D0D0D] text-[#F2F2F2]'
          : 'bg-[#F4F0F8] text-[#1A1A1A]'
      }`}
    >
      {/* Background Decor Lights for Artistic Flair */}
      <div className="fixed top-[-100px] left-[-100px] w-[500px] h-[500px] bg-[#7B2CBF] rounded-full blur-[160px] opacity-25 pointer-events-none z-0" />
      <div className="fixed bottom-[-100px] right-[-100px] w-[600px] h-[600px] bg-[#3C096C] rounded-full blur-[180px] opacity-30 pointer-events-none z-0" />
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#9D4EDD]/10 rounded-full blur-[200px] pointer-events-none z-0" />

      {/* Navigation Bar */}
      <Navbar
        lang={lang}
        setLang={setLang}
        theme={theme}
        setTheme={setTheme}
        activeSection={activeSection}
        onOpenAiChat={() => setAiChatOpen(true)}
      />

      {/* Main Sections */}
      <main>
        <HeroSection lang={lang} onOpenAiChat={() => setAiChatOpen(true)} />
        <AboutSection lang={lang} />
        <SkillsSection lang={lang} />
        <ProjectsSection lang={lang} />
        <ServicesSection lang={lang} />
        <ExperienceSection lang={lang} />
        <TestimonialsSection lang={lang} />
        <ContactSection lang={lang} />
      </main>

      {/* Footer */}
      <Footer lang={lang} />

      {/* Floating AI Assistant Trigger Button */}
      <button
        onClick={() => setAiChatOpen(true)}
        className="fixed bottom-6 right-6 z-40 p-4 rounded-full bg-gradient-to-tr from-violet-600 to-indigo-600 text-white shadow-xl shadow-indigo-600/40 hover:scale-110 active:scale-95 transition-all cursor-pointer group flex items-center gap-2"
        title={lang === 'pt' ? 'Pergunte ao Assistente IA' : 'Ask AI Assistant'}
      >
        <Bot className="w-6 h-6 animate-pulse" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 whitespace-nowrap text-xs font-bold pr-1">
          {lang === 'pt' ? 'Assistente IA' : 'AI Assistant'}
        </span>
      </button>

      {/* AI Assistant Chat Modal */}
      <AiAssistantModal
        isOpen={aiChatOpen}
        onClose={() => setAiChatOpen(false)}
        lang={lang}
      />
    </div>
  );
}
