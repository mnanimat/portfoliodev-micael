import React from 'react';
import { ArrowUp, Github, Linkedin, Instagram, Heart } from 'lucide-react';
import { Language } from '../types';
import { PERSONAL_INFO } from '../data/portfolioData';

interface FooterProps {
  lang: Language;
}

export const Footer: React.FC<FooterProps> = ({ lang }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0D0D0D] border-t border-white/10 py-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/10">
          
          {/* Brand */}
          <div className="text-center md:text-left space-y-1">
            <h3 className="font-black text-2xl uppercase tracking-tighter text-[#F2F2F2]">
              MN. <span className="text-[#9D4EDD]">{PERSONAL_INFO.nickname}</span>
            </h3>
            <p className="text-xs font-mono text-[#9D4EDD]">
              // {PERSONAL_INFO.title[lang]}
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-[#1A1A1A] border border-white/10 hover:border-[#9D4EDD] text-[#F2F2F2] hover:text-[#9D4EDD] transition-colors"
              title="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-[#1A1A1A] border border-white/10 hover:border-[#9D4EDD] text-[#F2F2F2] hover:text-[#9D4EDD] transition-colors"
              title="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href={PERSONAL_INFO.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-[#1A1A1A] border border-white/10 hover:border-[#9D4EDD] text-[#F2F2F2] hover:text-[#9D4EDD] transition-colors"
              title="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
          </div>

          {/* Back to Top */}
          <button
            onClick={scrollToTop}
            className="px-6 py-3 rounded-full bg-[#1A1A1A] hover:bg-[#9D4EDD] border border-white/10 hover:border-[#9D4EDD] text-[#F2F2F2] hover:text-white transition-all cursor-pointer flex items-center gap-2 text-xs font-mono uppercase tracking-widest font-bold shadow-lg"
          >
            <span>{lang === 'pt' ? 'Voltar ao topo' : 'Back to top'}</span>
            <ArrowUp className="w-4 h-4" />
          </button>

        </div>

        {/* Bottom Credits */}
        <div className="pt-8 text-center text-xs font-mono opacity-70 flex flex-col sm:flex-row items-center justify-between gap-4 text-[#F2F2F2]">
          <p>© {new Date().getFullYear()} {PERSONAL_INFO.name}. Todos os direitos reservados.</p>
          <p className="flex items-center gap-1">
            <span>{lang === 'pt' ? 'Desenvolvido com' : 'Crafted with'}</span>
            <Heart className="w-3.5 h-3.5 text-[#9D4EDD] fill-[#9D4EDD] inline" />
            <span>{lang === 'pt' ? 'usando React & TypeScript' : 'using React & TypeScript'}</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
