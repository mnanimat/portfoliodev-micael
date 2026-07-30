import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote, MessageSquareHeart } from 'lucide-react';
import { Language } from '../types';
import { TESTIMONIALS_DATA } from '../data/portfolioData';

interface TestimonialsSectionProps {
  lang: Language;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ lang }) => {
  return (
    <section className="py-20 relative bg-slate-950/40 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <span className="text-[#9D4EDD] font-mono text-xs uppercase tracking-widest font-bold">
            [ {lang === 'pt' ? 'RECOMENDAÇÕES & AVALIAÇÕES' : 'REVIEWS & FEEDBACK'} ]
          </span>
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tighter text-[#F2F2F2]">
            {lang === 'pt' ? 'O que dizem do meu trabalho' : 'What Partners Say'}
          </h2>
          <p className="text-base sm:text-lg opacity-80">
            {lang === 'pt'
              ? 'Depoimentos de clientes, líderes de equipe e parceiros de projetos.'
              : 'Feedback from clients, team leads, and project partners.'}
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS_DATA.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="p-8 rounded-tl-[30px] rounded-br-[30px] bg-[#1A1A1A] border border-white/10 hover:border-[#9D4EDD] transition-all flex flex-col justify-between space-y-6 relative group shadow-xl"
            >
              <Quote className="w-10 h-10 text-[#9D4EDD]/20 absolute top-6 right-6" />

              <div className="space-y-4">
                {/* Star rating */}
                <div className="flex items-center gap-1 text-[#9D4EDD]">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#9D4EDD]" />
                  ))}
                </div>

                <p className="opacity-90 text-xs sm:text-sm leading-relaxed italic font-sans">
                  "{item.comment[lang]}"
                </p>
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-white/10 font-sans">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="w-11 h-11 rounded-full object-cover border border-[#9D4EDD]"
                />
                <div>
                  <h4 className="font-black uppercase tracking-tight text-sm text-[#F2F2F2]">{item.name}</h4>
                  <p className="text-xs opacity-70 font-mono">
                    {item.role} • <span className="text-[#9D4EDD]">{item.company}</span>
                  </p>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
