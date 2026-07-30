import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import { PERSONAL_INFO, PROJECTS_DATA, SKILLS_DATA, EXPERIENCES_DATA, SERVICES_DATA } from './src/data/portfolioData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check endpoint
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  // Contact form submission endpoint
  app.post('/api/contact', (req, res) => {
    const { name, email, subject, message, budget } = req.body || {};

    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Por favor, preencha nome, e-mail e mensagem.' });
    }

    console.log(`[Nova Mensagem de Contato de ${name} (${email})]:`, { subject, message, budget });

    return res.json({
      success: true,
      message: 'Mensagem recebida com sucesso! Micaelnildo responderá em breve.'
    });
  });

  // AI Assistant endpoint via Gemini API
  app.post('/api/chat', async (req, res) => {
    try {
      const { message, history = [], lang = 'pt' } = req.body || {};

      if (!message || typeof message !== 'string') {
        return res.status(400).json({ error: 'Mensagem inválida.' });
      }

      const apiKey = process.env.GEMINI_API_KEY;

      if (!apiKey) {
        // Fallback intelligent responses if GEMINI_API_KEY is not set
        const lowerMsg = message.toLowerCase();
        let fallbackReply = "Olá! Sou o Assistente IA do Micaelnildo Nogueira (MN Animat). Como posso te ajudar hoje?";

        if (lowerMsg.includes("projeto") || lowerMsg.includes("portfólio") || lowerMsg.includes("portfolio")) {
          fallbackReply = `O Micaelnildo desenvolveu diversos projetos incríveis, incluindo o **${PROJECTS_DATA[0].title}**, a plataforma **${PROJECTS_DATA[1].title}** e o e-commerce **${PROJECTS_DATA[2].title}**. Você pode filtrá-los na seção de Projetos!`;
        } else if (lowerMsg.includes("contat") || lowerMsg.includes("email") || lowerMsg.includes("e-mail") || lowerMsg.includes("contrat")) {
          fallbackReply = `Você pode entrar em contato com o Micaelnildo pelo e-mail **${PERSONAL_INFO.email}** ou preenchendo o formulário de contato ao final da página!`;
        } else if (lowerMsg.includes("skill") || lowerMsg.includes("habilidade") || lowerMsg.includes("stack") || lowerMsg.includes("tecnologia")) {
          fallbackReply = `O Micaelnildo é especialista em **React, TypeScript, Node.js, Express, Tailwind CSS, Gemini API, PostgreSQL e UI/UX Design**.`;
        } else if (lowerMsg.includes("experiênc") || lowerMsg.includes("trabalho") || lowerMsg.includes("remot")) {
          fallbackReply = `Micaelnildo possui **${PERSONAL_INFO.stats.experienceYears} anos de experiência** em desenvolvimento web full-stack, atuando em projetos freelance e em equipe com total disponibilidade para trabalho remoto!`;
        }

        return res.json({ reply: fallbackReply });
      }

      // System instruction providing rich context about Micaelnildo
      const systemInstruction = `
Você é o assistente virtual inteligente e amigável do desenvolvedor Micaelnildo Nogueira (também conhecido como MN Animat).
Sua missão é responder dúvidas de recrutadores, clientes e visitantes do portfólio sobre o Micaelnildo.

Mantenha um tom profissional, cordial, motivado e claro. Responda preferencialmente no idioma em que o usuário perguntar (${lang === 'pt' ? 'Português' : 'Inglês'}).

Aqui estão os dados sobre o Micaelnildo Nogueira:
- Nome: ${PERSONAL_INFO.name} (${PERSONAL_INFO.nickname})
- Título: ${PERSONAL_INFO.title.pt} / ${PERSONAL_INFO.title.en}
- Resumo Profissional: ${PERSONAL_INFO.bio.pt}
- E-mail de Contato: ${PERSONAL_INFO.email}
- Localização: ${PERSONAL_INFO.location}
- Estatísticas: ${PERSONAL_INFO.stats.experienceYears} de experiência, mais de ${PERSONAL_INFO.stats.completedProjects} projetos concluídos.
- Habilidades Principais: ${SKILLS_DATA.map(s => s.name).join(', ')}.
- Principais Projetos: ${PROJECTS_DATA.map(p => `${p.title} (${p.subtitle})`).join('; ')}.
- Serviços Oferecidos: Desenvolvimento Web de Alta Performance, Design UI/UX, Integração com IA.
- Disponibilidade: Aberto para freelance, projetos sob medida e contratos CLT/PJ remotos.

Se a pergunta não estiver relacionada ao Micaelnildo ou a serviços de desenvolvimento/tecnologia, responda educadamente relacionando o assunto de volta às capacidades técnicas e contatos dele.
`;

      const ai = new GoogleGenAI({ apiKey });

      // Build chat contents including previous turns
      const contents: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> = [];

      if (Array.isArray(history)) {
        for (const msg of history.slice(-6)) {
          if (msg.sender && msg.text) {
            contents.push({
              role: msg.sender === 'user' ? 'user' : 'model',
              parts: [{ text: msg.text }]
            });
          }
        }
      }

      contents.push({
        role: 'user',
        parts: [{ text: message }]
      });

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents,
        config: {
          systemInstruction,
          temperature: 0.7,
          maxOutputTokens: 500,
        }
      });

      const replyText = response.text || "Estou aqui para ajudar com qualquer informação sobre o Micaelnildo e seus projetos!";
      return res.json({ reply: replyText });

    } catch (err: any) {
      console.error('Erro na rota /api/chat:', err);
      return res.status(500).json({
        reply: "Ocorreu um erro ao processar sua pergunta. Por favor, tente novamente ou entre em contato diretamente pelo e-mail mnanimat@gmail.com!"
      });
    }
  });

  // Vite development middleware or production static server
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`>>> Servidor do Portfólio rodando em http://localhost:${PORT}`);
  });
}

startServer();
