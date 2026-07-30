import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Briefcase, GraduationCap, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { Language } from '../types';
import { EXPERIENCES_DATA } from '../data/portfolioData';

interface ExperienceSectionProps {
  lang: Language;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({ lang }) => {
  const [tab, setTab] = useState<'work' | 'education'>('work');

  const filtered = EXPERIENCES_DATA.filter((exp) =>
    tab === 'work' ? exp.type !== 'education' : exp.type === 'education'
  );

  return (
    <section id="experience" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <span className="text-[#9D4EDD] font-mono text-xs uppercase tracking-widest font-bold">
            [ {lang === 'pt' ? 'HISTÓRICO PROFISSIONAL' : 'CAREER HISTORY'} ]
          </span>
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tighter text-[#F2F2F2]">
            {lang === 'pt' ? 'Trajetória & Formação' : 'Experience & Education'}
          </h2>
          <p className="text-base sm:text-lg opacity-80">
            {lang === 'pt'
              ? 'Acompanhe minha evolução profissional, atuação em projetos e conhecimentos adquiridos.'
              : 'Follow my career growth, project experience, and academic foundation.'}
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1.5 bg-[#1A1A1A] border border-white/10 rounded-full gap-2">
            <button
              onClick={() => setTab('work')}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-mono uppercase tracking-wider font-bold transition-all cursor-pointer ${
                tab === 'work'
                  ? 'bg-[#9D4EDD] text-white shadow-lg shadow-[#9D4EDD]/30'
                  : 'text-[#F2F2F2]/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <Briefcase className="w-4 h-4 text-white" />
              <span>{lang === 'pt' ? 'Experiência' : 'Work'}</span>
            </button>

            <button
              onClick={() => setTab('education')}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-mono uppercase tracking-wider font-bold transition-all cursor-pointer ${
                tab === 'education'
                  ? 'bg-[#9D4EDD] text-white shadow-lg shadow-[#9D4EDD]/30'
                  : 'text-[#F2F2F2]/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <GraduationCap className="w-4 h-4 text-white" />
              <span>{lang === 'pt' ? 'Formação' : 'Education'}</span>
            </button>
          </div>
        </div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto space-y-8 relative before:absolute before:inset-0 before:left-4 sm:before:left-1/2 before:w-0.5 before:bg-[#9D4EDD]/30 before:-ml-px">
          {filtered.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="relative flex flex-col sm:flex-row items-start group"
            >
              {/* Timeline Center Dot */}
              <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 top-0 w-8 h-8 rounded-full bg-[#240046] border-2 border-[#9D4EDD] flex items-center justify-center text-[#9D4EDD] z-10 shadow-md group-hover:bg-[#9D4EDD] group-hover:text-white transition-colors">
                {exp.type === 'education' ? <GraduationCap className="w-4 h-4" /> : <Briefcase className="w-4 h-4" />}
              </div>

              {/* Content Card (Alternating left/right on desktop) */}
              <div className={`w-full sm:w-[calc(50%-2rem)] pl-12 sm:pl-0 ${index % 2 === 0 ? 'sm:mr-auto sm:pr-8' : 'sm:ml-auto sm:pl-8'}`}>
                <div className="p-6 rounded-tl-[30px] rounded-br-[30px] bg-[#1A1A1A] border border-white/10 hover:border-[#9D4EDD] transition-all space-y-4 shadow-xl">
                  
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3 font-mono text-xs">
                    <span className="font-bold text-[#E0AAFF] flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#9D4EDD]" />
                      <span>{exp.period}</span>
                    </span>
                    <span className="font-medium opacity-70 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-[#9D4EDD]" />
                      <span>{exp.location}</span>
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-black uppercase tracking-tight text-[#F2F2F2]">
                      {exp.role[lang]}
                    </h3>
                    <p className="text-xs font-mono font-bold text-[#9D4EDD] mt-0.5">
                      // {exp.company}
                    </p>
                  </div>

                  <ul className="space-y-2 text-xs sm:text-sm text-[#F2F2F2]/90 font-sans">
                    {exp.description[lang].map((bullet, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#9D4EDD] shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {exp.technologies.length > 0 && (
                    <div className="pt-2 flex flex-wrap gap-1.5 font-mono text-[10px]">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-full bg-[#0D0D0D] text-[#F2F2F2]/80 border border-white/10"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}

                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
