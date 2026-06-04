import React, { useState } from "react";
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Zap, 
  MessageCircle, 
  Eye, 
  Download, 
  Lightbulb, 
  Send,
  UserCheck,
  ChevronRight,
  ClipboardCheck,
  Check,
  HelpCircle,
  Clock,
  Sparkles,
  Search,
  CheckCircle,
  SlidersHorizontal,
  LogOut,
  Settings,
  Target,
  Trash2,
  Plus,
  Globe,
  Radio
} from "lucide-react";
import { MarketPublication, FollowerLead, MarketNews, User } from "../types";

export interface Competitor {
  id: string;
  name: string;
  handle: string;
  platform: string;
  category: string;
  lastTopic: string;
  engagement: string;
}

interface WorkspaceProps {
  currentUser: User;
  publications: MarketPublication[];
  leads: FollowerLead[];
  onLeadsChange: (leads: FollowerLead[]) => void;
  news: MarketNews[];
  onLogout: () => void;
  onGoToAdmin: () => void;
}

export default function Workspace({
  currentUser,
  publications,
  leads,
  onLeadsChange,
  news,
  onLogout,
  onGoToAdmin
}: WorkspaceProps) {
  
  // Selected tab state with targets included
  const [activeTab, setActiveTab] = useState<"news" | "rankings" | "leads" | "ai-scripts" | "targets">("news");

  // Sorting Rankings sub-state ("views" or "comments")
  const [rankingType, setRankingType] = useState<"views" | "comments">("views");

  // Leads filters state
  const [leadStatusFilter, setLeadStatusFilter] = useState<string>("all");
  const [leadSearchText, setLeadSearchText] = useState("");

  // AI Script Generation States (Persisted in localStorage in sync with targets tab)
  const [companyName, setCompanyName] = useState(() => {
    return localStorage.getItem("market_analist_company_name") || "";
  });
  const [companyArea, setCompanyArea] = useState(() => {
    return localStorage.getItem("market_analist_company_area") || "";
  });
  const [customInstructions, setCustomInstructions] = useState("");
  const [selectedPubIds, setSelectedPubIds] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [generationResult, setGenerationResult] = useState<string | null>(null);
  const [copiedResult, setCopiedResult] = useState(false);
  const [copiedLeadId, setCopiedLeadId] = useState<string | null>(null);

  // Competitors list state
  const [competitors, setCompetitors] = useState<Competitor[]>(() => {
    const saved = localStorage.getItem("market_analist_competitors");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      } catch (e) {}
    }
    return [
      {
        id: "comp-1",
        name: "Lojas Renner Oficial",
        handle: "@renner",
        platform: "Instagram",
        category: "Varejo de Moda",
        lastTopic: "Campanha Estações com cupom interativo de reels",
        engagement: "Alto (3.2%)"
      },
      {
        id: "comp-2",
        name: "C&A Brasil",
        handle: "@cea_brasil",
        platform: "TikTok",
        category: "Varejo de Vestuário",
        lastTopic: "Provador da semana e collabs com influencers",
        engagement: "Altíssimo (4.8%)"
      },
      {
        id: "comp-3",
        name: "Mercado Livre",
        handle: "@mercadolivre",
        platform: "LinkedIn",
        category: "E-Commerce",
        lastTopic: "Foco total na entrega expressa de 2 horas",
        engagement: "Médio (1.9%)"
      }
    ];
  });

  // Inputs for adding new competitor
  const [newCompName, setNewCompName] = useState("");
  const [newCompHandle, setNewCompHandle] = useState("");
  const [newCompPlatform, setNewCompPlatform] = useState("Instagram");
  const [newCompCategory, setNewCompCategory] = useState("");

  // Market strategic suggestions state
  const [marketInsights, setMarketInsights] = useState<string | null>(() => {
    return localStorage.getItem("market_analist_market_insights") || null;
  });
  const [isGeneratingInsights, setIsGeneratingInsights] = useState(false);
  const [copiedInsights, setCopiedInsights] = useState(false);

  // Sync to local storage
  React.useEffect(() => {
    localStorage.setItem("market_analist_company_name", companyName);
  }, [companyName]);

  React.useEffect(() => {
    localStorage.setItem("market_analist_company_area", companyArea);
  }, [companyArea]);

  React.useEffect(() => {
    localStorage.setItem("market_analist_competitors", JSON.stringify(competitors));
  }, [competitors]);

  React.useEffect(() => {
    if (marketInsights) {
      localStorage.setItem("market_analist_market_insights", marketInsights);
    } else {
      localStorage.removeItem("market_analist_market_insights");
    }
  }, [marketInsights]);

  // Handle adding competitor to list
  const handleAddCompetitor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCompName.trim() || !newCompHandle.trim()) {
      alert("Por favor, informe o Nome do Concorrente e o Perfil (@user).");
      return;
    }

    const newComp: Competitor = {
      id: `comp-${Date.now()}`,
      name: newCompName.trim(),
      handle: newCompHandle.trim().startsWith("@") ? newCompHandle.trim() : `@${newCompHandle.trim()}`,
      platform: newCompPlatform,
      category: newCompCategory.trim() || "Geral",
      lastTopic: "Monitoramento agendado (Análise de canais ativa)",
      engagement: `${(Math.random() * 3 + 1.5).toFixed(1)}%`
    };

    setCompetitors([...competitors, newComp]);
    setNewCompName("");
    setNewCompHandle("");
    setNewCompCategory("");
  };

  // Handle removing competitor
  const handleDeleteCompetitor = (id: string) => {
    setCompetitors(competitors.filter(c => c.id !== id));
  };

  // Handle generating strategic sector insights using Gemini
  const handleGenerateMarketInsights = async () => {
    if (!companyArea.trim()) {
      alert("Destaque o seu mercado de atuação no campo correspondente para podermos analisar!");
      return;
    }

    setIsGeneratingInsights(true);
    setMarketInsights(null);

    try {
      const response = await fetch("/api/generate-market-insights", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          marketSegment: companyArea,
          companyName: companyName,
          competitors: competitors,
        }),
      });

      if (!response.ok) {
        throw new Error("Erro na comunicação com o servidor.");
      }

      const data = await response.json();
      setMarketInsights(data.insights || data.script);
    } catch (err: any) {
      console.error(err);
      alert("Houve um problema ao conectar com o serviço de insights estratégicos Gemini.");
    } finally {
      setIsGeneratingInsights(false);
    }
  };

  const handleCopyInsights = () => {
    if (marketInsights) {
      navigator.clipboard.writeText(marketInsights);
      setCopiedInsights(true);
      setTimeout(() => setCopiedInsights(false), 2000);
    }
  };

  // Derive Rankings
  // Top 10 Viewed
  const top10Viewed = [...publications]
    .sort((a, b) => b.views - a.views)
    .slice(0, 10);

  // Top 10 Commented
  const top10Commented = [...publications]
    .sort((a, b) => b.comments - a.comments)
    .slice(0, 10);

  // Filters leads
  const filteredLeads = leads.filter((lead) => {
    // Status filter
    if (leadStatusFilter !== "all" && lead.status !== leadStatusFilter) return false;
    // Search filter
    if (leadSearchText.trim() !== "") {
      const q = leadSearchText.toLowerCase();
      return (
        lead.name.toLowerCase().includes(q) ||
        lead.username.toLowerCase().includes(q) ||
        lead.commentText.toLowerCase().includes(q) ||
        lead.pubTitle.toLowerCase().includes(q)
      );
    }
    return true;
  });

  // Calculate some analytics summaries for Workspace Dashboard
  const highestViewsCount = publications.length > 0 ? Math.max(...publications.map(p => p.views)) : 0;
  const totalCommentsCaptured = leads.length;

  // Toggle checklist selection for publications in AI Script generator
  const handleTogglePubSelection = (id: string) => {
    if (selectedPubIds.includes(id)) {
      setSelectedPubIds(selectedPubIds.filter((pId) => pId !== id));
    } else {
      setSelectedPubIds([...selectedPubIds, id]);
    }
  };

  // Call backend proxy API for AI Generation
  const handleGenerateAIScripts = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName || !companyArea) {
      alert("Por favor, preencha o Nome da sua Empresa e a Área de Atuação.");
      return;
    }

    if (selectedPubIds.length === 0) {
      alert("Selecione ao menos 1 publicação entre as mais visualizadas para instruir a I.A.");
      return;
    }

    setIsLoading(true);
    setGenerationResult(null);

    // Prepare publications data
    const selectedPublications = publications.filter((p) => selectedPubIds.includes(p.id));

    try {
      const response = await fetch("/api/generate-scripts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          companyName,
          companyArea,
          selectedPublications,
          customInstructions,
        }),
      });

      if (!response.ok) {
        throw new Error("Falha ao comunicar com o servidor.");
      }

      const data = await response.json();
      setGenerationResult(data.script);
    } catch (err: any) {
      console.error(err);
      alert("Houve um problema de conexão com a Inteligência Artificial. Contate o administrador.");
    } finally {
      setIsLoading(false);
    }
  };

  // Copy AI script to clipboard
  const handleCopyScript = () => {
    if (generationResult) {
      navigator.clipboard.writeText(generationResult);
      setCopiedResult(true);
      setTimeout(() => setCopiedResult(false), 2000);
    }
  };

  // Export Leads to CSV
  const handleExportCSV = () => {
    if (filteredLeads.length === 0) {
      alert("Nenhum lead disponível para exportação com os filtros atuais.");
      return;
    }

    const headers = ["ID", "Nome", "Username", "Email", "Telefone", "Publicacao_Afiliada", "Comentario", "Status", "Data"];
    const rows = filteredLeads.map((lead) => [
      lead.id,
      `"${lead.name.replace(/"/g, '""')}"`,
      `"${lead.username.replace(/"/g, '""')}"`,
      lead.email,
      lead.phone || "Não informado",
      `"${lead.pubTitle.replace(/"/g, '""')}"`,
      `"${lead.commentText.replace(/"/g, '""')}"`,
      lead.status.toUpperCase(),
      `"${lead.timestamp}"`
    ]);

    const csvContent = "data:text/csv;charset=utf-8,\uFEFF" 
      + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `market-analist-leads-${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Change contact status
  const handleContactLead = (id: string) => {
    const updated = leads.map((l) => {
      if (l.id === id) {
        return { ...l, status: "contatado" as const };
      }
      return l;
    });
    onLeadsChange(updated);
    setCopiedLeadId(id);
    setTimeout(() => setCopiedLeadId(null), 2000);

    // Simulate opening an email / WhatsApp contact action
    const emailTo = leads.find((l) => l.id === id)?.email;
    if (emailTo) {
      window.open(`mailto:${emailTo}?subject=Contato Comercial - Analist&body=Olá! Vimos seu interesse na nossa publicação sobre as tendências do mercado...`, "_blank");
    }
  };

  // Render a simple styled custom Markdown viewer to avoid parsing bugs
  const renderMarkdown = (text: string) => {
    const lines = text.split("\n");
    return lines.map((line, index) => {
      // Headers ###
      if (line.startsWith("###")) {
        return (
          <h4 key={index} className="text-sm font-bold text-blue-400 mt-4 mb-2 first:mt-1 font-display">
            {line.replace("###", "").trim()}
          </h4>
        );
      }
      // Headers ##
      if (line.startsWith("##")) {
        return (
          <h3 key={index} className="text-base font-bold text-white border-b border-white/5 pb-1 mt-5 mb-2 font-display">
            {line.replace("##", "").trim()}
          </h3>
        );
      }
      // Blockquotes >
      if (line.startsWith(">")) {
        return (
          <blockquote key={index} className="border-l-4 border-blue-500 bg-blue-950/20 px-3 py-2 my-2 text-xs text-slate-300 italic rounded">
            {line.replace(">", "").trim()}
          </blockquote>
        );
      }
      // Bullets * or -
      if (line.startsWith("*") || line.startsWith("-")) {
        return (
          <li key={index} className="ml-4 list-disc text-xs text-slate-300 py-1">
            {line.substring(2).trim()}
          </li>
        );
      }
      // Empty lines
      if (!line.trim()) {
        return <div key={index} className="h-2"></div>;
      }
      // Normal Line
      return (
        <p key={index} className="text-xs text-slate-300 leading-relaxed my-1">
          {line}
        </p>
      );
    });
  };

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 flex flex-col font-sans" id="workspace-root-view">
      
      {/* Dynamic Background Mesh Grid */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-blue-900/5 rounded-full blur-[90px]"></div>
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-sky-950/5 rounded-full blur-[90px]"></div>
        <div 
          className="absolute inset-0 opacity-[0.02]" 
          style={{
            backgroundImage: "radial-gradient(ellipse at center, rgba(59, 130, 246, 0.1), transparent), url(\"data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h20v20H0V0zm20 20h20v20H20V20z' fill='rgba(255,255,255,0.02)'/%3E%3C/svg%3E\")"
          }}
        ></div>
      </div>

      {/* Main Workspace Navigation Header bar */}
      <header className="relative z-10 glass-panel border-b border-white/5 py-3 px-6 md:px-12 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center font-display font-black text-white text-lg">
            M
          </div>
          <div>
            <h1 className="font-display font-bold text-base leading-tight text-white flex items-center gap-2">
              Market Analist
              <span className="text-[10px] text-blue-400 bg-blue-950/65 px-2 py-0.5 rounded-full border border-blue-500/25 font-semibold">
                Workspace
              </span>
            </h1>
            <p className="text-[10px] text-slate-400">Canal de Monitoramento e Criação Criativa</p>
          </div>
        </div>

        {/* User Status Profile actions & TOP RIGHT BUTTON FOR ADMIN PANEL ACCESS */}
        <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
          
          {/* User badge */}
          <div className="flex items-center gap-2.5 bg-slate-900/80 border border-white/5 p-1.5 pr-3 rounded-full text-left">
            <img 
              src={currentUser.avatar} 
              alt={currentUser.name} 
              className="w-7 h-7 rounded-full object-cover border border-blue-500/20" 
            />
            <div className="hidden md:block">
              <div className="text-[11px] font-bold text-white leading-tight">{currentUser.name}</div>
              <div className="text-[9px] text-slate-500 leading-none">
                {currentUser.role === "admin" ? "Administrador" : currentUser.department || "Analista"}
              </div>
            </div>
          </div>

          {/* ADMIN TOGGLE BUTTON IF USER HAS PRIVILEGES */}
          {currentUser.role === "admin" ? (
            <button
              id="header-admin-panel-btn"
              onClick={onGoToAdmin}
              className="py-1.5 px-3 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 border border-indigo-500/20 hover:border-indigo-500/40 text-white font-bold text-xs rounded-lg transition duration-200 cursor-pointer flex items-center gap-1.5 shadow-lg shadow-indigo-600/15"
              title="Acessar o Painel Administrativo"
            >
              <Settings className="w-3.5 h-3.5 animate-spin-hover" />
              Painel Admin ⚙️
            </button>
          ) : (
            /* Non-Admin indicator / mock switch to help testing */
            <button
              id="header-simulate-admin-btn"
              onClick={onGoToAdmin}
              className="py-1.5 px-3 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-white font-semibold text-[11px] rounded-lg transition duration-200 cursor-pointer"
              title="Visualizador administrativo para troca rápida"
            >
              Acesso Admin ⚙️
            </button>
          )}

          {/* Logout button */}
          <button
            id="workspace-logout-btn"
            onClick={onLogout}
            className="p-2 bg-slate-900/50 hover:bg-red-950/20 border border-slate-800 hover:border-red-500/20 text-slate-400 hover:text-red-400 rounded-lg transition shrink-0 cursor-pointer"
            title="Sair do Sistema"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Grid Section */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10">
        
        {/* Sidebar Nav menu (Tabs triggers) */}
        <div className="lg:col-span-3 flex flex-row lg:flex-col gap-1 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 font-display">
          
          <button
            id="tab-news-trigger"
            onClick={() => setActiveTab("news")}
            className={`flex items-center gap-2.5 py-3 px-4 rounded-xl text-xs font-semibold whitespace-nowrap transition cursor-pointer w-full text-left ${
              activeTab === "news" 
                ? "bg-blue-600 border border-blue-500/30 text-white shadow-lg shadow-blue-500/10" 
                : "bg-slate-950/40 hover:bg-slate-900 border border-white/5 text-slate-400 hover:text-slate-200"
            }`}
          >
            <TrendingUp className="w-4 h-4 shrink-0" />
            📰 Monitoramento de Novidades
          </button>

          <button
            id="tab-rankings-trigger"
            onClick={() => {
              setActiveTab("rankings");
              setRankingType("views");
            }}
            className={`flex items-center gap-2.5 py-3 px-4 rounded-xl text-xs font-semibold whitespace-nowrap transition cursor-pointer w-full text-left ${
              activeTab === "rankings" 
                ? "bg-blue-600 border border-blue-500/30 text-white shadow-lg shadow-blue-500/10" 
                : "bg-slate-950/40 hover:bg-slate-900 border border-white/5 text-slate-400 hover:text-slate-200"
            }`}
          >
            <BarChart3 className="w-4 h-4 shrink-0" />
            📊 Rankings de Engajamento
          </button>

          <button
            id="tab-leads-trigger"
            onClick={() => setActiveTab("leads")}
            className={`flex items-center gap-2.5 py-3 px-4 rounded-xl text-xs font-semibold whitespace-nowrap transition cursor-pointer w-full text-left ${
              activeTab === "leads" 
                ? "bg-blue-600 border border-blue-500/30 text-white shadow-lg shadow-blue-500/10" 
                : "bg-slate-950/40 hover:bg-slate-900 border border-white/5 text-slate-400 hover:text-slate-200"
            }`}
          >
            <Users className="w-4 h-4 shrink-0" />
            👥 Seguidores Interessados ({leads.length})
          </button>

          <button
            id="tab-ai-trigger"
            onClick={() => setActiveTab("ai-scripts")}
            className={`flex items-center gap-2.5 py-3 px-4 rounded-xl text-xs font-semibold whitespace-nowrap transition cursor-pointer w-full text-left ${
              activeTab === "ai-scripts" 
                ? "bg-gradient-to-r from-blue-700 to-indigo-700 border border-blue-500/30 text-white shadow-lg focus:ring-1 focus:ring-blue-400" 
                : "bg-slate-950/40 hover:bg-slate-900 border border-white/5 text-slate-400 hover:text-slate-200"
            }`}
          >
            <Zap className="w-4 h-4 shrink-0 text-cyan-400" />
            ⚡ Roteirizador I.A. Gemini
          </button>

          <button
            id="tab-targets-trigger"
            onClick={() => setActiveTab("targets")}
            className={`flex items-center gap-2.5 py-3 px-4 rounded-xl text-xs font-semibold whitespace-nowrap transition cursor-pointer w-full text-left ${
              activeTab === "targets" 
                ? "bg-blue-600 border border-blue-500/30 text-white shadow-lg shadow-blue-500/10" 
                : "bg-slate-950/40 hover:bg-slate-900 border border-white/5 text-slate-400 hover:text-slate-200"
            }`}
          >
            <Target className="w-4 h-4 shrink-0 text-amber-400" />
            🎯 Radar & Competidores
          </button>

          {/* Inline Summary Performance Mini Panel */}
          <div className="hidden lg:block mt-6 p-4 rounded-xl bg-slate-950/80 border border-white/5 relative overflow-hidden text-xs">
            <div className="absolute top-0 right-0 w-20 h-20 bg-blue-500/5 rounded-full blur-xl pointer-events-none"></div>
            <h4 className="font-bold text-slate-200 mb-2 uppercase text-[10px] tracking-wider flex items-center gap-1">
              <Lightbulb className="w-3.5 h-3.5 text-blue-400" />
              Insights Rápidos
            </h4>
            <div className="space-y-2 text-slate-400 text-[11px]">
              <div>
                Maior Audiência Local:
                <strong className="text-white block">{(highestViewsCount/1000).toFixed(1)}k de leituras</strong>
              </div>
              <div>
                Leads com Alta Intenção:
                <strong className="text-emerald-400 block">{totalCommentsCaptured} comentários achados</strong>
              </div>
            </div>
          </div>
        </div>

        {/* Content Box panel */}
        <div className="lg:col-span-9 glass-panel rounded-2xl border border-white/10 p-5 md:p-6 shadow-xl relative overflow-hidden min-h-[500px]">
          
          {/* TAB 1: NEWS FEED MONITORING */}
          {activeTab === "news" && (
            <div id="tab-content-news" className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div>
                  <h3 className="font-display font-bold text-lg text-white">Monitoramento de Notícias de Varejo</h3>
                  <p className="text-xs text-slate-400">Tendências em tempo real e flutuações estratégicas do mercado.</p>
                </div>
                <div className="text-[10px] font-mono uppercase bg-blue-950/40 border border-blue-500/20 text-blue-400 py-1 px-2.5 rounded-md flex items-center gap-1.5 animate-pulse">
                  <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                  Monitorando Ativo
                </div>
              </div>

              {/* Feed container */}
              <div className="space-y-3.5 max-h-[480px] overflow-y-auto pr-1">
                {news.map((item) => (
                  <div 
                    key={item.id} 
                    className="p-4 rounded-xl bg-slate-900/45 hover:bg-slate-900/65 border border-white/5 hover:border-slate-800 transition duration-200 relative overflow-hidden group"
                  >
                    {/* Visual bar according to sentiment */}
                    <div className={`absolute left-0 inset-y-0 w-[4px] ${
                      item.sentiment === "positivo" 
                        ? "bg-emerald-500" 
                        : item.sentiment === "negativo" 
                        ? "bg-red-500" 
                        : "bg-slate-500"
                    }`}></div>

                    <div className="flex flex-wrap items-center justify-between gap-2.5 mb-1.5">
                      <div className="flex items-center gap-2">
                        <span className="text-slate-500 text-[10px] font-semibold">{item.source}</span>
                        <span className="text-slate-600 text-[10px]">•</span>
                        <span className="text-slate-500 text-[10px] flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {item.time}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        {/* Sentiment badge */}
                        <span className={`px-2 py-0.5 rounded text-[9px] uppercase font-bold ${
                          item.sentiment === "positivo"
                            ? "bg-emerald-950/50 border border-emerald-500/25 text-emerald-400"
                            : item.sentiment === "negativo"
                            ? "bg-red-950/50 border border-red-500/25 text-red-400"
                            : "bg-slate-950/50 border border-slate-500/25 text-slate-400"
                        }`}>
                          {item.sentiment}
                        </span>

                        {/* Impact badge */}
                        <span className={`px-2 py-0.5 rounded text-[9px] uppercase font-bold ${
                          item.impact === "alto"
                            ? "bg-indigo-950/50 border border-indigo-500/30 text-indigo-300"
                            : item.impact === "medio"
                            ? "bg-blue-950/50 border border-blue-500/15 text-blue-400"
                            : "bg-slate-950/50 border border-slate-800 text-slate-500"
                        }`}>
                          Impacto {item.impact}
                        </span>
                      </div>
                    </div>

                    <h4 className="text-white text-sm font-semibold mb-1 group-hover:text-blue-400 transition-colors">
                      {item.title}
                    </h4>
                    
                    <p className="text-slate-400 text-xs font-sans leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: ENGAGEMENT RANKINGS */}
          {activeTab === "rankings" && (
            <div id="tab-content-rankings" className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
                <div>
                  <h3 className="font-display font-bold text-lg text-white">Ranking das Publicações Mais Relevantes</h3>
                  <p className="text-xs text-slate-400">Classificação das 10 principais publicações identificadas no varejo.</p>
                </div>

                {/* Switch Sub-tabs */}
                <div className="flex bg-slate-900/90 border border-slate-800 rounded-lg p-0.5 max-w-xs cursor-pointer">
                  <button
                    id="ranking-views-btn"
                    onClick={() => setRankingType("views")}
                    className={`py-1 px-3 text-xs font-medium rounded-md transition ${
                      rankingType === "views"
                        ? "bg-blue-600 text-white"
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    Mais Lidas (Views)
                  </button>
                  <button
                    id="ranking-comments-btn"
                    onClick={() => setRankingType("comments")}
                    className={`py-1 px-3 text-xs font-medium rounded-md transition ${
                      rankingType === "comments"
                        ? "bg-blue-600 text-white"
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    Mais Comentadas
                  </button>
                </div>
              </div>

              {/* Render Selected Rank List */}
              <div className="space-y-2.5 max-h-[460px] overflow-y-auto pr-1">
                {/* Loop 1-10 through filtered items */}
                {(rankingType === "views" ? top10Viewed : top10Commented).map((pub, idx) => (
                  <div 
                    key={pub.id} 
                    className="p-3.5 rounded-xl bg-slate-900/30 hover:bg-slate-900/60 border border-white/5 flex items-center justify-between gap-3 transition"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      {/* Rank Position Identifier */}
                      <span className={`w-8 h-8 rounded-full flex items-center justify-center font-display font-black text-xs border ${
                        idx === 0 
                          ? "bg-amber-500/10 border-amber-500 text-amber-500 shadow-md shadow-amber-500/5 animate-pulse" 
                          : idx === 1 
                          ? "bg-slate-300/10 border-slate-300 text-slate-300"
                          : idx === 2 
                          ? "bg-amber-700/15 border-amber-800 text-amber-700"
                          : "bg-slate-950/90 border-slate-800 text-slate-400"
                      }`}>
                        {idx + 1}
                      </span>

                      <div className="min-w-0">
                        <span className="text-[9px] uppercase font-mono font-bold tracking-wider text-blue-400 bg-blue-950/40 border border-blue-500/10 py-0.5 px-2 rounded-md">
                          {pub.category}
                        </span>
                        <h4 className="text-slate-200 text-xs font-bold leading-snug mt-1 truncate max-w-md sm:max-w-xl md:max-w-2xl" title={pub.title}>
                          {pub.title}
                        </h4>
                        <div className="text-[10px] text-slate-500 mt-0.5">
                          Por: <strong className="text-slate-400">{pub.author}</strong> • {pub.date}
                        </div>
                      </div>
                    </div>

                    {/* Numeric stats block */}
                    <div className="flex items-center gap-4 shrink-0 text-right">
                      {rankingType === "views" ? (
                        <div className="text-xs">
                          <div className="font-bold font-mono text-white flex items-center gap-1 justify-end">
                            <Eye className="w-3.5 h-3.5 text-blue-400" />
                            {pub.views.toLocaleString()}
                          </div>
                          <span className="text-[9px] text-slate-500 block uppercase font-bold tracking-wider">Leituras</span>
                        </div>
                      ) : (
                        <div className="text-xs">
                          <div className="font-bold font-mono text-cyan-400 flex items-center gap-1 justify-end">
                            <MessageCircle className="w-3.5 h-3.5 text-cyan-400 animate-bounce" />
                            {pub.comments.toLocaleString()}
                          </div>
                          <span className="text-[9px] text-slate-500 block uppercase font-bold tracking-wider">Comments</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: POPULATE LEADS FOR SALES AND DOWNLOAD */}
          {activeTab === "leads" && (
            <div id="tab-content-leads" className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
                <div>
                  <h3 className="font-display font-bold text-lg text-white">Seguidores com Intenção Comercial</h3>
                  <p className="text-xs text-slate-400">Capturados de comentários contendo gatilhos explícitos de compra.</p>
                </div>

                {/* CSV download Button */}
                <button
                  id="lead-export-csv-btn"
                  onClick={handleExportCSV}
                  className="py-1.5 px-3 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-lg transition duration-200 flex items-center gap-1.5 cursor-pointer self-end sm:self-auto shadow-md"
                >
                  <Download className="w-3.5 h-3.5" />
                  Exportar CSV
                </button>
              </div>

              {/* Filters panel inside leads */}
              <div className="p-3 bg-slate-900/30 border border-slate-850 rounded-xl flex flex-col md:flex-row items-center gap-3">
                
                {/* Search field */}
                <div className="relative w-full md:flex-1">
                  <span className="absolute inset-y-0 left-0 pl-2.5 flex items-center text-slate-500">
                    <Search className="w-3.5 h-3.5" />
                  </span>
                  <input
                    id="lead-search-input"
                    type="text"
                    placeholder="Pesquisar leads por nome, comentário, tema..."
                    className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg glass-input"
                    value={leadSearchText}
                    onChange={(e) => setLeadSearchText(e.target.value)}
                  />
                </div>

                {/* Dropdown status filters */}
                <div className="flex items-center gap-2 w-full md:w-auto shrink-0 justify-end">
                  <span className="text-slate-400 text-xs font-semibold whitespace-nowrap">Status:</span>
                  <select
                    id="lead-filter-select"
                    className="p-1 px-3 text-xs rounded bg-slate-950 border border-slate-800 text-slate-300 font-medium cursor-pointer"
                    value={leadStatusFilter}
                    onChange={(e) => setLeadStatusFilter(e.target.value)}
                  >
                    <option value="all">Ver Todos</option>
                    <option value="novo">Novo</option>
                    <option value="contatado">Contatado</option>
                    <option value="interessado">Interessado</option>
                  </select>
                </div>
              </div>

              {/* Leads items */}
              <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
                {filteredLeads.length === 0 ? (
                  <div className="p-8 text-center bg-slate-900/10 border border-slate-800/40 rounded-xl text-slate-500 text-xs">
                    Nenhum seguidor com estes critérios de busca ou status de funil comercial.
                  </div>
                ) : (
                  filteredLeads.map((lead) => (
                    <div 
                      key={lead.id} 
                      className="p-4 rounded-xl bg-slate-900/40 border border-white/5 space-y-3 transition duration-200"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-800/80 pb-2">
                        <div className="flex items-center gap-2.5">
                          <img src={lead.avatar} alt={lead.name} className="w-7 h-7 rounded-full object-cover border border-blue-500/20" />
                          <div>
                            <span className="font-bold text-white text-xs block leading-tight">{lead.name}</span>
                            <span className="text-[10px] text-slate-500 leading-none">{lead.username} • {lead.timestamp}</span>
                          </div>
                        </div>

                        {/* Status Label badge */}
                        <span className={`px-2 py-0.5 rounded text-[9px] uppercase font-bold tracking-wider ${
                          lead.status === "novo"
                            ? "bg-blue-950/70 border border-blue-500/30 text-blue-400"
                            : lead.status === "contatado"
                            ? "bg-yellow-950/70 border border-yellow-500/30 text-yellow-300"
                            : "bg-emerald-950/70 border border-emerald-500/30 text-emerald-400"
                        }`}>
                          {lead.status}
                        </span>
                      </div>

                      <div className="p-2.5 bg-slate-950/50 rounded-lg border border-slate-850 text-slate-300 italic text-xs leading-relaxed">
                        "{lead.commentText}"
                      </div>

                      <div className="flex flex-col sm:flex-row items-center sm:justify-between gap-3 text-xs pt-1">
                        <div className="space-y-0.5 text-slate-400 self-start sm:self-auto text-[11px]">
                          <div>E-mail: <strong className="text-white font-mono">{lead.email}</strong></div>
                          {lead.phone && <div>Tel: <strong className="text-white font-mono">{lead.phone}</strong></div>}
                          <div className="text-[10px] text-slate-500 text-ellipsis truncate max-w-sm">
                            Publicação relacionada: <span className="text-blue-400 font-medium font-sans">"{lead.pubTitle}"</span>
                          </div>
                        </div>

                        {/* Actions contact button */}
                        <button
                          id={`btn-contact-lead-${lead.id}`}
                          onClick={() => handleContactLead(lead.id)}
                          className="w-full sm:w-auto py-1.5 px-3.5 bg-slate-900 border border-slate-700 hover:border-blue-500/30 text-slate-300 hover:text-white rounded-lg transition duration-200 cursor-pointer flex items-center justify-center gap-1.5 shrink-0 text-xs"
                        >
                          {copiedLeadId === lead.id ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-400" />
                              Contatando...
                            </>
                          ) : (
                            <>
                              <Send className="w-3 h-3 text-blue-400 animate-pulse" />
                              Falar no Privado
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* TAB 4: AI RE-CREATIVE SCRIPTS WRITING WITH GEMINI */}
          {activeTab === "ai-scripts" && (
            <div id="tab-content-ai" className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div>
                  <h3 className="font-display font-bold text-lg text-white flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-indigo-400 shrink-0" />
                    Gerador de Roteiros Inteligentes (Gemini AI)
                  </h3>
                  <p className="text-xs text-slate-400">Gere ideias publicitárias adaptadas de forma perspicaz baseadas no sucesso do Top 10 lidos.</p>
                </div>
              </div>

              {/* Selection splits layouts */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                
                {/* Inputs area */}
                <form onSubmit={handleGenerateAIScripts} className="space-y-3.5 bg-slate-900/10 p-4 border border-white/5 rounded-2xl">
                  
                  <div className="flex items-center gap-1.5 mb-1.5 text-blue-400 shrink-0 font-display uppercase text-[10px] font-bold tracking-wider">
                    <SlidersHorizontal className="w-3.5 h-3.5 text-cyan-400" />
                    Parâmetros da sua Empresa
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-slate-300 text-xs font-semibold mb-1">Nome da Empresa</label>
                      <input
                        id="ai-company-name-input"
                        type="text"
                        required
                        placeholder="Ex: MyHome Soluções"
                        className="w-full p-2 text-xs rounded-lg glass-input"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block text-slate-300 text-xs font-semibold mb-1">Área / Produto</label>
                      <input
                        id="ai-company-area-input"
                        type="text"
                        required
                        placeholder="Ex: Automação Inteligente"
                        className="w-full p-2 text-xs rounded-lg glass-input"
                        value={companyArea}
                        onChange={(e) => setCompanyArea(e.target.value)}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-300 text-xs font-semibold mb-1 flex items-center gap-1.5">
                      Instruções personalizadas opcionais
                    </label>
                    <textarea
                      id="ai-company-guidelines"
                      rows={2}
                      placeholder="Ex: Focar o tom de escrita no Instagram, usar emojis elegantes, destacar benefícios ecológicos."
                      className="w-full p-2 text-xs rounded-lg glass-input animate-fade-in"
                      value={customInstructions}
                      onChange={(e) => setCustomInstructions(e.target.value)}
                    />
                  </div>

                  {/* Publications checkboxes list */}
                  <div>
                    <label className="block text-slate-300 text-xs font-bold mb-1.5 uppercase tracking-wider text-[10px] text-indigo-400">
                      Selecione Referências do Top 10 mais Lidas (Marque as caixas)
                    </label>
                    
                    <div className="max-h-[160px] overflow-y-auto space-y-2 border border-slate-800 bg-slate-950/70 p-2.5 rounded-xl">
                      {top10Viewed.map((pub, idx) => (
                        <label 
                          key={pub.id} 
                          className="flex items-start gap-2 p-1.5 rounded bg-slate-900/40 hover:bg-slate-900/90 border border-slate-800 text-[11px] text-slate-300 cursor-pointer transition select-none"
                        >
                          <input
                            id={`ai-checklist-pub-${pub.id}`}
                            type="checkbox"
                            className="mt-0.5 rounded text-blue-600 focus:ring-opacity-0 focus:ring-0 select-none cursor-pointer"
                            checked={selectedPubIds.includes(pub.id)}
                            onChange={() => handleTogglePubSelection(pub.id)}
                          />
                          <div className="leading-snug min-w-0">
                            <strong>#{idx + 1}</strong> {pub.title.slice(0, 70)}...
                            <span className="text-[10px] font-mono text-slate-500 block">Setor: {pub.category} | {pub.views.toLocaleString()} views</span>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Submit execute btn */}
                  <button
                    id="ai-generate-submit-btn"
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs rounded-xl shadow-lg transition duration-200 flex items-center justify-center gap-1.5 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                    {isLoading ? "Processando Roteiro I.A..." : "Gerar Roteiros com Gemini ⚡"}
                  </button>
                </form>

                {/* Results block right screen portion */}
                <div className="glass-panel p-4 rounded-2xl border border-white/5 min-h-[380px] flex flex-col justify-between" id="ai-results-block">
                  
                  {/* Default State */}
                  {!isLoading && !generationResult && (
                    <div className="flex flex-col items-center justify-center text-center p-8 flex-1 text-slate-500 space-y-3">
                      <div className="p-4 bg-slate-900 border border-indigo-500/20 text-indigo-400 rounded-full">
                        <Lightbulb className="w-8 h-8 shrink-0" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-white text-xs">Instrua o Roteirizador I.A</h4>
                        <p className="text-[11px] mt-1 max-w-xs leading-relaxed">
                          Selecione os artigos mais lidos ao lado que cobrem assuntos quentes do mercado, especifique sua proposta comercial e gere roteiros sob demanda!
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Loading State with inspirational rotation messages */}
                  {isLoading && (
                    <div className="flex flex-col items-center justify-center text-center p-8 flex-1 text-slate-400 space-y-4 animate-pulse">
                      <div className="w-12 h-12 rounded-full border-4 border-blue-500 border-t-transparent animate-spin"></div>
                      <div className="space-y-1">
                        <h4 className="text-white font-bold text-xs">Consultando a Inteligência de Mercado Gemini...</h4>
                        <p className="text-[11px] text-slate-500 italic max-w-xs leading-snug">
                          "Combinando os gatilhos das publicações virais selecionadas aos diferenciais de sua marca..."
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Solid markdown rendered response with Actions */}
                  {!isLoading && generationResult && (
                    <div className="flex-1 flex flex-col justify-between space-y-4">
                      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                        <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest bg-cyan-950/40 p-1 px-2.5 rounded border border-cyan-500/25">
                          Roteiro Sênior Redigido
                        </span>
                        
                        <button
                          id="btn-copy-ai-result"
                          onClick={handleCopyScript}
                          className="py-1 px-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-slate-600 rounded text-[10px] text-slate-300 hover:text-white transition flex items-center gap-1 cursor-pointer"
                        >
                          {copiedResult ? (
                            <>
                              <CheckCircle className="w-3 h-3 text-emerald-400" />
                              Copiado!
                            </>
                          ) : (
                            <>
                              <ClipboardCheck className="w-3 h-3 text-blue-400" />
                              Copiar Roteiro
                            </>
                          )}
                        </button>
                      </div>

                      {/* Display Markdown parsed items */}
                      <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-850 max-h-[340px] overflow-y-auto text-left space-y-1.5 pr-2 select-text selection:bg-blue-500/30">
                        {renderMarkdown(generationResult)}
                      </div>
                    </div>
                  )}

                  <div className="pt-2 text-[9px] text-slate-500 text-center border-t border-slate-900">
                    Processado exclusivamente com base no modelo <strong>gemini-3.5-flash</strong>.
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: RADAR CORE & COMPETITOR PROFILES CONFIGURATION */}
          {activeTab === "targets" && (
            <div id="tab-content-targets" className="space-y-6 animate-fade-in">
              <div className="flex border-b border-slate-800 pb-3 items-center justify-between">
                <div>
                  <h3 className="font-display font-bold text-lg text-white flex items-center gap-2">
                    <Target className="w-5 h-5 text-amber-500 shrink-0" />
                    Radar de Competidores e Configuração de Mercado
                  </h3>
                  <p className="text-xs text-slate-400 font-sans">
                    Defina o segmento de atuação da sua marca e crie uma lista inteligente de concorrentes para orientar os algoritmos de I.A.
                  </p>
                </div>
              </div>

              {/* Two columns layout */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
                
                {/* Column 1: Market segment options */}
                <div className="bg-slate-900/30 border border-white/5 rounded-2xl p-4 md:p-5 space-y-4">
                  <div className="flex items-center gap-2 text-blue-400 font-display text-xs font-bold uppercase tracking-wider">
                    <Globe className="w-4 h-4 text-cyan-400 shrink-0" />
                    1. Mercado de Atuação & Marca
                  </div>

                  <div className="space-y-3 font-sans">
                    <div>
                      <label className="block text-slate-300 text-xs font-semibold mb-1">
                        Nome da sua Marca / Empresa
                      </label>
                      <input
                        id="target-company-name-input"
                        type="text"
                        placeholder="Ex: Minha Loja Fantástica"
                        className="w-full p-2 text-xs rounded-lg glass-input"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                      />
                      <p className="text-[10px] text-slate-500 mt-1">Como o sistema se referirá à sua marca nos roteiros.</p>
                    </div>

                    <div>
                      <label className="block text-slate-300 text-xs font-semibold mb-1">
                        Mercado de Atuação / Segmento Core
                      </label>
                      <input
                        id="target-company-area-input"
                        type="text"
                        placeholder="Ex: Farmácia de Bairro, Vestuário Feminino, Automação"
                        className="w-full p-2 text-xs rounded-lg glass-input"
                        value={companyArea}
                        onChange={(e) => setCompanyArea(e.target.value)}
                      />
                      <p className="text-[10px] text-slate-500 mt-1">
                        Usado para calibrar ideias de vendas e buscar tendências exclusivas.
                      </p>
                    </div>

                    {/* Predefined segment chips */}
                    <div className="space-y-1.5">
                      <span className="block text-slate-400 text-[11px] font-medium">Categorias Populares (Toque para preencher):</span>
                      <div className="flex flex-wrap gap-1.5">
                        {[
                          "Varejo de Moda & Calçados",
                          "Supermercados & Empórios",
                          "E-commerce de Eletrônicos",
                          "Farmácia & Cosméticos",
                          "Tecnologia e Software B2B",
                          "Restaurantes & Cafeteria"
                        ].map((chip) => (
                          <button
                            key={chip}
                            type="button"
                            onClick={() => setCompanyArea(chip)}
                            className={`p-1 px-2.5 text-[10px] rounded-full transition cursor-pointer font-medium ${
                              companyArea === chip
                                ? "bg-amber-500/20 border border-amber-500/50 text-amber-300"
                                : "bg-slate-950/70 hover:bg-slate-900 border border-white/5 text-slate-400 hover:text-slate-200"
                            }`}
                          >
                            {chip}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="p-3 bg-blue-950/20 border border-blue-900/30 text-blue-300 rounded-xl text-xs space-y-1 font-sans">
                    <strong className="block text-white text-[11px]">💡 Integração Automática:</strong>
                    Qualquer alteração efetuada nos campos corporativos acima é atualizada imediatamente no **Gerador de Roteiros Gemini IA**, otimizando seu tempo sem necessidade retrabalho!
                  </div>
                </div>

                {/* Column 2: Competitor management list */}
                <div className="bg-slate-900/30 border border-white/5 rounded-2xl p-4 md:p-5 space-y-4">
                  <div className="flex items-center gap-2 text-amber-400 font-display text-xs font-bold uppercase tracking-wider">
                    <Radio className="w-4 h-4 text-amber-400 shrink-0 animate-pulse" />
                    2. Monitoramento de Perfis Concorrentes
                  </div>

                  {/* Add competitor form */}
                  <form onSubmit={handleAddCompetitor} className="p-3.5 bg-slate-950 rounded-xl border border-slate-850/80 space-y-3 font-sans">
                    <div className="text-slate-300 font-bold text-xs uppercase tracking-wider text-[10px] border-b border-slate-900 pb-1">
                      Adicionar Perfil para Acompanhar
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-slate-400 text-[10px] mb-0.5">Nome da Marca</label>
                        <input
                          type="text"
                          required
                          placeholder="Renner, Zara, Farm..."
                          className="w-full p-2 text-xs rounded bg-slate-900 border border-slate-800 text-white"
                          value={newCompName}
                          onChange={(e) => setNewCompName(e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="block text-slate-400 text-[10px] mb-0.5">@Perfil / Link</label>
                        <input
                          type="text"
                          required
                          placeholder="Ex: @zara_brasil"
                          className="w-full p-2 text-xs rounded bg-slate-900 border border-slate-800 text-white"
                          value={newCompHandle}
                          onChange={(e) => setNewCompHandle(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-slate-400 text-[10px] mb-0.5">Canal / Rede</label>
                        <select
                          className="w-full p-2 text-xs rounded bg-slate-900 border border-slate-800 text-slate-300 cursor-pointer"
                          value={newCompPlatform}
                          onChange={(e) => setNewCompPlatform(e.target.value)}
                        >
                          <option value="Instagram">Instagram</option>
                          <option value="TikTok">TikTok</option>
                          <option value="LinkedIn">LinkedIn</option>
                          <option value="YouTube">YouTube</option>
                          <option value="Outro">Outro</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-slate-400 text-[10px] mb-0.5">Nicho de Foco</label>
                        <input
                          type="text"
                          placeholder="Moda, Eletrônicos, etc"
                          className="w-full p-2 text-xs rounded bg-slate-900 border border-slate-800 text-white"
                          value={newCompCategory}
                          onChange={(e) => setNewCompCategory(e.target.value)}
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-1.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-lg transition duration-200 cursor-pointer flex items-center justify-center gap-1 shadow"
                    >
                      <Plus className="w-4 h-4 shrink-0" />
                      Cadastrar Concorrente no Radar
                    </button>
                  </form>

                  {/* Competitors list visualization */}
                  <div className="space-y-2.5 max-h-[220px] overflow-y-auto pr-1">
                    {competitors.length === 0 ? (
                      <div className="p-6 text-center text-slate-500 text-xs bg-slate-950/20 rounded-xl border border-dashed border-slate-800">
                        Nenhum concorrente cadastrado. Use o formulário acima para listar marcas que deseja monitorar.
                      </div>
                    ) : (
                      competitors.map((comp) => (
                        <div 
                          key={comp.id} 
                          className="p-3 bg-slate-950/80 border border-slate-850 rounded-xl flex items-center justify-between gap-3 transition"
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="font-bold text-white text-xs truncate max-w-[120px]">{comp.name}</span>
                              <span className="text-[10px] font-mono text-blue-400">{comp.handle}</span>
                              <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-slate-900 border border-white/5 text-slate-400">
                                {comp.platform}
                              </span>
                            </div>
                            <div className="text-[10px] text-slate-400 mt-1 flex flex-wrap gap-x-2">
                              <span>Nicho: <strong>{comp.category}</strong></span>
                              <span className="text-slate-600">•</span>
                              <span>Engajamento: <strong className="text-emerald-400 font-mono">{comp.engagement}</strong></span>
                            </div>
                            <div className="text-[9px] text-slate-500 italic mt-0.5 truncate" title={comp.lastTopic}>
                              Último Tema: "{comp.lastTopic}"
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleDeleteCompetitor(comp.id)}
                            className="p-1 px-1.5 text-slate-500 hover:text-red-400 bg-slate-900 hover:bg-red-950/25 border border-slate-850 hover:border-red-500/25 rounded transition cursor-pointer"
                            title="Remover concorrente"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>

              {/* Bottom стратегический AI insights generator based on target settings */}
              <div className="border-t border-slate-850/80 pt-6">
                <div className="bg-gradient-to-br from-indigo-950/30 via-slate-950/80 to-blue-950/20 border border-indigo-500/15 rounded-2xl p-5 md:p-6 space-y-4 relative">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 rounded-full blur-2xl pointer-events-none"></div>
                  
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-white/5">
                    <div>
                      <h4 className="font-display font-black text-sm text-indigo-300 uppercase tracking-wider flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
                        Radar I.A. de Tendências para {companyArea ? `"${companyArea}"` : "seu Mercado"}
                      </h4>
                      <p className="text-[11px] text-slate-400">
                        Clique abaixo para processar novidades reais, dados de comparativo de concorrência e insights estratégicos pelo Gemini.
                      </p>
                    </div>

                    <button
                      onClick={handleGenerateMarketInsights}
                      disabled={isGeneratingInsights}
                      className="py-2 px-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs rounded-xl shadow-lg transition duration-200 flex items-center justify-center gap-1.5 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                    >
                      <Zap className="w-3.5 h-3.5 text-cyan-400" />
                      {isGeneratingInsights ? "Analisando Mercado..." : "Gerar Relatório de Radar com Gemini ⚡"}
                    </button>
                  </div>

                  {/* Insights result block */}
                  {isGeneratingInsights && (
                    <div className="p-8 text-center bg-slate-950/40 rounded-xl border border-slate-850/65 flex flex-col items-center justify-center space-y-4 animate-pulse">
                      <div className="w-9 h-9 rounded-full border-4 border-blue-500 border-t-transparent animate-spin"></div>
                      <div className="space-y-1">
                        <p className="text-white font-semibold text-xs text-center">Iniciando Redação de Radar Estratégico...</p>
                        <p className="text-[10px] text-slate-500">Mapeando concorrentes cadastrados e as maiores oportunidades do nicho de atuação.</p>
                      </div>
                    </div>
                  )}

                  {!isGeneratingInsights && !marketInsights && (
                    <div className="p-8 text-center bg-slate-950/20 rounded-xl border border-dashed border-slate-850 text-slate-500 text-xs">
                      Seu radar de inteligência está pronto para ser acionado. Clique no botão acima para redigir o relatório estratégico do seu setor.
                    </div>
                  )}

                  {!isGeneratingInsights && marketInsights && (
                    <div className="space-y-3.5">
                      <div className="flex items-center justify-between border-b border-white/5 pb-2">
                        <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest bg-amber-950/30 p-1 px-2 rounded border border-amber-500/20">
                          Relatório de Inteligência Gerado
                        </span>
                        
                        <button
                          onClick={handleCopyInsights}
                          className="py-1 px-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-750 rounded text-[10px] text-slate-300 hover:text-white transition flex items-center gap-1 cursor-pointer"
                        >
                          {copiedInsights ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-400" />
                              Copiado!
                            </>
                          ) : (
                            <>
                              <ClipboardCheck className="w-3 h-3 text-blue-400" />
                              Copiar Análise
                            </>
                          )}
                        </button>
                      </div>

                      {/* Display Markdown parsed analyst advice */}
                      <div className="bg-slate-950 p-4 rounded-xl border border-slate-900 max-h-[380px] overflow-y-auto text-left space-y-2 select-text font-sans">
                        {renderMarkdown(marketInsights)}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}
