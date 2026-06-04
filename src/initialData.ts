import { MarketPublication, FollowerLead, MarketNews, User } from "./types";

// User credentials & demo profiles
export const DEMO_USERS: User[] = [
  {
    id: "user-admin",
    name: "Aline Albuquerque (Admin)",
    email: "admin@marketanalist.com",
    role: "admin",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=120",
    department: "Diretoria de Growth",
  },
  {
    id: "user-analyst",
    name: "Rodrigo Santos",
    email: "user@marketanalist.com",
    role: "user",
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=120",
    department: "Marketing de Performance",
  }
];

// 12 Initial publications designed with different stats to make sorting for Top 10 Viewed and Top 10 Commented distinct and beautiful
export const INITIAL_PUBLICATIONS: MarketPublication[] = [
  {
    id: "pub-1",
    title: "Como a automação residencial vai revolucionar o varejo até o próximo semestre",
    category: "Automação & IoT",
    views: 45200,
    comments: 852,
    likes: 3100,
    author: "Sofia Loren",
    date: "Apenas hoje",
    contentTopic: "Automação, Eficiência, Tendências de Varejo, Inovação Tecnológica"
  },
  {
    id: "pub-2",
    title: "10 ferramentas gratuitas de Inteligência Artificial para aumentar vendas",
    category: "I.A. & Produtividade",
    views: 38900,
    comments: 1240, // Top commented
    likes: 4200,
    author: "Marcio Oliveira",
    date: "Ontem",
    contentTopic: "Ferramentas de I.A., Produtividade, Automação de Vendas, Low Code"
  },
  {
    id: "pub-3",
    title: "O declínio dos cookies de terceiros: Como sua empresa deve se preparar para o apagão",
    category: "Privacidade de Dados",
    views: 31200,
    comments: 412,
    likes: 1800,
    author: "Patricia Mendes",
    date: "2 dias atrás",
    contentTopic: "Cookies de terceiros, LGPD, Anúncios Online, Gestão de Audiência"
  },
  {
    id: "pub-4",
    title: "Por que as marcas nativas digitais (DNVB) estão migrando para lojas físicas",
    category: "E-Commerce",
    views: 29500,
    comments: 915,
    likes: 2400,
    author: "Guilherme Reis",
    date: "3 dias atrás",
    contentTopic: "Lojas físicas, DNVB, Omnichannel, Retalho do Futuro"
  },
  {
    id: "pub-5",
    title: "Estratégia de Conteúdo Omnichannel: Conectando redes e ponto de venda físico",
    category: "Omnichannel",
    views: 27100,
    comments: 1105,
    likes: 3800,
    author: "Beatriz Franco",
    date: "3 dias atrás",
    contentTopic: "Engajamento, Omnichannel, Copywriting Avançado, Pontos de Venda"
  },
  {
    id: "pub-6",
    title: "O futuro do comércio conversacional: Clientes preferem finalizar compras no WhatsApp",
    category: "Atendimento & Vendas",
    views: 26800,
    comments: 1150,
    likes: 2990,
    author: "Roberto Costa",
    date: "4 dias atrás",
    contentTopic: "WhatsApp Business, Conversational Commerce, Suporte Imediato"
  },
  {
    id: "pub-7",
    title: "Como estruturar um programa de indicação (Referral) que cresce sozinho",
    category: "Growth Hacking",
    views: 24300,
    comments: 630,
    likes: 1950,
    author: "Felipe Melo",
    date: "5 dias atrás",
    contentTopic: "Growth Hacking, Indicação de Clientes, CAC, Viralização de Marca"
  },
  {
    id: "pub-8",
    title: "Sustentabilidade ESG como principal gatilho de compra para a Geração Z",
    category: "Comportamento de Consumo",
    views: 22100,
    comments: 310,
    likes: 1250,
    author: "Leticia Lima",
    date: "1 semana atrás",
    contentTopic: "Sustentabilidade, Geração Z, ESG, Gatilhos Emocionais"
  },
  {
    id: "pub-9",
    title: "O que o aumento da taxa de juros básica significa para as startups de tecnologia",
    category: "Macroeconomia",
    views: 19800,
    comments: 540,
    likes: 840,
    author: "Eduardo Prado",
    date: "1 semana atrás",
    contentTopic: "Taxa Selic, Startups Brasileiras, Venture Capital, Gestão Financeira"
  },
  {
    id: "pub-10",
    title: "Análise de Sentimento com I.A.: Como ouvir o cliente antes de lançar o novo produto",
    category: "I.A. & Analytics",
    views: 18500,
    comments: 720,
    likes: 1310,
    author: "Aline Albuquerque",
    date: "1 semana atrás",
    contentTopic: "Análise de Sentimentos, Feedback Loop, Inteligência de Mercado"
  },
  {
    id: "pub-11",
    title: "Guia definitivo para otimizar conversão (CRO) em páginas de checkout de alta fricção",
    category: "Conversão CRO",
    views: 16900,
    comments: 810,
    likes: 1100,
    author: "Lucas Silveira",
    date: "2 semanas atrás",
    contentTopic: "CRO, Páginas de Vendas, Redução de Fricção, Design Centrado no Usuário"
  },
  {
    id: "pub-12",
    title: "Neuromarketing aplicado à precificação de serviços por assinatura recorrente",
    category: "Neuromarketing",
    views: 15400,
    comments: 980,
    likes: 1620,
    author: "Bruna Vieira",
    date: "2 semanas atrás",
    contentTopic: "Neuromarketing, Recorrência, Ancoragem de Preço, Economia Comportamental"
  }
];

// Followers who commented expressing purchase or contact interest
export const INITIAL_LEADS: FollowerLead[] = [
  {
    id: "lead-1",
    name: "Carlos Eduardo",
    username: "@carlosedu_tech",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100",
    pubTitle: "O declínio dos cookies de terceiros: Como sua empresa deve se preparar para o apagão",
    commentText: "Quero saber mais sobre as ferramentas sugeridas para gerenciar leads se houver mudanças nos cookies! Me envie no privado por favor.",
    timestamp: "Hoje, 10:24",
    status: "novo",
    email: "carlos.eduardo@outlook.com",
    phone: "(11) 98844-3211"
  },
  {
    id: "lead-2",
    name: "Vanessa Martins",
    username: "@vanessam_mkt",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100",
    pubTitle: "10 ferramentas gratuitas de Inteligência Artificial para aumentar vendas",
    commentText: "Tenho muito interesse nessa planilha de automação! Vocês vendem a consultoria de implementação? Como entro em contato?",
    timestamp: "Hoje, 09:12",
    status: "novo",
    email: "vanessa.marketing@gmail.com",
    phone: "(21) 97722-4411"
  },
  {
    id: "lead-3",
    name: "Mariana Souza",
    username: "@mari_digitalgrow",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100",
    pubTitle: "Estratégia de Conteúdo Omnichannel: Conectando redes e ponto de venda físico",
    commentText: "Meu deus, esse assunto resolve exatamente o gargalo da minha marca. Tenho total interesse no produto que vocês usaram de exemplo!",
    timestamp: "Ontem, 16:45",
    status: "contatado",
    email: "mariasouza@growthdigital.com.br",
    phone: "(19) 99122-8877"
  },
  {
    id: "lead-4",
    name: "Tiago Nogueira",
    username: "@tiago.nog.ceo",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100",
    pubTitle: "O futuro do comércio conversacional: Clientes preferem finalizar compras no WhatsApp",
    commentText: "Preciso disso urgente para a minha franquia! Tem alguma demonstração comercial disponível essa semana?",
    timestamp: "Ontem, 14:30",
    status: "novo",
    email: "tiago@nogueraconsulting.com",
    phone: "(11) 97001-4433"
  },
  {
    id: "lead-5",
    name: "Gabriela Faria",
    username: "@gabi_faria_adm",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100",
    pubTitle: "Como a automação residencial vai revolucionar o varejo até o próximo semestre",
    commentText: "Tenho interesse no sistema! Podem me mandar mensagem privada para fecharmos um orçamento?",
    timestamp: "2 dias atrás",
    status: "interessado",
    email: "gabriela@fariaempreendimentos.com",
    phone: "(31) 98111-2299"
  },
  {
    id: "lead-6",
    name: "Arthur Penna",
    username: "@arthur_p_santos",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100",
    pubTitle: "10 ferramentas gratuitas de Inteligência Artificial para aumentar vendas",
    commentText: "Quero agendar uma apresentação. O tema de inteligência de vendas é crucial para nosso planejamento.",
    timestamp: "3 dias atrás",
    status: "contatado",
    email: "arthur.penna@softgroup.com",
    phone: "(41) 99933-2288"
  },
  {
    id: "lead-7",
    name: "Juliana Rocha",
    username: "@jurocha_b2b",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100",
    pubTitle: "Como estruturar um programa de indicação (Referral) que cresce sozinho",
    commentText: "Estou super interessada na mentoria sobre estratégias de indicação. Minha empresa tem interesse imediato.",
    timestamp: "4 dias atrás",
    status: "interessado",
    email: "juliana@b2bconnection.com",
    phone: "(11) 98222-1133"
  }
];

// Live Market updates Feed
export const INITIAL_NEWS: MarketNews[] = [
  {
    id: "news-1",
    title: "Meta anuncia integração nativa de novos agentes de I.A. no WhatsApp Business",
    source: "TechPulse",
    sentiment: "positivo",
    impact: "alto",
    time: "Há 10 minutos",
    summary: "A nova API facilitará transações inteiras diretamente na conversa, otimizando o funil de vendas conversacionais de marcas varejistas."
  },
  {
    id: "news-2",
    title: "Bloqueio de cookies de terceiros é adiado novamente mas marcas sérias mantêm migração para dados próprios (1st-party)",
    source: "AdMarketing Latam",
    sentiment: "neutro",
    impact: "medio",
    time: "Há 1 hora",
    summary: "Especialistas advertem que a postergação é apenas artificial e empresas que atrasarem suas integrações de CRM perderão competitividade no segundo semestre."
  },
  {
    id: "news-3",
    title: "Novas regulamentações europeias de Inteligência Artificial impõem auditoria estrita em modelos de recomendação no varejo",
    source: "Finanças Mundiais",
    sentiment: "negativo",
    impact: "medio",
    time: "Há 3 horas",
    summary: "As auditorias podem desacelerar a implementação de algoritmos de personalização de preços em multinacionais que atuam na América Latina."
  },
  {
    id: "news-4",
    title: "Alta das taxas básicas de juros restringe financiamentos de Venture Capital no polo brasileiro",
    source: "EcoNegócios",
    sentiment: "negativo",
    impact: "alto",
    time: "Ontem",
    summary: "Startups de tecnologia terão que priorizar geração real de caixa instantâneo (bootstrapping) em vez de captação de investimento por valuation inflado."
  },
  {
    id: "news-5",
    title: "Estudo aponta que 84% de consumidores da Geração Z preferem marcas transparentes em emissões de Carbono Zero",
    source: "Consumidor Moderno",
    sentiment: "positivo",
    impact: "medio",
    time: "Ontem",
    summary: "Campanhas ecológicas pragmáticas e verificáveis superaram campanhas tradicionais de preço baixo em fidelização de novos clientes ativos."
  }
];
