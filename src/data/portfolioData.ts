import { Project, Skill, Experience, Service, Testimonial } from '../types';

export const PERSONAL_INFO = {
  name: "Micaelnildo Nogueira",
  nickname: "MN Animat",
  title: {
    pt: "Desenvolvedor Full-Stack & Designer UI/UX",
    en: "Full-Stack Developer & UI/UX Designer"
  },
  bio: {
    pt: "Especialista em construir soluções digitais de alto impacto, combinando design de interface refinado, arquitetura de código moderna e experiências de usuário fluidas. Focado em ecossistema JavaScript/TypeScript, React, Node.js e inteligência artificial.",
    en: "Specialist in building high-impact digital solutions, combining refined interface design, modern code architecture, and fluid user experiences. Focused on JavaScript/TypeScript ecosystem, React, Node.js, and artificial intelligence."
  },
  email: "mnanimat@gmail.com",
  phone: "+55 (85) 99999-9999",
  location: "Brasil (Disponível Remoto Globalmente)",
  github: "https://github.com/mnanimat",
  linkedin: "https://linkedin.com/in/micaelnildo",
  instagram: "https://instagram.com/mnanimat",
  whatsapp: "https://wa.me/5585999999999",
  stats: {
    experienceYears: "3+",
    completedProjects: "25+",
    happyClients: "100%",
    codeCommits: "1.8k+"
  }
};

export const PROJECTS_DATA: Project[] = [
  {
    id: "portfolio-micaelnildo",
    title: "Portfolio Micaelnildo (MN Animat)",
    subtitle: "Portfólio Interativo com IA & Design Responsivo",
    description: {
      pt: "Plataforma de portfólio pessoal moderna construída com React 19, TypeScript, Tailwind CSS, animações fluidas com Motion e assistente de inteligência artificial integrado.",
      en: "Modern personal portfolio platform built with React 19, TypeScript, Tailwind CSS, fluid animations with Motion, and integrated AI assistant."
    },
    longDescription: {
      pt: "Desenvolvido para apresentar de forma dinâmica projetos, habilidades e experiências. Conta com suporte a múltiplos idiomas (PT/EN), alternância de tema claro/escuro, chat com assistente IA via Gemini API para responder dúvidas de recrutadores e formulário de contato integrado.",
      en: "Built to dynamically present projects, skills, and experiences. Features multi-language support (PT/EN), light/dark mode toggle, AI chat assistant via Gemini API to answer recruiters' questions, and an integrated contact form."
    },
    category: "fullstack",
    tags: ["React 19", "TypeScript", "Tailwind CSS", "Gemini AI", "Node.js", "Express"],
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1000&q=80",
    screenshots: [
      "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1000&q=80"
    ],
    githubUrl: "https://github.com/mnanimat/portfolio-micaelnildo",
    demoUrl: "#",
    featured: true,
    features: {
      pt: [
        "Chatbot Inteligente com IA integrado via Gemini API",
        "Suporte completo a Idiomas (Português & Inglês)",
        "Modo Escuro / Claro com persitência de preferência",
        "Animações de alta performance com Motion/React",
        "Filtragem e pesquisa dinâmica de projetos e habilidades",
        "Formulário de contato interativo com validação e feedback com confete"
      ],
      en: [
        "Smart AI Chatbot integrated via Gemini API",
        "Full Multi-language support (Portuguese & English)",
        "Dark / Light theme toggle with saved preferences",
        "High-performance animations with Motion/React",
        "Dynamic searching and filtering for projects and skills",
        "Interactive contact form with validation and celebratory feedback"
      ]
    },
    metrics: "100/100 Lighthouse Performance"
  },
  {
    id: "saas-analytics-dashboard",
    title: "Apex Analytics SaaS Platform",
    subtitle: "Dashboard Financeiro e Métricas em Tempo Real",
    description: {
      pt: "Dashboard analítico para empresas SaaS acompanharem MRR, churn, retenção de clientes e comportamento de consumo em tempo real com gráficos interativos.",
      en: "SaaS analytics dashboard for tracking MRR, churn, customer retention, and usage metrics in real-time with interactive charts."
    },
    longDescription: {
      pt: "Solução completa de business intelligence com visualizações detalhadas, exportação de relatórios em PDF/CSV, filtros temporais avançados e gestão de permissões para times.",
      en: "Complete business intelligence solution with detailed visualizations, PDF/CSV report exports, advanced time filters, and team permission management."
    },
    category: "fullstack",
    tags: ["React", "Next.js", "TypeScript", "Recharts", "Tailwind CSS", "PostgreSQL"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80",
    githubUrl: "https://github.com/mnanimat",
    demoUrl: "#",
    featured: true,
    features: {
      pt: [
        "Gráficos interativos com Recharts e D3",
        "Atualizações em tempo real e WebSockets",
        "Exportação personalizada de dados e relatórios",
        "Design responsivo otimizado para desktop e tablets"
      ],
      en: [
        "Interactive charts powered by Recharts and D3",
        "Real-time updates and WebSockets",
        "Custom data and report export options",
        "Responsive design optimized for desktop and tablets"
      ]
    },
    metrics: "+40% produtividade para usuários"
  },
  {
    id: "ecommerce-design-system",
    title: "NovaMarket E-Commerce & UI System",
    subtitle: "Loja Virtual de Alta Performance com Design System Customizado",
    description: {
      pt: "E-commerce moderno de produtos tecnológicos com catálogo dinâmico, carrinho persistente, checkout seguro e componentes UI reutilizáveis.",
      en: "Modern tech product e-commerce with dynamic catalog, persistent shopping cart, secure checkout, and reusable UI components."
    },
    longDescription: {
      pt: "Focado em taxa de conversão e velocidade de carregamento, o projeto inclui busca instantânea com debounce, categorização por marcas e pagamentos simulados.",
      en: "Focused on conversion rate and loading speed, featuring instant search with debouncing, brand categorization, and payment processing flow."
    },
    category: "frontend",
    tags: ["React", "TypeScript", "Tailwind CSS", "Redux Toolkit", "Framer Motion"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80",
    githubUrl: "https://github.com/mnanimat",
    demoUrl: "#",
    featured: true,
    features: {
      pt: [
        "Filtros de produtos avançados por preço, avaliação e categoria",
        "Carrinho de compras com suporte a cupom de desconto",
        "Design System unificado acessível (WCAG 2.1 AA)",
        "Otimização extrema de imagens e lazy loading"
      ],
      en: [
        "Advanced product filtering by price, rating, and category",
        "Shopping cart with discount coupon support",
        "Unified accessible Design System (WCAG 2.1 AA)",
        "Extreme image optimization and lazy loading"
      ]
    }
  },
  {
    id: "ai-content-studio",
    title: "Genius AI Content Creator",
    subtitle: "Gerador de Conteúdo Automatizado com Gemini API",
    description: {
      pt: "Aplicação Web baseada em IA para geração automatizada de artigos, posts para redes sociais, resumos executivos e ideias de produtos.",
      en: "AI-based web app for automated generation of articles, social media posts, executive summaries, and product ideas."
    },
    longDescription: {
      pt: "Interface limpa e intuitiva onde criadores digitais podem ajustar o tom de voz, idioma e formato da resposta com pré-visualização em Markdown.",
      en: "Clean and intuitive interface where digital creators can adjust tone of voice, language, and output format with live Markdown preview."
    },
    category: "ai",
    tags: ["Gemini API", "React", "Node.js", "Express", "Tailwind CSS"],
    image: "https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=1000&q=80",
    githubUrl: "https://github.com/mnanimat",
    demoUrl: "#",
    featured: false,
    features: {
      pt: [
        "Geração de texto ultra-rápida via Gemini 2.5 Flash",
        "Editor de Markdown integrado com opção de cópia com 1 clique",
        "Histórico de prompts e salvar criações favoritas",
        "Múltiplas opções de tom de voz (Profissional, Descontraído, Vendas)"
      ],
      en: [
        "Ultra-fast text generation via Gemini 2.5 Flash",
        "Integrated Markdown editor with 1-click copy option",
        "Prompt history and favorite creation storage",
        "Multiple tone options (Professional, Casual, Sales)"
      ]
    }
  },
  {
    id: "dev-task-flow",
    title: "TaskFlow Kanban & Time Tracker",
    subtitle: "Gerenciador de Tarefas Ágil para Equipes de Desenvolvimento",
    description: {
      pt: "Aplicação Kanban colaborativa estilo Trello/Jira com arrastar e soltar (Drag & Drop), estimativas de tempo e relatórios de sprints.",
      en: "Collaborative Trello/Jira-style Kanban application with Drag & Drop, time estimates, and sprint report tracking."
    },
    longDescription: {
      pt: "Projetada para desenvolvedores organizarem seus fluxos de trabalho com etiquetas personalizadas, ordenação inteligente e histórico de alterações.",
      en: "Designed for developers to organize workflows with custom labels, smart sorting, and activity history."
    },
    category: "fullstack",
    tags: ["React", "TypeScript", "Tailwind CSS", "Drag & Drop", "REST API"],
    image: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?auto=format&fit=crop&w=1000&q=80",
    githubUrl: "https://github.com/mnanimat",
    demoUrl: "#",
    featured: false,
    features: {
      pt: [
        "Quadros Kanban customizáveis (A Fazer, Em Progresso, Em Revisão, Concluído)",
        "Arrastar e soltar fluido entre colunas",
        "Cronômetro de tarefas e registro de horas trabalhadas",
        "Filtro por prioridade e responsável"
      ],
      en: [
        "Customizable Kanban boards (To Do, In Progress, Review, Done)",
        "Smooth drag and drop between columns",
        "Task timer and work log recording",
        "Filter by priority and assignee"
      ]
    }
  },
  {
    id: "mobile-fitness-app",
    title: "FitPulse Mobile UI Design",
    subtitle: "Conceito de App Mobile de Treino & Nutrição",
    description: {
      pt: "Interface mobile responsiva focada em acompanhamento de atividades físicas, consumo de água, metas diárias e fichas de treinos.",
      en: "Responsive mobile interface focused on workout tracking, hydration monitoring, daily targets, and training routines."
    },
    longDescription: {
      pt: "Protótipo interativo com componentes acessíveis, animações de progresso circular e cards responsivos adaptados para qualquer dispositivo.",
      en: "Interactive prototype featuring accessible components, circular progress animations, and responsive cards tailored for mobile viewports."
    },
    category: "uiux",
    tags: ["Figma", "UI/UX", "React Native", "Tailwind CSS", "Design Systems"],
    image: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=1000&q=80",
    githubUrl: "https://github.com/mnanimat",
    demoUrl: "#",
    featured: false,
    features: {
      pt: [
        "Design limpo com alto contraste e acessibilidade",
        "Componentes reutilizáveis de gráficos de progresso",
        "Modo escuro otimizado para telas OLED",
        "Micro-interações táticas e feedback visual"
      ],
      en: [
        "Clean high-contrast design with accessibility",
        "Reusable progress chart components",
        "Dark mode optimized for OLED screens",
        "Tactile micro-interactions and visual feedback"
      ]
    }
  }
];

export const SKILLS_DATA: Skill[] = [
  // Frontend
  { name: "React / React 19", category: "frontend", level: 95, iconName: "Code2", highlight: true },
  { name: "TypeScript", category: "frontend", level: 92, iconName: "FileCode", highlight: true },
  { name: "JavaScript (ES6+)", category: "frontend", level: 95, iconName: "FileJson", highlight: true },
  { name: "Tailwind CSS", category: "frontend", level: 96, iconName: "Palette", highlight: true },
  { name: "Next.js", category: "frontend", level: 88, iconName: "Globe", highlight: true },
  { name: "HTML5 / CSS3", category: "frontend", level: 98, iconName: "Layout", highlight: false },
  { name: "Motion / Framer", category: "frontend", level: 86, iconName: "Zap", highlight: false },
  { name: "Redux / Zustand", category: "frontend", level: 85, iconName: "Layers", highlight: false },

  // Backend
  { name: "Node.js", category: "backend", level: 88, iconName: "Server", highlight: true },
  { name: "Express.js", category: "backend", level: 90, iconName: "Cpu", highlight: true },
  { name: "REST APIs", category: "backend", level: 92, iconName: "Network", highlight: true },
  { name: "PostgreSQL / SQL", category: "backend", level: 82, iconName: "Database", highlight: false },
  { name: "Firebase / Firestore", category: "backend", level: 85, iconName: "Flame", highlight: false },
  { name: "Integracao IA (Gemini)", category: "backend", level: 90, iconName: "Bot", highlight: true },

  // Ferramentas / Tools
  { name: "Git & GitHub", category: "tools", level: 94, iconName: "GitBranch", highlight: true },
  { name: "Vite / Build Tools", category: "tools", level: 92, iconName: "Wrench", highlight: false },
  { name: "Figma (UI/UX)", category: "tools", level: 85, iconName: "Figma", highlight: true },
  { name: "Docker", category: "tools", level: 78, iconName: "Box", highlight: false },
  { name: "Vercel / Cloud Run", category: "tools", level: 88, iconName: "Cloud", highlight: false },

  // Soft Skills
  { name: "Código Limpo & Clean Code", category: "softskills", level: 95, iconName: "CheckCircle", highlight: true },
  { name: "Resolução de Problemas", category: "softskills", level: 94, iconName: "Lightbulb", highlight: true },
  { name: "Trabalho em Equipe & Agilidade", category: "softskills", level: 90, iconName: "Users", highlight: false },
  { name: "Comunicação Clara", category: "softskills", level: 92, iconName: "MessageSquare", highlight: false }
];

export const EXPERIENCES_DATA: Experience[] = [
  {
    id: "exp-1",
    company: "MN Animat Solutions / Freelance",
    role: {
      pt: "Desenvolvedor Full-Stack Senior & Consultor UI/UX",
      en: "Senior Full-Stack Developer & UI/UX Consultant"
    },
    period: "2023 - Presente",
    location: "Brasil (Remoto)",
    type: "freelance",
    description: {
      pt: [
        "Liderança no desenvolvimento de aplicações web sob medida utilizando React, TypeScript, Node.js e Tailwind CSS.",
        "Desenvolvimento e integração de assistentes de Inteligência Artificial para automatizar atendimento e análise de dados.",
        "Otimização de SEO e performance, elevando scores no Google Lighthouse de 60 para 95+ em múltiplos clientes."
      ],
      en: [
        "Leading the development of custom web applications using React, TypeScript, Node.js, and Tailwind CSS.",
        "Developing and integrating AI assistants to automate customer support and data insights.",
        "SEO and performance optimization, boosting Google Lighthouse scores from 60 to 95+ across multiple clients."
      ]
    },
    technologies: ["React", "TypeScript", "Node.js", "Express", "Tailwind CSS", "Gemini API", "PostgreSQL"]
  },
  {
    id: "exp-2",
    company: "Tech Innovation Studio",
    role: {
      pt: "Desenvolvedor Frontend Web",
      en: "Frontend Web Developer"
    },
    period: "2022 - 2023",
    location: "Remoto",
    type: "full-time",
    description: {
      pt: [
        "Criação de componentes reutilizáveis e manutenção de Design Systems para aplicações SaaS de grande escala.",
        "Colaboração próxima com designers de produto e engenheiros backend no refinamento de protótipos e consumo de APIs REST.",
        "Refatoração de módulos legados com migração para TypeScript e React Hooks."
      ],
      en: [
        "Building reusable components and maintaining Design Systems for large-scale SaaS applications.",
        "Close collaboration with product designers and backend engineers to refine prototypes and consume REST APIs.",
        "Refactoring legacy code modules to TypeScript and modern React Hooks."
      ]
    },
    technologies: ["React", "Next.js", "JavaScript (ES6+)", "Tailwind CSS", "Git", "Figma"]
  },
  {
    id: "exp-3",
    company: "Formação em Ciência da Computação / Tecnologia",
    role: {
      pt: "Análise e Desenvolvimento de Sistemas",
      en: "Systems Analysis & Software Engineering"
    },
    period: "2020 - 2023",
    location: "Brasil",
    type: "education",
    description: {
      pt: [
        "Fundamentos de algoritmos, estruturas de dados, orientação a objetos e bancos de dados relacionais.",
        "Projetos práticos de desenvolvimento web e engenharia de software ágil."
      ],
      en: [
        "Fundamentals of algorithms, data structures, object-oriented programming, and relational databases.",
        "Hands-on projects in web development and agile software engineering."
      ]
    },
    technologies: ["Engenharia de Software", "Estrutura de Dados", "SQL", "JavaScript"]
  }
];

export const SERVICES_DATA: Service[] = [
  {
    id: "web-dev",
    icon: "Layout",
    title: {
      pt: "Desenvolvimento Web de Alta Performance",
      en: "High-Performance Web Development"
    },
    description: {
      pt: "Sites institucionais, landings pages de alta conversão, portfólios e dashboards web responsivos construídos com as tecnologias mais modernas.",
      en: "Institutional websites, high-converting landing pages, portfolios, and responsive web dashboards built with modern tech stack."
    },
    benefits: {
      pt: [
        "Carregamento ultra-rápido e SEO otimizado",
        "Design 100% responsivo para todos os dispositivos",
        "Código limpo, seguro e fácil de manter"
      ],
      en: [
        "Ultra-fast loading and optimized SEO",
        "100% responsive design for all screen sizes",
        "Clean, secure, and easily maintainable codebase"
      ]
    }
  },
  {
    id: "uiux-design",
    icon: "Palette",
    title: {
      pt: "Design de Interface (UI) & Experiência (UX)",
      en: "UI/UX Interface & Experience Design"
    },
    description: {
      pt: "Criação de protótipos interativos no Figma, design systems coesos e arquitetura de informação focada na melhor jornada para o usuário.",
      en: "Interactive Figma prototyping, cohesive design systems, and user-centric information architecture for optimal user journeys."
    },
    benefits: {
      pt: [
        "Protótipos navegáveis antes da codificação",
        "Guia de estilo e componentes padronizados",
        "Foco em acessibilidade e facilidade de uso"
      ],
      en: [
        "Clickable prototypes before code implementation",
        "Standardized style guides and components",
        "Focus on web accessibility and usability"
      ]
    }
  },
  {
    id: "ai-integration",
    icon: "Sparkles",
    title: {
      pt: "Integração de Inteligência Artificial & APIs",
      en: "AI Integration & API Development"
    },
    description: {
      pt: "Adicione recursos de IA inteligente como chatbots, geradores de conteúdo automatizados, recomendação de dados e conexão com serviços de terceiros.",
      en: "Add smart AI features like chatbots, automated content generators, data recommendations, and third-party API connectivity."
    },
    benefits: {
      pt: [
        "Atendimento e suporte automatizado 24/7",
        "Modelos de IA modernos (Gemini, LLMs)",
        "Segurança de dados e proxy de chaves de API"
      ],
      en: [
        "24/7 automated customer support and service",
        "Modern AI models (Gemini, LLMs)",
        "Data security and server-side API proxy"
      ]
    }
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: "test-1",
    name: "Carlos Eduardo",
    role: "CEO & Fundador",
    company: "StartTech Digital",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    comment: {
      pt: "O Micaelnildo entregou nosso projeto antes do prazo com uma qualidade visual impecável. O sistema é extremamente rápido e a comunicação durante todo o processo foi excelente!",
      en: "Micaelnildo delivered our project ahead of schedule with flawless visual quality. The system is super fast and communication throughout the process was top notch!"
    },
    rating: 5
  },
  {
    id: "test-2",
    name: "Mariana Silva",
    role: "Gerente de Produto",
    company: "NexGen SaaS",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
    comment: {
      pt: "Trabalhar com o Micaelnildo foi uma ótima experiência. Ele não só programa perfeitamente como traz excelentes ideias de UX que melhoraram muito a navegação do nosso produto.",
      en: "Working with Micaelnildo was a great experience. He not only codes perfectly but also brings great UX ideas that greatly improved our product navigation."
    },
    rating: 5
  },
  {
    id: "test-3",
    name: "Lucas Mendes",
    role: "Líder Técnico",
    company: "DevStudio",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    comment: {
      pt: "Código muito bem estruturado em React e TypeScript, fácil de integrar e manter. O profissionalismo e a atenção aos detalhes fazem toda a diferença.",
      en: "Very well structured React and TypeScript code, easy to integrate and maintain. His professionalism and attention to detail make all the difference."
    },
    rating: 5
  }
];

export const FAQS_AI = [
  {
    question: "Quem é o Micaelnildo?",
    answer: "Micaelnildo Nogueira (também conhecido como MN Animat) é um Desenvolvedor Full-Stack e Designer UI/UX experiente, focado em criar aplicações web modernas com React, TypeScript, Node.js, Tailwind CSS e Inteligência Artificial."
  },
  {
    question: "Quais são os principais projetos do Micaelnildo?",
    answer: "Os principais destaques incluem o próprio Portfólio Interativo, a plataforma Apex Analytics SaaS, o E-commerce NovaMarket, o gerador Genius AI Content e a aplicação Kanban TaskFlow."
  },
  {
    question: "Como posso entrar em contato ou contratar?",
    answer: "Você pode enviar uma mensagem diretamente no formulário de contato deste portfólio, ou via e-mail mnanimat@gmail.com ou pelo WhatsApp!"
  },
  {
    question: "O Micaelnildo está disponível para trabalho remoto?",
    answer: "Sim! Ele está disponível para projetos freelance, contrato e oportunidades de trabalho remoto em tempo integral nacional ou internacional."
  }
];
