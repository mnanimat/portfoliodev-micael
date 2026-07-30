import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Github, Search, Eye, Sparkles, Filter } from 'lucide-react';
import { Language, Project } from '../types';
import { PROJECTS_DATA } from '../data/portfolioData';
import { ProjectDetailModal } from './ProjectDetailModal';

interface ProjectsSectionProps {
  lang: Language;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ lang }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const categories = [
    { id: 'all', label: lang === 'pt' ? 'Todos os Projetos' : 'All Projects' },
    { id: 'fullstack', label: 'Full-Stack' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'ai', label: 'IA & SaaS' },
    { id: 'uiux', label: 'UI/UX Design' },
  ];

  const filteredProjects = PROJECTS_DATA.filter((proj) => {
    const matchesCategory = selectedCategory === 'all' || proj.category === selectedCategory;
    const matchesSearch =
      proj.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <span className="text-[#9D4EDD] font-mono text-xs uppercase tracking-widest font-bold">
            [ {lang === 'pt' ? 'PORTFÓLIO EM DESTAQUE' : 'FEATURED PORTFOLIO'} ]
          </span>
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tighter text-[#F2F2F2]">
            {lang === 'pt' ? 'Projetos Selecionados' : 'Selected Projects'}
          </h2>
          <p className="text-base sm:text-lg opacity-80">
            {lang === 'pt'
              ? 'Uma amostra de aplicações web, sistemas SaaS e experimentos com Inteligência Artificial.'
              : 'A curated showcase of web applications, SaaS platforms, and AI experiments.'}
          </p>
        </div>

        {/* Filter and Search Controls */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4 mb-10">
          
          {/* Categories Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 bg-[#1A1A1A] p-1.5 rounded-full border border-white/10 w-full lg:w-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-5 py-2 rounded-full text-xs font-mono uppercase tracking-wider font-bold transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#9D4EDD] text-white shadow-lg shadow-[#9D4EDD]/30'
                    : 'text-[#F2F2F2]/60 hover:text-white hover:bg-white/5'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-[#9D4EDD] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={lang === 'pt' ? 'Filtrar projetos ou tags...' : 'Filter projects or tags...'}
              className="w-full pl-10 pr-4 py-2.5 bg-[#1A1A1A] border border-white/10 focus:border-[#9D4EDD] rounded-full text-xs font-mono text-white placeholder-slate-500 outline-none transition-colors"
            />
          </div>

        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="group bg-[#1A1A1A] border border-white/10 rounded-tl-[40px] rounded-br-[40px] overflow-hidden hover:border-[#9D4EDD] transition-all duration-300 hover:-translate-y-2 flex flex-col justify-between shadow-xl relative"
            >
              <div>
                {/* Image & Badges Container */}
                <div className="relative h-48 w-full overflow-hidden bg-[#0D0D0D]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-[#0D0D0D]/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3 backdrop-blur-xs">
                    <button
                      onClick={() => setActiveModalProject(project)}
                      className="p-3 rounded-full bg-[#9D4EDD] hover:bg-[#7B2CBF] text-white font-mono text-xs font-bold uppercase tracking-widest shadow-lg hover:scale-105 transition-transform cursor-pointer flex items-center gap-1.5 px-5"
                    >
                      <Eye className="w-4 h-4" />
                      <span>{lang === 'pt' ? 'Detalhes' : 'Specs'}</span>
                    </button>
                  </div>

                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-[#0D0D0D]/90 border border-[#9D4EDD]/40 text-[10px] font-mono font-bold uppercase text-[#C77DFF] backdrop-blur-md">
                      {project.category}
                    </span>
                    {project.featured && (
                      <span className="px-2.5 py-1 rounded-full bg-[#3C096C] border border-[#9D4EDD] text-[#E0AAFF] text-[10px] font-mono font-bold flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-[#9D4EDD]" />
                        <span>Featured</span>
                      </span>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-3">
                  <h3 className="text-xl font-black uppercase tracking-tight text-[#F2F2F2] group-hover:text-[#C77DFF] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs font-mono font-medium text-[#9D4EDD]">
                    // {project.subtitle}
                  </p>
                  <p className="opacity-80 text-xs sm:text-sm line-clamp-2 leading-relaxed">
                    {project.description[lang]}
                  </p>

                  {/* Tags */}
                  <div className="pt-2 flex flex-wrap gap-1.5 font-mono text-[10px]">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-full bg-[#0D0D0D] text-[#F2F2F2]/80 border border-white/10 uppercase"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 4 && (
                      <span className="px-2 py-1 rounded-full bg-[#0D0D0D] text-[#9D4EDD] border border-white/5">
                        +{project.tags.length - 4}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Footer Actions */}
              <div className="p-6 pt-0 flex items-center justify-between border-t border-white/10 mt-4 font-mono text-xs">
                <button
                  onClick={() => setActiveModalProject(project)}
                  className="text-xs font-bold text-[#9D4EDD] hover:text-[#C77DFF] flex items-center gap-1 cursor-pointer uppercase tracking-wider"
                >
                  <span>{lang === 'pt' ? 'Ver especificações' : 'View specs'}</span>
                  <Eye className="w-3.5 h-3.5" />
                </button>

                <div className="flex items-center gap-2">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-full border border-white/10 hover:border-[#9D4EDD] hover:text-[#9D4EDD] text-[#F2F2F2] transition-colors"
                      title="Repositório GitHub"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-12 text-slate-500 text-sm">
            {lang === 'pt' ? 'Nenhum projeto encontrado para esta busca.' : 'No projects found matching your filter.'}
          </div>
        )}

        {/* Modal detail */}
        <ProjectDetailModal
          project={activeModalProject}
          onClose={() => setActiveModalProject(null)}
          lang={lang}
        />

      </div>
    </section>
  );
};
