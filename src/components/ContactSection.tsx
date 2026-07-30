import React, { useState } from 'react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle, Loader2, Github, Linkedin, Instagram } from 'lucide-react';
import { Language, ContactForm } from '../types';
import { PERSONAL_INFO } from '../data/portfolioData';

interface ContactSectionProps {
  lang: Language;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ lang }) => {
  const [formData, setFormData] = useState<ContactForm>({
    name: '',
    email: '',
    subject: '',
    message: '',
    budget: '< $1,000',
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const budgetOptions = [
    '< R$ 3.000 / < $1k',
    'R$ 3.000 - R$ 10.000 / $1k - $3k',
    'R$ 10.000+ / $3k+',
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorMessage(lang === 'pt' ? 'Por favor, preencha nome, e-mail e mensagem.' : 'Please fill in name, email, and message.');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success) {
        setSubmitted(true);
        // Confetti celebration
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
        });

        setFormData({
          name: '',
          email: '',
          subject: '',
          message: '',
          budget: '< $1,000',
        });
      } else {
        setErrorMessage(data.error || 'Erro ao enviar mensagem.');
      }
    } catch (err) {
      console.error(err);
      setErrorMessage(lang === 'pt' ? 'Erro de conexão ao enviar formulário.' : 'Connection error submitting form.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 relative bg-slate-950/60 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <span className="text-[#9D4EDD] font-mono text-xs uppercase tracking-widest font-bold">
            [ {lang === 'pt' ? 'VAMOS CONVERSAR' : "LET'S TALK"} ]
          </span>
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tighter text-[#F2F2F2]">
            {lang === 'pt' ? 'Entre em Contato' : 'Get in Touch'}
          </h2>
          <p className="text-base sm:text-lg opacity-80">
            {lang === 'pt'
              ? 'Tem um projeto em mente, proposta de trabalho ou quer apenas trocar uma ideia? Mande uma mensagem!'
              : 'Have a project in mind, job opportunity, or just want to say hi? Drop me a line!'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Direct Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-tl-[40px] rounded-br-[40px] bg-[#1A1A1A] border border-white/10 space-y-6 shadow-xl">
              <h3 className="text-xl font-black uppercase tracking-tight text-[#F2F2F2]">
                {lang === 'pt' ? 'Informações de Contato' : 'Contact Information'}
              </h3>
              <p className="opacity-80 text-xs sm:text-sm leading-relaxed">
                {lang === 'pt'
                  ? 'Estou disponível para novos projetos de desenvolvimento, consultoria UI/UX e posições remotas.'
                  : 'Available for new software development contracts, UI/UX consulting, and remote positions.'}
              </p>

              <div className="space-y-4 pt-2">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-[#0D0D0D] border border-white/10 hover:border-[#9D4EDD] transition-colors group"
                >
                  <div className="w-10 h-10 rounded-full bg-[#240046] border border-[#9D4EDD] flex items-center justify-center text-[#9D4EDD] group-hover:bg-[#9D4EDD] group-hover:text-white transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-mono uppercase text-[#9D4EDD]">Email</span>
                    <span className="font-mono font-bold text-sm text-[#F2F2F2] group-hover:text-[#C77DFF] transition-colors">
                      {PERSONAL_INFO.email}
                    </span>
                  </div>
                </a>

                <a
                  href={PERSONAL_INFO.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-2xl bg-[#0D0D0D] border border-white/10 hover:border-[#9D4EDD] transition-colors group"
                >
                  <div className="w-10 h-10 rounded-full bg-[#240046] border border-[#9D4EDD] flex items-center justify-center text-[#9D4EDD] group-hover:bg-[#9D4EDD] group-hover:text-white transition-colors">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-mono uppercase text-[#9D4EDD]">WhatsApp / Telegram</span>
                    <span className="font-mono font-bold text-sm text-[#F2F2F2] group-hover:text-[#C77DFF] transition-colors">
                      {PERSONAL_INFO.phone}
                    </span>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#0D0D0D] border border-white/10">
                  <div className="w-10 h-10 rounded-full bg-[#240046] border border-[#9D4EDD] flex items-center justify-center text-[#9D4EDD]">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-mono uppercase text-[#9D4EDD]">{lang === 'pt' ? 'Localização' : 'Location'}</span>
                    <span className="font-mono font-bold text-sm text-[#F2F2F2]">
                      {PERSONAL_INFO.location}
                    </span>
                  </div>
                </div>
              </div>

              {/* Social Channels */}
              <div className="pt-4 border-t border-white/10">
                <span className="block text-xs font-mono font-bold text-[#9D4EDD] mb-3 uppercase tracking-wider">
                  {lang === 'pt' ? 'Siga nas Redes:' : 'Follow Me:'}
                </span>
                <div className="flex items-center gap-3">
                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full bg-[#0D0D0D] border border-white/10 hover:border-[#9D4EDD] text-[#F2F2F2] hover:text-[#9D4EDD] transition-all hover:scale-105"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full bg-[#0D0D0D] border border-white/10 hover:border-[#9D4EDD] text-[#F2F2F2] hover:text-[#9D4EDD] transition-all hover:scale-105"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a
                    href={PERSONAL_INFO.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full bg-[#0D0D0D] border border-white/10 hover:border-[#9D4EDD] text-[#F2F2F2] hover:text-[#9D4EDD] transition-all hover:scale-105"
                  >
                    <Instagram className="w-5 h-5" />
                  </a>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-8 rounded-tl-[40px] rounded-br-[40px] bg-[#1A1A1A] border border-white/10 shadow-xl">
              
              {submitted ? (
                <div className="py-12 text-center space-y-4 font-mono">
                  <div className="w-16 h-16 rounded-full bg-[#240046] border border-[#9D4EDD] text-[#C77DFF] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-black uppercase text-[#F2F2F2]">
                    {lang === 'pt' ? 'Mensagem Enviada!' : 'Message Sent!'}
                  </h3>
                  <p className="opacity-80 text-xs sm:text-sm max-w-md mx-auto">
                    {lang === 'pt'
                      ? 'Obrigado por entrar em contato. Micaelnildo responderá o mais breve possível diretamente no seu e-mail.'
                      : 'Thanks for reaching out. Micaelnildo will reply to your email as soon as possible.'}
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 rounded-full bg-[#9D4EDD] text-white font-mono text-xs uppercase font-bold tracking-wider transition-transform hover:scale-105 cursor-pointer shadow-lg"
                  >
                    {lang === 'pt' ? 'Enviar outra mensagem' : 'Send another message'}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <h3 className="text-xl font-black uppercase tracking-tight text-[#F2F2F2]">
                    {lang === 'pt' ? 'Formulário de Mensagem' : 'Send a Message'}
                  </h3>

                  {errorMessage && (
                    <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-mono font-semibold flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Name */}
                    <div className="space-y-2">
                      <label className="text-xs font-mono font-bold text-[#9D4EDD] uppercase tracking-wider">
                        {lang === 'pt' ? 'Seu Nome *' : 'Your Name *'}
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Ex: Ana Souza"
                        required
                        className="w-full px-4 py-3 bg-[#0D0D0D] border border-white/10 focus:border-[#9D4EDD] rounded-full text-xs font-mono text-white placeholder-slate-600 outline-none transition-colors"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <label className="text-xs font-mono font-bold text-[#9D4EDD] uppercase tracking-wider">
                        {lang === 'pt' ? 'Seu E-mail *' : 'Your Email *'}
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="ana@empresa.com"
                        required
                        className="w-full px-4 py-3 bg-[#0D0D0D] border border-white/10 focus:border-[#9D4EDD] rounded-full text-xs font-mono text-white placeholder-slate-600 outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Subject */}
                    <div className="space-y-2">
                      <label className="text-xs font-mono font-bold text-[#9D4EDD] uppercase tracking-wider">
                        {lang === 'pt' ? 'Assunto' : 'Subject'}
                      </label>
                      <input
                        type="text"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        placeholder={lang === 'pt' ? 'Ex: Novo Projeto Web' : 'e.g. New Web Project'}
                        className="w-full px-4 py-3 bg-[#0D0D0D] border border-white/10 focus:border-[#9D4EDD] rounded-full text-xs font-mono text-white placeholder-slate-600 outline-none transition-colors"
                      />
                    </div>

                    {/* Budget */}
                    <div className="space-y-2">
                      <label className="text-xs font-mono font-bold text-[#9D4EDD] uppercase tracking-wider">
                        {lang === 'pt' ? 'Orçamento Estimado' : 'Estimated Budget'}
                      </label>
                      <select
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        className="w-full px-4 py-3 bg-[#0D0D0D] border border-white/10 focus:border-[#9D4EDD] rounded-full text-xs font-mono text-white outline-none transition-colors"
                      >
                        {budgetOptions.map((opt) => (
                          <option key={opt} value={opt} className="bg-[#1A1A1A] text-white">
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <label className="text-xs font-mono font-bold text-[#9D4EDD] uppercase tracking-wider">
                      {lang === 'pt' ? 'Sua Mensagem *' : 'Your Message *'}
                    </label>
                    <textarea
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder={
                        lang === 'pt'
                          ? 'Descreva detalhes do seu projeto, prazos ou objetivos...'
                          : 'Describe project details, goals, or timelines...'
                      }
                      required
                      className="w-full px-4 py-3 bg-[#0D0D0D] border border-white/10 focus:border-[#9D4EDD] rounded-2xl text-xs sm:text-sm text-white placeholder-slate-600 outline-none transition-colors resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 rounded-full bg-[#9D4EDD] hover:bg-[#7B2CBF] text-white font-mono text-xs uppercase tracking-widest font-bold shadow-lg shadow-[#9D4EDD]/30 hover:scale-[1.01] active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>{lang === 'pt' ? 'ENVIANDO...' : 'SENDING...'}</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        <span>{lang === 'pt' ? 'ENVIAR MENSAGEM' : 'SEND MESSAGE'}</span>
                      </>
                    )}
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
