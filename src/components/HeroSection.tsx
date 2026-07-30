import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Github, Linkedin, Instagram, Mail, ArrowRight, Download, Sparkles, Terminal, CheckCircle2, Code2 } from 'lucide-react';
import { Language } from '../types';
import { PERSONAL_INFO } from '../data/portfolioData';

interface HeroSectionProps {
  lang: Language;
  onOpenAiChat: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ lang, onOpenAiChat }) => {
  const titles = [
    lang === 'pt' ? "Desenvolvedor Full-Stack" : "Full-Stack Developer",
    lang === 'pt' ? "Especialista React & TypeScript" : "React & TypeScript Specialist",
    lang === 'pt' ? "Designer UI/UX" : "UI/UX Designer",
    lang === 'pt' ? "Entusiasta de IA & Web3" : "AI & Web3 Enthusiast",
  ];

  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fullText = titles[currentTitleIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          setDisplayedText(fullText.substring(0, displayedText.length + 1));
          if (displayedText.length + 1 === fullText.length) {
            setTimeout(() => setIsDeleting(true), 2000);
          }
        } else {
          setDisplayedText(fullText.substring(0, displayedText.length - 1));
          if (displayedText.length === 0) {
            setIsDeleting(false);
            setCurrentTitleIndex((prev) => (prev + 1) % titles.length);
          }
        }
      },
      isDeleting ? 50 : 100
    );

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, currentTitleIndex, lang]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDownloadCv = () => {
    alert(lang === 'pt' ? 'Download do currículo em PDF iniciado!' : 'Downloading CV in PDF format!');
  };

  return (
    <section id="home" className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden">
      {/* Background Decorative Ambient Glows */}
      <div className="absolute top-[-100px] left-[-100px] w-[400px] h-[400px] bg-[#7B2CBF] rounded-full blur-[150px] opacity-20 pointer-events-none" />
      <div className="absolute bottom-[-100px] right-[-100px] w-[500px] h-[500px] bg-[#3C096C] rounded-full blur-[180px] opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Hero Text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
          >
            {/* Status & Location Badge */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <span className="text-[#9D4EDD] font-mono text-sm tracking-tighter uppercase font-bold">
                [ BASED IN BRAZIL • {PERSONAL_INFO.location.toUpperCase()} ]
              </span>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#3C096C]/50 border border-[#9D4EDD]/40 text-[#E0AAFF] text-xs font-semibold">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#9D4EDD] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#9D4EDD]"></span>
                </span>
                <span>{lang === 'pt' ? 'Disponível para novos projetos' : 'Open for collaboration'}</span>
              </div>
            </div>

            {/* Main Title - Artistic Flair style with Stroke Text */}
            <div className="space-y-1">
              <h1 className="text-5xl sm:text-7xl xl:text-8xl font-black tracking-tighter uppercase leading-[0.88] text-[#F2F2F2]">
                Micael<br />
                <span className="stroke-text tracking-tighter opacity-90 text-transparent">Nildo</span>
              </h1>
              <p className="text-xs font-mono tracking-widest text-[#9D4EDD] uppercase pt-2">
                // {PERSONAL_INFO.nickname} • FULL-STACK ENGINEER
              </p>
            </div>

            {/* Dynamic Typing Title */}
            <div className="h-10 flex items-center justify-center lg:justify-start">
              <span className="text-xl sm:text-2xl font-bold font-mono text-[#C77DFF]">
                {displayedText}
              </span>
              <span className="w-2 h-6 bg-[#9D4EDD] ml-2 animate-pulse" />
            </div>

            {/* Bio summary */}
            <p className="max-w-xl text-base sm:text-lg opacity-80 leading-relaxed mx-auto lg:mx-0 font-sans text-[#F2F2F2]">
              {PERSONAL_INFO.bio[lang]}
            </p>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <button
                onClick={() => scrollTo('projects')}
                className="px-8 py-3.5 rounded-full bg-[#9D4EDD] hover:bg-[#7B2CBF] text-white font-bold text-xs uppercase tracking-widest shadow-xl shadow-[#9D4EDD]/30 hover:scale-105 active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
              >
                <span>{lang === 'pt' ? 'Ver Projetos' : 'Explore Work'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => scrollTo('contact')}
                className="px-8 py-3.5 rounded-full border border-[#F2F2F2]/60 hover:border-[#9D4EDD] hover:text-[#9D4EDD] text-[#F2F2F2] font-bold text-xs uppercase tracking-widest transition-all flex items-center gap-2 cursor-pointer"
              >
                <Mail className="w-4 h-4 text-[#9D4EDD]" />
                <span>{lang === 'pt' ? 'Contato' : 'Contact'}</span>
              </button>

              <button
                onClick={handleDownloadCv}
                className="px-6 py-3.5 rounded-full border border-white/10 hover:border-white/30 text-[#F2F2F2]/70 hover:text-white font-mono text-xs uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4 text-[#9D4EDD]" />
                <span>CV</span>
              </button>
            </div>

            {/* Social Links - Circular Artistic Icons */}
            <div className="pt-4 flex items-center justify-center lg:justify-start gap-4">
              <span className="text-xs font-mono uppercase tracking-widest text-[#9D4EDD]">
                [ SOCIALS ]
              </span>
              <div className="flex items-center gap-3">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-[#9D4EDD] flex items-center justify-center text-[#9D4EDD] hover:bg-[#9D4EDD] hover:text-white transition-all"
                  title="GitHub"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-[#9D4EDD] flex items-center justify-center text-[#9D4EDD] hover:bg-[#9D4EDD] hover:text-white transition-all"
                  title="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={PERSONAL_INFO.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-[#9D4EDD] flex items-center justify-center text-[#9D4EDD] hover:bg-[#9D4EDD] hover:text-white transition-all"
                  title="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Featured Interactive Display with Artistic Asymmetric Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 flex justify-center relative"
          >
            <div className="relative w-full max-w-sm sm:max-w-md">
              {/* Decorative Frame with Asymmetric Corners */}
              <div className="absolute -inset-4 border border-[#9D4EDD] rounded-tl-[100px] rounded-br-[100px] opacity-40 pointer-events-none"></div>

              {/* Number Overlay in Background */}
              <div className="absolute -bottom-10 -left-12 text-[140px] font-black text-[#9D4EDD] opacity-10 pointer-events-none select-none font-sans">
                01
              </div>

              {/* Asymmetric Card Box */}
              <div className="bg-[#1A1A1A] rounded-tl-[80px] rounded-br-[80px] overflow-hidden flex flex-col border border-white/10 shadow-2xl relative z-10">
                {/* Header graphic canvas with geometric element */}
                <div className="h-52 bg-[#240046] relative flex items-center justify-center overflow-hidden border-b border-white/10 p-6">
                  {/* Geometric Abstract Graphic */}
                  <div className="w-32 h-32 border-4 border-white/80 rotate-45 flex items-center justify-center transition-transform hover:rotate-90 duration-700">
                    <div className="w-16 h-16 bg-[#9D4EDD] animate-pulse flex items-center justify-center">
                      <Code2 className="w-8 h-8 text-white -rotate-45" />
                    </div>
                  </div>
                  
                  {/* Floating AI prompt badge */}
                  <button
                    onClick={onOpenAiChat}
                    className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#0D0D0D]/80 border border-[#9D4EDD] text-[#C77DFF] text-[10px] font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 hover:bg-[#9D4EDD] hover:text-white transition-all"
                  >
                    <Terminal className="w-3 h-3 animate-pulse" />
                    <span>AI LAB</span>
                  </button>
                </div>

                {/* Card Info & Code Config Body */}
                <div className="p-6 space-y-4">
                  <div>
                    <p className="text-[10px] uppercase tracking-[3px] text-[#9D4EDD] mb-1 font-mono font-bold">
                      [ FEATURED ARCHIVE ]
                    </p>
                    <h3 className="text-2xl font-black uppercase tracking-tighter text-[#F2F2F2]">
                      Micaelnildo OS
                    </h3>
                    <p className="text-xs opacity-70 leading-relaxed font-sans pt-1">
                      Full-stack engineering & high-end interactive digital experiences. Crafting the bridge between logic and aesthetics.
                    </p>
                  </div>

                  {/* Code snippet inside card */}
                  <div className="p-3 bg-[#0D0D0D] rounded-xl border border-white/5 font-mono text-[11px] text-[#E0AAFF] space-y-1">
                    <p><span className="text-[#9D4EDD]">stack:</span> ["React 19", "TypeScript", "Node.js"]</p>
                    <p><span className="text-[#9D4EDD]">status:</span> <span className="text-emerald-400">"Online & Available"</span></p>
                  </div>

                  {/* Quick Stats Grid */}
                  <div className="grid grid-cols-3 gap-2 pt-1 border-t border-white/10 text-center font-mono">
                    <div className="p-2 bg-[#0D0D0D]/60 rounded-lg border border-white/5">
                      <span className="block font-black text-lg text-[#9D4EDD]">{PERSONAL_INFO.stats.experienceYears}</span>
                      <span className="text-[9px] text-[#F2F2F2]/60 uppercase tracking-wider">{lang === 'pt' ? 'Anos Exp.' : 'Years Exp.'}</span>
                    </div>
                    <div className="p-2 bg-[#0D0D0D]/60 rounded-lg border border-white/5">
                      <span className="block font-black text-lg text-[#C77DFF]">{PERSONAL_INFO.stats.completedProjects}</span>
                      <span className="text-[9px] text-[#F2F2F2]/60 uppercase tracking-wider">{lang === 'pt' ? 'Projetos' : 'Projects'}</span>
                    </div>
                    <div className="p-2 bg-[#0D0D0D]/60 rounded-lg border border-white/5">
                      <span className="block font-black text-lg text-emerald-400">{PERSONAL_INFO.stats.happyClients}</span>
                      <span className="text-[9px] text-[#F2F2F2]/60 uppercase tracking-wider">{lang === 'pt' ? 'Qualidade' : 'Quality'}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
