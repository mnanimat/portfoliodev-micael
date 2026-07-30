import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Code2, FileCode, FileJson, Palette, Globe, Layout, Zap, Layers, Server, Cpu, Network, Database, Flame, Bot, GitBranch, Wrench, Figma, Box, Cloud, CheckCircle, Lightbulb, Users, MessageSquare } from 'lucide-react';
import { Language, Skill } from '../types';
import { SKILLS_DATA } from '../data/portfolioData';

interface SkillsSectionProps {
  lang: Language;
}

export const SkillsSection: React.FC<SkillsSectionProps> = ({ lang }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    { id: 'all', label: lang === 'pt' ? 'Todas' : 'All' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend & APIs' },
    { id: 'tools', label: lang === 'pt' ? 'Ferramentas' : 'Tools' },
    { id: 'softskills', label: lang === 'pt' ? 'Habilidades Pessoais' : 'Soft Skills' },
  ];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2': return <Code2 className="w-5 h-5 text-cyan-400" />;
      case 'FileCode': return <FileCode className="w-5 h-5 text-blue-400" />;
      case 'FileJson': return <FileJson className="w-5 h-5 text-amber-400" />;
      case 'Palette': return <Palette className="w-5 h-5 text-teal-400" />;
      case 'Globe': return <Globe className="w-5 h-5 text-slate-300" />;
      case 'Layout': return <Layout className="w-5 h-5 text-indigo-400" />;
      case 'Zap': return <Zap className="w-5 h-5 text-yellow-400" />;
      case 'Layers': return <Layers className="w-5 h-5 text-violet-400" />;
      case 'Server': return <Server className="w-5 h-5 text-emerald-400" />;
      case 'Cpu': return <Cpu className="w-5 h-5 text-indigo-400" />;
      case 'Network': return <Network className="w-5 h-5 text-cyan-400" />;
      case 'Database': return <Database className="w-5 h-5 text-blue-400" />;
      case 'Flame': return <Flame className="w-5 h-5 text-orange-400" />;
      case 'Bot': return <Bot className="w-5 h-5 text-purple-400" />;
      case 'GitBranch': return <GitBranch className="w-5 h-5 text-rose-400" />;
      case 'Wrench': return <Wrench className="w-5 h-5 text-amber-400" />;
      case 'Figma': return <Figma className="w-5 h-5 text-pink-400" />;
      case 'Box': return <Box className="w-5 h-5 text-blue-400" />;
      case 'Cloud': return <Cloud className="w-5 h-5 text-indigo-400" />;
      case 'CheckCircle': return <CheckCircle className="w-5 h-5 text-emerald-400" />;
      case 'Lightbulb': return <Lightbulb className="w-5 h-5 text-amber-300" />;
      case 'Users': return <Users className="w-5 h-5 text-violet-400" />;
      case 'MessageSquare': return <MessageSquare className="w-5 h-5 text-cyan-400" />;
      default: return <Code2 className="w-5 h-5 text-indigo-400" />;
    }
  };

  const filteredSkills = SKILLS_DATA.filter((skill) => {
    const matchesCategory = selectedCategory === 'all' || skill.category === selectedCategory;
    const matchesSearch = skill.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="skills" className="py-20 relative bg-slate-950/40 border-y border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <span className="text-[#9D4EDD] font-mono text-xs uppercase tracking-widest font-bold">
            [ {lang === 'pt' ? 'STACK & COMPETÊNCIAS' : 'TECH STACK & SKILLS'} ]
          </span>
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tighter text-[#F2F2F2]">
            {lang === 'pt' ? 'Habilidades & Tecnologias' : 'Skills & Stack'}
          </h2>
          <p className="text-base sm:text-lg opacity-80">
            {lang === 'pt'
              ? 'Conjunto de ferramentas e linguagens que domino para desenvolver soluções de ponta a ponta.'
              : 'Tools and frameworks I use to build end-to-end digital solutions.'}
          </p>
        </div>

        {/* Controls Bar: Category Tabs & Search */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 bg-[#1A1A1A] p-1.5 rounded-full border border-white/10 w-full md:w-auto">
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

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[#9D4EDD] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={lang === 'pt' ? 'Buscar tecnologia...' : 'Search skill...'}
              className="w-full pl-10 pr-4 py-2.5 bg-[#1A1A1A] border border-white/10 focus:border-[#9D4EDD] rounded-full text-xs font-mono text-white placeholder-slate-500 outline-none transition-colors"
            />
          </div>

        </div>

        {/* Skill Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="p-5 rounded-2xl bg-[#1A1A1A] border border-white/10 hover:border-[#9D4EDD] transition-all hover:-translate-y-1 space-y-3 group shadow-lg"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-[#240046] border border-[#9D4EDD]/30 group-hover:bg-[#9D4EDD] transition-colors">
                    {getIcon(skill.iconName)}
                  </div>
                  <div>
                    <h3 className="font-bold text-sm sm:text-base text-[#F2F2F2] uppercase tracking-tight group-hover:text-[#C77DFF] transition-colors">
                      {skill.name}
                    </h3>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#9D4EDD]">
                      {skill.category}
                    </span>
                  </div>
                </div>
                <span className="text-xs font-mono font-bold text-[#E0AAFF] bg-[#3C096C]/40 px-2.5 py-1 rounded-full border border-[#9D4EDD]/30">
                  {skill.level}%
                </span>
              </div>

              {/* Progress bar */}
              <div className="w-full h-1.5 bg-[#0D0D0D] rounded-full overflow-hidden border border-white/5">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.1 }}
                  className="h-full bg-gradient-to-r from-[#7B2CBF] to-[#9D4EDD] rounded-full"
                />
              </div>
            </motion.div>
          ))}
        </div>

        {filteredSkills.length === 0 && (
          <div className="text-center py-12 text-slate-500 text-sm">
            {lang === 'pt' ? 'Nenhuma habilidade encontrada para sua busca.' : 'No skills found matching your search.'}
          </div>
        )}

      </div>
    </section>
  );
};
