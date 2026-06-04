import React, { useState } from "react";
import { 
  ArrowLeft, 
  PlusCircle, 
  Trash2, 
  FileEdit, 
  Database, 
  Users, 
  MessageSquare, 
  TrendingUp,
  Sliders,
  CheckCircle,
  Eye,
  AlertCircle
} from "lucide-react";
import { MarketPublication, FollowerLead, MarketNews } from "../types";

interface AdminPanelProps {
  publications: MarketPublication[];
  onPublicationsChange: (pubs: MarketPublication[]) => void;
  leads: FollowerLead[];
  onLeadsChange: (leads: FollowerLead[]) => void;
  news: MarketNews[];
  onNewsChange: (news: MarketNews[]) => void;
  onGoToDashboard: () => void;
}

export default function AdminPanel({
  publications,
  onPublicationsChange,
  leads,
  onLeadsChange,
  news,
  onNewsChange,
  onGoToDashboard
}: AdminPanelProps) {
  
  // Notification banner state
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Forms states
  const [newPubTitle, setNewPubTitle] = useState("");
  const [newPubCat, setNewPubCat] = useState("Marketing Digital");
  const [newPubAuthor, setNewPubAuthor] = useState("");
  const [newPubViews, setNewPubViews] = useState(10000);
  const [newPubComments, setNewPubComments] = useState(150);
  const [newPubTopics, setNewPubTopics] = useState("");

  const [newNewsTitle, setNewNewsTitle] = useState("");
  const [newNewsSource, setNewNewsSource] = useState("");
  const [newNewsSentiment, setNewNewsSentiment] = useState<"positivo" | "neutro" | "negativo">("positivo");
  const [newNewsImpact, setNewNewsImpact] = useState<"alto" | "medio" | "baixo">("medio");
  const [newNewsSummary, setNewNewsSummary] = useState("");

  const triggerNotification = (msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => {
      setSuccessMsg(null);
    }, 4000);
  };

  // Add a new market publication
  const handleAddPublication = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPubTitle || !newPubAuthor) {
      alert("Por favor, informe o título e o autor.");
      return;
    }

    const newPub: MarketPublication = {
      id: `pub-${Date.now()}`,
      title: newPubTitle,
      category: newPubCat,
      views: Number(newPubViews),
      comments: Number(newPubComments),
      likes: Math.round(Number(newPubViews) * 0.08),
      author: newPubAuthor,
      date: "Original (Admin)",
      contentTopic: newPubTopics || newPubTitle
    };

    onPublicationsChange([newPub, ...publications]);
    
    // Reset inputs
    setNewPubTitle("");
    setNewPubAuthor("");
    setNewPubTopics("");
    setNewPubViews(25000);
    setNewPubComments(350);

    triggerNotification("Nova publicação adicionada! O ranking das top 10 foi recalculado.");
  };

  // Edit metric values directly (views, comments)
  const handleUpdateMetrics = (id: string, field: "views" | "comments", value: number) => {
    const updated = publications.map((pub) => {
      if (pub.id === id) {
        return { ...pub, [field]: value };
      }
      return pub;
    });
    onPublicationsChange(updated);
    triggerNotification("Métrica atualizada com sucesso! Verifique a reordenação no ranking.");
  };

  // Delete publication
  const handleDeletePub = (id: string) => {
    const updated = publications.filter((p) => p.id !== id);
    onPublicationsChange(updated);
    triggerNotification("Publicação removida com sucesso do repositório.");
  };

  // Add news block
  const handleAddNews = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNewsTitle || !newNewsSource || !newNewsSummary) {
      alert("Por favor, preencha todos os campos da notícia.");
      return;
    }

    const newUpdate: MarketNews = {
      id: `news-${Date.now()}`,
      title: newNewsTitle,
      source: newNewsSource,
      sentiment: newNewsSentiment,
      impact: newNewsImpact,
      time: "Agora mesmo",
      summary: newNewsSummary
    };

    onNewsChange([newUpdate, ...news]);

    setNewNewsTitle("");
    setNewNewsSource("");
    setNewNewsSummary("");
    
    triggerNotification("Novo feed de novidade de mercado publicado para os analistas!");
  };

  // Update lead status
  const handleUpdateLeadStatus = (leadId: string, nextStatus: "novo" | "contatado" | "interessado") => {
    const updated = leads.map((l) => {
      if (l.id === leadId) {
        return { ...l, status: nextStatus };
      }
      return l;
    });
    onLeadsChange(updated);
    triggerNotification(`Status do lead alterado para: ${nextStatus.toUpperCase()}`);
  };

  // Remove lead
  const handleDeleteLead = (leadId: string) => {
    const updated = leads.filter((l) => l.id !== leadId);
    onLeadsChange(updated);
    triggerNotification("O lead foi excluído de maneira permanente.");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col relative" id="admin-panel-root">
      
      {/* Visual Header */}
      <header className="sticky top-0 z-20 glass-panel py-4 px-6 md:px-12 flex items-center justify-between border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center font-display font-black text-white text-md">
            A
          </div>
          <div>
            <h2 className="font-display font-bold text-lg leading-tight text-white flex items-center gap-2">
              Painel Administrativo
              <span className="text-[10px] uppercase font-mono tracking-wider bg-indigo-950/80 border border-indigo-400/30 text-indigo-300 py-0.5 px-2 rounded">
                Admin Privilégios
              </span>
            </h2>
          </div>
        </div>

        {/* TOP RIGHT NAVIGATION BUTTON BACK TO MAIN WORKSPACE */}
        <button
          id="admin-back-to-dashboard-btn"
          onClick={onGoToDashboard}
          className="py-2 px-4 bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-slate-600 rounded-xl text-slate-100 font-medium text-xs transition duration-200 cursor-pointer flex items-center gap-2"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-blue-400" />
          Voltar para Workspace
        </button>
      </header>

      <main className="flex-1 p-6 md:p-12 max-w-7xl w-full mx-auto space-y-10 relative z-10">
        
        {/* Success Notifications Banner */}
        {successMsg && (
          <div className="fixed bottom-6 right-6 z-50 p-4 bg-slate-900 border border-emerald-500/30 text-emerald-300 rounded-xl shadow-2xl flex items-center gap-3 max-w-md animate-bounce">
            <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
            <p className="text-xs font-semibold">{successMsg}</p>
          </div>
        )}

        {/* Global Administrative Statistics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" id="admin-summary-stats">
          <div className="glass-panel p-5 rounded-2xl border border-white/5 flex items-center gap-4">
            <div className="p-3.5 bg-blue-600/10 border border-blue-500/20 text-blue-400 rounded-xl">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">
                Publicações Totais
              </span>
              <strong className="text-2xl text-white block mt-0.5">{publications.length}</strong>
              <span className="text-[10px] text-slate-500">Repositório de Varejo</span>
            </div>
          </div>

          <div className="glass-panel p-5 rounded-2xl border border-white/5 flex items-center gap-4">
            <div className="p-3.5 bg-emerald-600/10 border border-emerald-500/20 text-emerald-400 rounded-xl">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">
                Leads de Interesse
              </span>
              <strong className="text-2xl text-white block mt-0.5">{leads.length}</strong>
              <span className="text-[10px] text-emerald-400">Prontos para CRM</span>
            </div>
          </div>

          <div className="glass-panel p-5 rounded-2xl border border-white/5 flex items-center gap-4">
            <div className="p-3.5 bg-indigo-600/10 border border-indigo-500/20 text-indigo-400 rounded-xl">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">
                Feed de Novidades
              </span>
              <strong className="text-2xl text-white block mt-0.5">{news.length}</strong>
              <span className="text-[10px] text-slate-500">Monitorando Eventos</span>
            </div>
          </div>

          <div className="glass-panel p-5 rounded-2xl border border-white/5 flex items-center gap-4">
            <div className="p-3.5 bg-yellow-600/10 border border-yellow-500/20 text-yellow-400 rounded-xl">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">
                Visualizações Gerais
              </span>
              <strong className="text-2xl text-white block mt-0.5">
                {(publications.reduce((acc, curr) => acc + curr.views, 0) / 1000).toFixed(1)}k
              </strong>
              <span className="text-[10px] text-slate-500">Engajamento Total</span>
            </div>
          </div>
        </div>

        {/* Section 1: Manage and Add Publications & Control metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Add Form Card */}
          <div className="glass-panel p-6 rounded-2xl border border-white/5 space-y-4" id="add-publication-section">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
              <PlusCircle className="w-4 h-4 text-blue-400" />
              <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-white">
                Cadastrar Nova Publicação
              </h3>
            </div>

            <form onSubmit={handleAddPublication} className="space-y-3">
              <div>
                <label className="block text-slate-300 text-xs font-semibold mb-1">Título do Post</label>
                <input
                  id="admin-pub-title-input"
                  type="text"
                  required
                  placeholder="Ex: Como o Pix parcelado mudou a conversão..."
                  className="w-full p-2 text-xs rounded-lg glass-input"
                  value={newPubTitle}
                  onChange={(e) => setNewPubTitle(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-slate-300 text-xs font-semibold mb-1">Categoria/Setor</label>
                  <select
                    id="admin-pub-category-select"
                    className="w-full p-2 text-xs rounded-lg glass-input cursor-pointer"
                    value={newPubCat}
                    onChange={(e) => setNewPubCat(e.target.value)}
                  >
                    <option value="Automação & IoT">Automação & IoT</option>
                    <option value="I.A. & Produtividade">I.A. & Produtividade</option>
                    <option value="Privacidade de Dados">Privacidade de Dados</option>
                    <option value="E-Commerce">E-Commerce</option>
                    <option value="Omnichannel">Omnichannel</option>
                    <option value="Atendimento & Vendas">Atendimento & Vendas</option>
                    <option value="Growth Hacking">Growth Hacking</option>
                    <option value="Neuromarketing">Neuromarketing</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-300 text-xs font-semibold mb-1">Autor</label>
                  <input
                    id="admin-pub-author-input"
                    type="text"
                    required
                    placeholder="Ex: Clara Mendes"
                    className="w-full p-2 text-xs rounded-lg glass-input"
                    value={newPubAuthor}
                    onChange={(e) => setNewPubAuthor(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-slate-300 text-xs font-semibold mb-1">Leituras/Views</label>
                  <input
                    id="admin-pub-views-input"
                    type="number"
                    min="1"
                    className="w-full p-2 text-xs rounded-lg glass-input"
                    value={newPubViews}
                    onChange={(e) => setNewPubViews(Number(e.target.value))}
                  />
                </div>
                <div>
                  <label className="block text-slate-300 text-xs font-semibold mb-1">Comentários</label>
                  <input
                    id="admin-pub-comments-input"
                    type="number"
                    min="0"
                    className="w-full p-2 text-xs rounded-lg glass-input"
                    value={newPubComments}
                    onChange={(e) => setNewPubComments(Number(e.target.value))}
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 text-xs font-semibold mb-1">Assuntos e Temas Principais (Para roteiros)</label>
                <textarea
                  id="admin-pub-topics-input"
                  rows={2}
                  placeholder="Ex: funil de conversão, otimização, pix parcelado, gateway de pagamento"
                  className="w-full p-2 text-xs rounded-lg glass-input"
                  value={newPubTopics}
                  onChange={(e) => setNewPubTopics(e.target.value)}
                />
              </div>

              <button
                id="admin-add-pub-submit"
                type="submit"
                className="w-full py-2 bg-blue-600 hover:bg-blue-500 rounded-lg text-xs text-white font-bold transition duration-200 cursor-pointer"
              >
                Adicionar Publicação
              </button>
            </form>
          </div>

          {/* Edit Table of existing Publications and values */}
          <div className="glass-panel p-6 rounded-2xl border border-white/5 lg:col-span-2 space-y-4" id="edit-publications-section">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Sliders className="w-4 h-4 text-blue-400" />
                <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-white">
                  Controle Dinâmico de Métricas e Rankings
                </h3>
              </div>
              <span className="text-[10px] text-slate-400 font-mono">
                {publications.length} registradas
              </span>
            </div>

            <div className="overflow-x-auto max-h-[360px] overflow-y-auto pr-1">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 font-semibold tracking-wider uppercase text-[10px]">
                    <th className="py-2.5">Título / Autor</th>
                    <th className="py-2.5 px-3">Categoria</th>
                    <th className="py-2.5 px-3 w-28">Leituras (Views)</th>
                    <th className="py-2.5 px-3 w-28">Comentários</th>
                    <th className="py-2.5 text-center w-12">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-900/50">
                  {publications.map((pub) => (
                    <tr key={pub.id} className="hover:bg-white/2 cursor-default transition">
                      <td className="py-3 pr-2">
                        <div className="font-medium text-slate-100 max-w-[200px] truncate" title={pub.title}>
                          {pub.title}
                        </div>
                        <div className="text-[10px] text-slate-500">Por: {pub.author}</div>
                      </td>
                      <td className="py-3 px-3 text-slate-300">
                        <span className="px-2 py-0.5 rounded-full bg-slate-900 border border-white/5 text-[10px]">
                          {pub.category}
                        </span>
                      </td>
                      <td className="py-3 px-3">
                        <input
                          id={`input-views-${pub.id}`}
                          type="number"
                          step={500}
                          className="w-20 bg-slate-900 border border-slate-800 rounded px-1.5 py-1 text-slate-200 font-mono text-[11px]"
                          value={pub.views}
                          onChange={(e) => handleUpdateMetrics(pub.id, "views", Number(e.target.value))}
                        />
                      </td>
                      <td className="py-3 px-3">
                        <input
                          id={`input-comments-${pub.id}`}
                          type="number"
                          step={20}
                          className="w-16 bg-slate-900 border border-slate-800 rounded px-1.5 py-1 text-slate-200 font-mono text-[11px]"
                          value={pub.comments}
                          onChange={(e) => handleUpdateMetrics(pub.id, "comments", Number(e.target.value))}
                        />
                      </td>
                      <td className="py-3 text-center">
                        <button
                          id={`btn-delete-pub-${pub.id}`}
                          onClick={() => handleDeletePub(pub.id)}
                          className="p-1 px-2 bg-red-950/20 hover:bg-red-900/40 border border-red-500/10 hover:border-red-500/30 text-red-400 rounded transition cursor-pointer"
                          title="Remover publicação"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-[11px] text-slate-500 italic bg-amber-950/20 border border-amber-500/15 p-2 rounded-lg flex items-start gap-1.5">
              <AlertCircle className="w-4 h-4 text-amber-500 shrink-0" />
              <span>
                <strong>Nota:</strong> Alterar as leituras e contagem de comentários no painel altera instantaneamente as paridades das tabelas de Top 10 mais lidos e comentados mostrados na visão de analista de mercado!
              </span>
            </p>
          </div>
        </div>

        {/* Section 2: Manage interested follow comments & Add live news block */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Create Market News widget */}
          <div className="glass-panel p-6 rounded-2xl border border-white/5 space-y-4" id="add-news-section">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
              <AlertCircle className="w-4 h-4 text-indigo-400" />
              <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-white">
                Publicar Alerta de Notícia de Varejo
              </h3>
            </div>

            <form onSubmit={handleAddNews} className="space-y-4">
              <div>
                <label className="block text-slate-300 text-xs font-semibold mb-1">Título do Alerta / Novidade</label>
                <input
                  id="admin-news-title-input"
                  type="text"
                  required
                  placeholder="Ex: Novo algoritmo do Instagram reduz entrega de reels comerciais..."
                  className="w-full p-2 text-xs rounded-lg glass-input"
                  value={newNewsTitle}
                  onChange={(e) => setNewNewsTitle(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div className="col-span-1">
                  <label className="block text-slate-300 text-xs font-semibold mb-1">Fonte</label>
                  <input
                    id="admin-news-source-input"
                    type="text"
                    required
                    placeholder="Ex: TechCrunch"
                    className="w-full p-2 text-xs rounded-lg glass-input"
                    value={newNewsSource}
                    onChange={(e) => setNewNewsSource(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-slate-300 text-xs font-semibold mb-1">Sentimento</label>
                  <select
                    id="admin-news-sentiment-select"
                    className="w-full p-2 text-xs rounded-lg glass-input cursor-pointer"
                    value={newNewsSentiment}
                    onChange={(e) => setNewNewsSentiment(e.target.value as any)}
                  >
                    <option value="positivo">Positivo o</option>
                    <option value="neutro">Neutro</option>
                    <option value="negativo">Negativo</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-300 text-xs font-semibold mb-1">Impacto</label>
                  <select
                    id="admin-news-impact-select"
                    className="w-full p-2 text-xs rounded-lg glass-input cursor-pointer"
                    value={newNewsImpact}
                    onChange={(e) => setNewNewsImpact(e.target.value as any)}
                  >
                    <option value="alto">Alto</option>
                    <option value="medio">Médio</option>
                    <option value="baixo">Baixo</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-300 text-xs font-semibold mb-1">Resumo Curto do Impacto</label>
                <textarea
                  id="admin-news-summary-input"
                  rows={2}
                  required
                  placeholder="Ex: Recomendamos otimizar as copys de imagens estáticas devido à queda induzida..."
                  className="w-full p-2 text-xs rounded-lg glass-input"
                  value={newNewsSummary}
                  onChange={(e) => setNewNewsSummary(e.target.value)}
                />
              </div>

              <button
                id="admin-add-news-submit"
                type="submit"
                className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 rounded-lg text-xs text-white font-bold transition duration-200 cursor-pointer"
              >
                Injetar Notícia no Feed
              </button>
            </form>
          </div>

          {/* Manage followers leads block */}
          <div className="glass-panel p-6 rounded-2xl border border-white/5 space-y-4" id="manage-leads-section">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-emerald-400" />
                <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-white">
                  Gestão Administrativa de Leads
                </h3>
              </div>
              <span className="text-[10px] text-slate-400 font-mono">
                {leads.length} Leads
              </span>
            </div>

            <div className="overflow-y-auto max-h-[350px] space-y-3 pr-1">
              {leads.map((lead) => (
                <div 
                  key={lead.id} 
                  className="p-3 bg-slate-900/60 rounded-xl border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                >
                  <div className="space-y-1 max-w-sm">
                    <div className="flex items-center gap-2">
                      <img src={lead.avatar} alt={lead.name} className="w-5 h-5 rounded-full object-cover" />
                      <span className="font-bold text-white">{lead.name}</span>
                      <span className="text-slate-500 text-[10px]">{lead.username}</span>
                    </div>
                    <div className="text-slate-400 text-[11px] truncate" title={lead.commentText}>
                      "{lead.commentText}"
                    </div>
                    <div className="text-[9px] text-slate-500">
                      Post: <span className="text-blue-400">{lead.pubTitle.slice(0, 45)}...</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-auto">
                    {/* Status Badge Selection */}
                    <select
                      id={`select-status-${lead.id}`}
                      className="p-1 px-2 text-[10px] rounded bg-slate-950 border border-slate-800 text-slate-300 font-medium cursor-pointer"
                      value={lead.status}
                      onChange={(e) => handleUpdateLeadStatus(lead.id, e.target.value as any)}
                    >
                      <option value="novo">Novo</option>
                      <option value="contatado">Contatado</option>
                      <option value="interessado">Interessado</option>
                    </select>

                    {/* Delete action */}
                    <button
                      id={`btn-delete-lead-${lead.id}`}
                      onClick={() => handleDeleteLead(lead.id)}
                      className="p-1.5 bg-red-950/20 hover:bg-red-900/40 text-red-400 border border-red-500/10 hover:border-red-500/20 rounded transition cursor-pointer"
                      title="Excluir Lead"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}
