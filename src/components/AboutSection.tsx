import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle, Zap, ShieldCheck, HeartHandshake, Code, UserCheck, Sparkles } from 'lucide-react';
import { Language } from '../types';
import { PERSONAL_INFO } from '../data/portfolioData';

interface AboutSectionProps {
  lang: Language;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ lang }) => {
  const highlights = [
    {
      icon: Code,
      title: lang === 'pt' ? 'Código Limpo & Tipado' : 'Clean & Typed Code',
      desc: lang === 'pt' ? 'Padrões de engenharia modernos com TypeScript, arquitetura modular e alta legibilidade.' : 'Modern engineering standards with TypeScript, modular architecture, and legibility.'
    },
    {
      icon: Zap,
      title: lang === 'pt' ? 'Foco em Performance' : 'Performance First',
      desc: lang === 'pt' ? 'Aplicações ultra-rápidas otimizadas para SEO, acessibilidade e consumo eficiente de recursos.' : 'Lightning-fast apps optimized for SEO, accessibility, and efficient resource usage.'
    },
    {
      icon: ShieldCheck,
      title: lang === 'pt' ? 'Soluções Escaláveis' : 'Scalable Solutions',
      desc: lang === 'pt' ? 'Sistemas prontos para crescer, com testes, segurança de dados e integrações robustas.' : 'Systems ready to scale with unit tests, data security, and robust integrations.'
    },
    {
      icon: HeartHandshake,
      title: lang === 'pt' ? 'Compromisso com Prazos' : 'On-Time Delivery',
      desc: lang === 'pt' ? 'Comunicação transparente, acompanhamento contínuo e entregas que superam expectativas.' : 'Transparent communication, regular updates, and deliveries that exceed expectations.'
    }
  ];

  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <span className="text-[#9D4EDD] font-mono text-xs uppercase tracking-widest font-bold">
            [ {lang === 'pt' ? 'CONHEÇA O DESENVOLVEDOR' : 'MEET THE DEVELOPER'} ]
          </span>
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tighter text-[#F2F2F2]">
            {lang === 'pt' ? 'Sobre Micaelnildo' : 'About Micaelnildo'}
          </h2>
          <p className="text-base sm:text-lg opacity-80 max-w-xl mx-auto">
            {lang === 'pt' 
              ? 'Transformando conceitos em interfaces de alto impacto, velocidade e elegância.' 
              : 'Transforming concepts into high-impact, fast, and elegant interfaces.'}
          </p>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Bio Description Box */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 space-y-6 bg-[#1A1A1A] border border-white/10 p-8 rounded-tl-[40px] rounded-br-[40px] shadow-2xl relative"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full border border-[#9D4EDD] bg-[#240046] flex items-center justify-center text-[#9D4EDD]">
                <UserCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-black uppercase tracking-tight text-[#F2F2F2]">Micaelnildo (MN Animat)</h3>
                <p className="text-xs font-mono text-[#9D4EDD] font-bold">{PERSONAL_INFO.title[lang]}</p>
              </div>
            </div>

            <p className="opacity-90 leading-relaxed text-sm sm:text-base font-sans">
              {lang === 'pt' ? (
                <>
                  Sou um desenvolvedor apaixonado por tecnologia e inovação, com foco no ecossistema <strong className="text-[#E0AAFF]">JavaScript, TypeScript, React, Node.js e Inteligência Artificial</strong>. Minha trajetória é marcada pela busca constante por aperfeiçoamento, aplicando as melhores práticas de UI/UX para criar produtos com valor real.
                </>
              ) : (
                <>
                  I am a developer passionate about technology and innovation, focusing on the <strong className="text-[#E0AAFF]">JavaScript, TypeScript, React, Node.js, and Artificial Intelligence</strong> ecosystem. My career is defined by continuous growth, applying UI/UX best practices to build high-value digital products.
                </>
              )}
            </p>

            <p className="opacity-80 leading-relaxed text-sm sm:text-base font-sans">
              {lang === 'pt' ? (
                <>
                  Atuo desde a concepção do design visual até a implementação do backend e integração de APIs inteligentes. Seja em projetos independentes ou colaborando em equipes ágeis, priorizo clareza no código e excelência.
                </>
              ) : (
                <>
                  I work from initial UI design concepts through backend execution and smart API integrations. Whether on freelance ventures or within agile teams, I prioritize code clarity and excellence.
                </>
              )}
            </p>

            <div className="pt-4 grid grid-cols-2 gap-4 border-t border-white/10 font-mono text-xs">
              <div className="flex items-center gap-2 font-semibold text-[#F2F2F2]">
                <CheckCircle className="w-4 h-4 text-[#9D4EDD]" />
                <span>{lang === 'pt' ? 'Desenvolvimento Web' : 'Web Development'}</span>
              </div>
              <div className="flex items-center gap-2 font-semibold text-[#F2F2F2]">
                <CheckCircle className="w-4 h-4 text-[#9D4EDD]" />
                <span>{lang === 'pt' ? 'UI/UX & Prototipagem' : 'UI/UX & Prototyping'}</span>
              </div>
              <div className="flex items-center gap-2 font-semibold text-[#F2F2F2]">
                <CheckCircle className="w-4 h-4 text-[#9D4EDD]" />
                <span>{lang === 'pt' ? 'Integrações de IA' : 'AI Integrations'}</span>
              </div>
              <div className="flex items-center gap-2 font-semibold text-[#F2F2F2]">
                <CheckCircle className="w-4 h-4 text-[#9D4EDD]" />
                <span>{lang === 'pt' ? 'APIs REST & Server' : 'REST APIs & Server'}</span>
              </div>
            </div>
          </motion.div>

          {/* Core Values Grid */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {highlights.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="p-6 rounded-2xl bg-[#1A1A1A] border border-white/10 hover:border-[#9D4EDD] transition-all hover:-translate-y-1 group shadow-lg"
                >
                  <div className="w-10 h-10 rounded-full border border-[#9D4EDD] bg-[#240046] flex items-center justify-center text-[#9D4EDD] mb-4 group-hover:bg-[#9D4EDD] group-hover:text-white transition-all">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-bold uppercase tracking-tight text-[#F2F2F2] mb-2">{item.title}</h4>
                  <p className="text-xs sm:text-sm opacity-70 leading-relaxed">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
};
