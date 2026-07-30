import React from 'react';
import { motion } from 'motion/react';
import { X, ExternalLink, Github, CheckCircle2, Sparkles, Layers } from 'lucide-react';
import { Project, Language } from '../types';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
  lang: Language;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
  lang,
}) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-[#0D0D0D]/90 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.3 }}
        className="relative w-full max-w-4xl bg-[#1A1A1A] border border-white/10 rounded-tl-[40px] rounded-br-[40px] shadow-2xl overflow-hidden my-8"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-[#0D0D0D]/80 hover:bg-[#9D4EDD] text-white border border-white/10 transition-all cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Hero Image */}
        <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-[#0D0D0D]">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover object-center opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-[#1A1A1A]/40 to-transparent" />
          
          <div className="absolute bottom-6 left-6 right-6 space-y-2 font-mono">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-[#9D4EDD] text-white text-[10px] font-bold uppercase tracking-wider">
                {project.category}
              </span>
              {project.metrics && (
                <span className="px-3 py-1 rounded-full bg-[#3C096C] border border-[#9D4EDD] text-[#E0AAFF] text-[10px] font-bold">
                  {project.metrics}
                </span>
              )}
            </div>
            <h2 className="text-2xl sm:text-4xl font-black uppercase text-[#F2F2F2]">
              {project.title}
            </h2>
            <p className="text-[#9D4EDD] text-xs font-medium">
              // {project.subtitle}
            </p>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-8 max-h-[60vh] overflow-y-auto font-sans">
          
          {/* Description */}
          <div className="space-y-2">
            <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-[#9D4EDD]">
              [ {lang === 'pt' ? 'SOBRE O PROJETO' : 'ABOUT THE PROJECT'} ]
            </h3>
            <p className="text-[#F2F2F2]/90 leading-relaxed text-sm sm:text-base">
              {project.longDescription
                ? project.longDescription[lang]
                : project.description[lang]}
            </p>
          </div>

          {/* Key Features */}
          <div className="space-y-4">
            <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-[#9D4EDD] flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#9D4EDD]" />
              <span>[ {lang === 'pt' ? 'RECURSOS & FUNCIONALIDADES' : 'KEY FEATURES'} ]</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.features[lang].map((feat, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-2xl bg-[#0D0D0D] border border-white/10 flex items-start gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#9D4EDD] shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-[#F2F2F2]/90 font-medium">
                    {feat}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack Tags */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-[#9D4EDD] flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#9D4EDD]" />
              <span>[ {lang === 'pt' ? 'TECNOLOGIAS UTILIZADAS' : 'TECH STACK'} ]</span>
            </h3>
            <div className="flex flex-wrap gap-2 font-mono text-xs">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 rounded-full bg-[#0D0D0D] text-[#F2F2F2] border border-white/10 uppercase"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* Modal Footer Actions */}
        <div className="p-6 bg-[#0D0D0D] border-t border-white/10 flex flex-wrap items-center justify-between gap-4 font-mono">
          <div className="flex items-center gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full border border-white/10 hover:border-[#9D4EDD] bg-[#1A1A1A] text-white font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer"
              >
                <Github className="w-4 h-4 text-[#9D4EDD]" />
                <span>GitHub Repo</span>
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full bg-[#9D4EDD] hover:bg-[#7B2CBF] text-white font-bold text-xs uppercase tracking-wider shadow-md transition-all flex items-center gap-2 cursor-pointer hover:scale-105"
              >
                <span>{lang === 'pt' ? 'Acessar Demo' : 'Live Demo'}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>

          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-bold uppercase text-[#F2F2F2]/60 hover:text-white cursor-pointer"
          >
            {lang === 'pt' ? 'Fechar' : 'Close'}
          </button>
        </div>

      </motion.div>
    </div>
  );
};
