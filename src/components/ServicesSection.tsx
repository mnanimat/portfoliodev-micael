import React from 'react';
import { motion } from 'motion/react';
import { Layout, Palette, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import { Language } from '../types';
import { SERVICES_DATA } from '../data/portfolioData';

interface ServicesSectionProps {
  lang: Language;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ lang }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Layout': return <Layout className="w-6 h-6 text-indigo-400" />;
      case 'Palette': return <Palette className="w-6 h-6 text-violet-400" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6 text-cyan-400" />;
      default: return <Layout className="w-6 h-6 text-indigo-400" />;
    }
  };

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="services" className="py-20 relative bg-slate-950/50 border-y border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <span className="text-[#9D4EDD] font-mono text-xs uppercase tracking-widest font-bold">
            [ {lang === 'pt' ? 'O QUE EU OFEREÇO' : 'WHAT I OFFER'} ]
          </span>
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tighter text-[#F2F2F2]">
            {lang === 'pt' ? 'Serviços & Soluções' : 'Services & Solutions'}
          </h2>
          <p className="text-base sm:text-lg opacity-80">
            {lang === 'pt'
              ? 'Como posso ajudar sua empresa, startup ou projeto a alcançar o próximo nível digital.'
              : 'How I can help your company, startup, or product reach the next level.'}
          </p>
        </div>

        {/* Services Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICES_DATA.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="p-8 rounded-tl-[40px] rounded-br-[40px] bg-[#1A1A1A] border border-white/10 hover:border-[#9D4EDD] transition-all hover:-translate-y-2 flex flex-col justify-between space-y-6 group shadow-xl"
            >
              <div className="space-y-4">
                <div className="w-14 h-14 rounded-full border border-[#9D4EDD] bg-[#240046] flex items-center justify-center text-[#9D4EDD] group-hover:bg-[#9D4EDD] group-hover:text-white transition-all">
                  {getIcon(service.icon)}
                </div>

                <h3 className="text-xl font-black uppercase tracking-tight text-[#F2F2F2] group-hover:text-[#C77DFF] transition-colors">
                  {service.title[lang]}
                </h3>

                <p className="opacity-80 text-xs sm:text-sm leading-relaxed">
                  {service.description[lang]}
                </p>

                <div className="pt-2 space-y-2 border-t border-white/10 font-sans">
                  {service.benefits[lang].map((benefit, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs text-[#F2F2F2]/90">
                      <CheckCircle2 className="w-4 h-4 text-[#9D4EDD] shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={scrollToContact}
                className="w-full py-3.5 rounded-full border border-[#9D4EDD] text-[#9D4EDD] hover:bg-[#9D4EDD] hover:text-white font-mono text-xs font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg"
              >
                <span>{lang === 'pt' ? 'Solicitar Orçamento' : 'Request Proposal'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
