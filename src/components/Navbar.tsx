import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Globe, Terminal, MessageSquare, Download } from 'lucide-react';
import { Language, ThemeMode } from '../types';

interface NavbarProps {
  lang: Language;
  setLang: (lang: Language) => void;
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  activeSection: string;
  onOpenAiChat: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  setLang,
  theme,
  setTheme,
  activeSection,
  onOpenAiChat,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: lang === 'pt' ? 'Início' : 'Home' },
    { id: 'about', label: lang === 'pt' ? 'Sobre' : 'About' },
    { id: 'skills', label: lang === 'pt' ? 'Habilidades' : 'Skills' },
    { id: 'projects', label: lang === 'pt' ? 'Projetos' : 'Projects' },
    { id: 'services', label: lang === 'pt' ? 'Serviços' : 'Services' },
    { id: 'experience', label: lang === 'pt' ? 'Trajetória' : 'Experience' },
    { id: 'contact', label: lang === 'pt' ? 'Contato' : 'Contact' },
  ];

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? theme === 'dark'
            ? 'bg-[#0D0D0D]/90 backdrop-blur-md border-b border-white/10 shadow-2xl'
            : 'bg-white/90 backdrop-blur-md border-b border-purple-900/10 shadow-md'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo / Brand */}
          <button
            onClick={() => scrollTo('home')}
            className="flex items-center gap-3 group text-left cursor-pointer"
          >
            <div className="text-2xl font-black tracking-tighter italic font-sans">
              MN<span className="text-[#9D4EDD]">.</span>
            </div>
            <div className="hidden sm:block">
              <span className="font-black text-sm tracking-widest uppercase block text-[#F2F2F2] group-hover:text-[#9D4EDD] transition-colors">
                Micaelnildo
              </span>
              <span className="block text-[10px] font-mono tracking-wider text-[#9D4EDD] opacity-80 -mt-0.5">
                [ FULL-STACK ]
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-medium tracking-widest uppercase">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className={`pb-1 transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'border-b-2 border-[#9D4EDD] text-[#9D4EDD] font-bold'
                      : theme === 'dark'
                      ? 'text-[#F2F2F2]/70 hover:text-[#F2F2F2] hover:border-b-2 hover:border-[#9D4EDD]/50'
                      : 'text-slate-600 hover:text-slate-900 hover:border-b-2 hover:border-[#9D4EDD]/50'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Action Tools: Lang, Theme, AI Chat, Contact CTA */}
          <div className="hidden lg:flex items-center gap-3">
            {/* AI Assistant Button */}
            <button
              onClick={onOpenAiChat}
              className="flex items-center gap-2 px-3 py-1.5 text-xs font-mono tracking-wider rounded-full bg-[#3C096C]/40 border border-[#9D4EDD]/40 text-[#C77DFF] hover:text-white hover:bg-[#7B2CBF] transition-all cursor-pointer"
              title="Pergunte à Inteligência Artificial do Micaelnildo"
            >
              <Terminal className="w-3.5 h-3.5 text-[#9D4EDD] animate-pulse" />
              <span>AI LAB</span>
            </button>

            {/* Language Switcher */}
            <button
              onClick={() => setLang(lang === 'pt' ? 'en' : 'pt')}
              className="flex items-center gap-1 px-3 py-1.5 text-xs font-mono font-bold rounded-full border border-[#9D4EDD]/30 hover:border-[#9D4EDD] text-[#F2F2F2]/80 hover:text-white transition-colors"
              title={lang === 'pt' ? 'Switch to English' : 'Mudar para Português'}
            >
              <Globe className="w-3.5 h-3.5 text-[#9D4EDD]" />
              <span className="uppercase">{lang}</span>
            </button>

            {/* Theme Toggle */}
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 rounded-full border border-[#9D4EDD]/30 hover:border-[#9D4EDD] text-[#F2F2F2]/80 hover:text-amber-400 transition-colors"
              title={theme === 'dark' ? 'Modo Claro' : 'Modo Escuro'}
            >
              {theme === 'dark' ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-[#9D4EDD]" />}
            </button>

            {/* Contact Button */}
            <button
              onClick={() => scrollTo('contact')}
              className="px-6 py-2 border border-[#F2F2F2] rounded-full text-xs font-bold uppercase tracking-widest hover:bg-[#9D4EDD] hover:border-[#9D4EDD] hover:text-white transition-all cursor-pointer shadow-lg"
            >
              {lang === 'pt' ? 'Contato' : 'Contact'}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={onOpenAiChat}
              className="p-2 rounded-xl bg-violet-600/20 text-violet-400 border border-violet-500/30"
              title="IA Assistant"
            >
              <Terminal className="w-5 h-5" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl border border-slate-700/50 text-slate-300 hover:bg-slate-800/50"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-slate-800 bg-slate-900/98 backdrop-blur-xl px-6 py-6 transition-all space-y-4">
          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className={`text-left px-4 py-3 rounded-xl font-medium text-sm transition-colors ${
                  activeSection === link.id
                    ? 'bg-indigo-600 text-white font-semibold'
                    : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-3">
            <button
              onClick={() => setLang(lang === 'pt' ? 'en' : 'pt')}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border border-slate-700 text-xs font-semibold"
            >
              <Globe className="w-4 h-4" />
              <span>{lang === 'pt' ? 'English (EN)' : 'Português (PT)'}</span>
            </button>

            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="py-2.5 px-4 rounded-xl border border-slate-700 text-xs font-semibold flex items-center justify-center gap-2"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-400" />}
            </button>
          </div>

          <button
            onClick={() => scrollTo('contact')}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-bold text-sm shadow-lg text-center"
          >
            {lang === 'pt' ? 'Enviar Mensagem' : 'Get in Touch'}
          </button>
        </div>
      )}
    </header>
  );
};
