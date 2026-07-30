import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, X, Send, Bot, User, Sparkles, Loader2, RefreshCw } from 'lucide-react';
import { Language, ChatMessage } from '../types';

interface AiAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

export const AiAssistantModal: React.FC<AiAssistantModalProps> = ({
  isOpen,
  onClose,
  lang,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text:
        lang === 'pt'
          ? 'Olá! Sou o Assistente IA do Micaelnildo Nogueira (MN Animat). Como posso te ajudar hoje? Pergunte sobre experiências, projetos, stack técnica ou disponibilidade para contratar!'
          : 'Hello! I am Micaelnildo Nogueira\'s AI Assistant. How can I help you today? Ask me about experiences, projects, tech stack, or availability for hiring!',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const quickPrompts = [
    lang === 'pt' ? 'Quais são as principais tecnologias?' : 'What is his main tech stack?',
    lang === 'pt' ? 'Quais projetos ele já desenvolveu?' : 'What projects has he built?',
    lang === 'pt' ? 'Como posso entrar em contato ou contratar?' : 'How can I contact or hire him?',
    lang === 'pt' ? 'Qual a experiência profissional dele?' : 'What is his work experience?',
  ];

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSend = async (textToSend?: string) => {
    const query = (textToSend || input).trim();
    if (!query || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          history: messages,
          lang,
        }),
      });

      const data = await res.json();
      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: data.reply || (lang === 'pt' ? 'Obrigado pelo contato! Posso ajudar com mais algo?' : 'Thanks for asking! Can I help with anything else?'),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error(err);
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: lang === 'pt' ? 'Ocorreu um erro ao conectar. Tente novamente ou entre em contato pelo e-mail mnanimat@gmail.com!' : 'Error connecting to AI. Please try again or email mnanimat@gmail.com!',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0D0D0D]/90 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.25 }}
        className="relative w-full max-w-2xl bg-[#1A1A1A] border border-white/10 rounded-tl-[40px] rounded-br-[40px] shadow-2xl overflow-hidden flex flex-col h-[650px] max-h-[90vh]"
      >
        {/* Header */}
        <div className="px-6 py-4 bg-[#0D0D0D] border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#240046] border border-[#9D4EDD] flex items-center justify-center text-[#9D4EDD] shadow-md shadow-[#9D4EDD]/30">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-black uppercase tracking-tight text-[#F2F2F2] text-base flex items-center gap-2">
                <span>Micaelnildo AI</span>
                <span className="w-2 h-2 rounded-full bg-[#9D4EDD] animate-pulse" />
              </h3>
              <p className="text-[10px] font-mono text-[#9D4EDD]">
                // Powered by Gemini AI Engine
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/10 text-[#F2F2F2]/60 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 p-6 overflow-y-auto space-y-4 bg-[#1A1A1A] font-sans">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${
                msg.sender === 'user' ? 'flex-row-reverse' : ''
              }`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-white text-xs font-mono font-bold ${
                  msg.sender === 'user'
                    ? 'bg-[#9D4EDD]'
                    : 'bg-[#240046] border border-[#9D4EDD] text-[#C77DFF]'
                }`}
              >
                {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              <div
                className={`max-w-[80%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-[#9D4EDD] text-white rounded-tr-none'
                    : 'bg-[#0D0D0D] border border-white/10 text-[#F2F2F2] rounded-tl-none'
                }`}
              >
                <p className="whitespace-pre-wrap">{msg.text}</p>
                <span
                  className={`block text-[10px] font-mono mt-2 opacity-60 ${
                    msg.sender === 'user' ? 'text-right' : 'text-left'
                  }`}
                >
                  {msg.timestamp}
                </span>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex items-center gap-3 text-[#9D4EDD] text-xs font-mono">
              <div className="w-8 h-8 rounded-full bg-[#240046] border border-[#9D4EDD] flex items-center justify-center text-[#9D4EDD]">
                <Loader2 className="w-4 h-4 animate-spin" />
              </div>
              <span className="italic">// {lang === 'pt' ? 'Micaelnildo AI está pensando...' : 'Micaelnildo AI is thinking...'}</span>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Quick Prompts Suggestions */}
        <div className="px-6 py-2.5 bg-[#0D0D0D] border-t border-white/10 overflow-x-auto flex items-center gap-2 font-mono">
          <Sparkles className="w-4 h-4 text-[#9D4EDD] shrink-0" />
          <div className="flex items-center gap-2 no-scrollbar whitespace-nowrap">
            {quickPrompts.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(prompt)}
                disabled={isLoading}
                className="px-3 py-1.5 rounded-full bg-[#1A1A1A] border border-white/10 hover:border-[#9D4EDD] text-[#F2F2F2] hover:text-[#C77DFF] text-[11px] font-medium transition-colors cursor-pointer shrink-0"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>

        {/* Input Bar */}
        <div className="p-4 bg-[#0D0D0D] border-t border-white/10 flex items-center gap-3 font-mono">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={lang === 'pt' ? 'Digite sua pergunta...' : 'Ask anything about Micaelnildo...'}
            disabled={isLoading}
            className="flex-1 px-4 py-3 bg-[#1A1A1A] border border-white/10 focus:border-[#9D4EDD] rounded-full text-xs sm:text-sm text-white placeholder-slate-500 outline-none transition-colors"
          />
          <button
            onClick={() => handleSend()}
            disabled={!input.trim() || isLoading}
            className="p-3 rounded-full bg-[#9D4EDD] hover:bg-[#7B2CBF] disabled:opacity-50 text-white transition-colors cursor-pointer shadow-lg"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </div>
  );
};
