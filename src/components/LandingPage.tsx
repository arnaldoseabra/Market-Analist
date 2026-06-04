import React from "react";
import { TrendingUp, BarChart3, Users, Zap, FileText, CheckCircle2, ArrowRight } from "lucide-react";
import { User } from "../types";

interface LandingPageProps {
  currentUser: User | null;
  onOpenLogin: () => void;
  onEnterApp: () => void;
}

export default function LandingPage({ currentUser, onOpenLogin, onEnterApp }: LandingPageProps) {
  return (
    <div className="min-h-screen text-slate-100 flex flex-col relative overflow-hidden" id="landing-page-root">
      
      {/* Dynamic Background Grid and Ambient Aura Glows */}
      <div className="absolute inset-0 bg-slate-950 pointer-events-none z-0">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-indigo-950/10 rounded-full blur-[120px]"></div>
        <div 
          className="absolute inset-0 opacity-[0.03]" 
          style={{
            backgroundImage: "radial-gradient(ellipse at center, rgba(59, 130, 246, 0.15), transparent), url(\"data:image/svg+xml,%3Csvg width='30' height='30' viewBox='0 0 30 30' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M15 0L30 15L15 30L0 15Z' fill='rgba(255,255,255,0.05)' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E\")"
          }}
        ></div>
      </div>

      {/* Header Bar */}
      <header className="relative z-10 glass-panel border-b border-white/5 py-4 px-6 md:px-12 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center font-display font-extrabold text-white text-lg tracking-wider shadow-lg shadow-blue-500/20">
            M
          </div>
          <span className="font-display font-bold text-xl tracking-tight text-white">
            Market <span className="text-blue-500 font-extrabold uppercase text-xs tracking-widest bg-blue-950/40 border border-blue-500/20 py-1 px-2 rounded-md">Analist</span>
          </span>
        </div>

        {/* TOP RIGHT LOGIN BUTTON */}
        <div className="flex items-center gap-4">
          {currentUser ? (
            <div className="flex items-center gap-3">
              <span className="text-xs text-slate-400 hidden sm:inline">
                Olá, <strong className="text-white">{currentUser.name}</strong>
              </span>
              <button
                id="landing-enter-workspace-btn"
                onClick={onEnterApp}
                className="py-2 px-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-medium text-xs rounded-xl shadow-lg transition duration-200 cursor-pointer flex items-center gap-1.5"
              >
                Acessar Workspace
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              id="landing-login-trigger-btn"
              onClick={onOpenLogin}
              className="py-2 px-5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-sm rounded-xl transition duration-200 cursor-pointer shadow-md shadow-blue-500/10"
            >
              Entrar / Login
            </button>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 relative z-10 flex flex-col items-center justify-center px-6 py-12 md:py-20 text-center max-w-5xl mx-auto">
        {/* Tagline Badge */}
        <div className="inline-flex items-center gap-1.5 py-1 px-3 rounded-full bg-blue-950/60 border border-blue-500/35 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-6 animate-pulse">
          <Zap className="w-3 h-3 text-cyan-400" />
          Inteligência Artificial & Monitoramento de Tendências
        </div>

        {/* Principal Heading */}
        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-6 leading-tight">
          Monitore o Mercado, Capture Clientes e{" "}
          <span className="text-blue-400 text-gradient bg-clip-text">Gere Roteiros Virais com I.A.</span>
        </h1>

        <p className="text-slate-400 text-base sm:text-lg max-w-3xl mb-10 leading-relaxed font-sans">
          A plataforma premium **Market Analist** ajuda você a monitorar notícias de varejo, engajamentos de marca e captar novos seguidores prontos para comprar, além de gerar cópias persuasivas para sua marca baseada nos roteiros de maior repercussão semanal.
        </p>

        {/* CTA Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 w-full max-w-md">
          {currentUser ? (
            <button
              id="landing-hero-enter-btn"
              onClick={onEnterApp}
              className="w-full sm:w-auto py-3 px-8 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl text-sm transition duration-200 cursor-pointer shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2"
            >
              Ir para o Painel de Controle
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              id="landing-hero-login-btn"
              onClick={onOpenLogin}
              className="w-full sm:w-auto py-3.5 px-8 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold rounded-xl text-base transition duration-200 cursor-pointer shadow-xl shadow-blue-500/20 flex items-center justify-center gap-2"
            >
              Iniciar Análise Agora
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
          <a
            href="#features-anchor"
            className="w-full sm:w-auto py-3.5 px-6 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white font-semibold rounded-xl text-sm transition duration-200 text-center"
          >
            Saber mais
          </a>
        </div>

        {/* Simulated Platform Interface Preview in Single Page */}
        <div id="features-anchor" className="w-full relative rounded-2xl glass-panel border border-white/10 p-4 md:p-6 shadow-2xl shadow-blue-950/20 animate-fade-in group">
          {/* Interface Border Glow Indicator */}
          <div className="absolute -inset-px bg-gradient-to-r from-blue-500/20 via-transparent to-indigo-500/20 rounded-2xl opacity-100 pointer-events-none"></div>

          {/* Render a mock visual browser bar */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-800/80 mb-4 text-xs text-slate-400">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/60 inline-block"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60 inline-block"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-green-500/60 inline-block"></span>
              <span className="ml-2 px-3 py-1 rounded bg-slate-900 border border-white/5 font-mono text-[10px]">
                https://marketanalist.app/workspace
              </span>
            </div>
            <span className="text-[10px] uppercase font-bold tracking-wider text-blue-500 bg-blue-950/40 py-0.5 px-2 rounded border border-blue-500/10">
              Live Core Online
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
            <div className="p-4 bg-slate-950/50 rounded-xl border border-slate-800/60">
              <div className="flex items-center gap-2 text-blue-400 font-semibold text-xs mb-2">
                <BarChart3 className="w-3.5 h-3.5 text-blue-400" />
                Rankings 10 Melhores
              </div>
              <p className="text-[11px] text-slate-400">
                O algorítmo local consolida as 10 publicações mais lidas e comentadas do setor de varejo, mostrando de forma visual quem lidera o engajamento de atenção.
              </p>
            </div>

            <div className="p-4 bg-slate-950/50 rounded-xl border border-slate-800/60">
              <div className="flex items-center gap-2 text-cyan-400 font-semibold text-xs mb-2">
                <Users className="w-3.5 h-3.5 text-cyan-400" />
                Captação de Seguidores
              </div>
              <p className="text-[11px] text-slate-400">
                Filtra em tempo real todos os comentários de interesse comercial ("Quero comprar", "Me manda inbox") para transformá-los em leads quentes direto para venda.
              </p>
            </div>

            <div className="p-4 bg-slate-950/50 rounded-xl border border-slate-800/60">
              <div className="flex items-center gap-2 text-indigo-400 font-semibold text-xs mb-2">
                <FileText className="w-3.5 h-3.5 text-indigo-400" />
                Geração de Ideias I.A.
              </div>
              <p className="text-[11px] text-slate-400">
                Usa os gatilhos dos posts mais visualizados do mercado como contexto para a I.A. (Gemini) redigir roteiros publicitários matadores voltados para sua empresa.
              </p>
            </div>
          </div>
        </div>

        {/* Features / Benefits Showcase Grid */}
        <div className="mt-20 w-full text-left" id="landing-benefits">
          <h3 className="font-display text-2xl md:text-3xl font-bold text-center text-white mb-12">
            Como Funciona a Monitoração do <span className="text-blue-500">Market Analist</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-blue-600/10 border border-blue-500/20 text-blue-400 flex items-center justify-center shrink-0">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-display font-semibold text-base text-white mb-1.5">
                  Análise Contínua de Novidades
                </h4>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Evite ficar de fora das novidades de mercado. Mapeie flutuações e tendências que impactam o interesse do seu público nas principais redes.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-cyan-600/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0">
                <BarChart3 className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-display font-semibold text-base text-white mb-1.5">
                  Duplo Ranking de Engajamento
                </h4>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Avalie publicações separadas por volumes de visualizações e volumes de comentários. Identifique conteúdos educativos virais vs. gatilhos participativos.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-emerald-600/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-display font-semibold text-base text-white mb-1.5">
                  Identificação Intencional Automática
                </h4>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Encontre comentários de seguidores expressando real intenção de compra. Nós extraímos e-mail e telefone mapeados e organizamos o CRM de atendimento.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-indigo-600/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center shrink-0">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-display font-semibold text-base text-white mb-1.5">
                  Criação Exclusiva Baseada em Sucesso
                </h4>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Selecione as publicações de maior engajamento, adicione as informações da sua empresa e deixe nossa Inteligência Artificial com Gemini criar roteiros prontos para postagem em segundos.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-8 px-6 text-center border-t border-white/5 text-xs text-slate-500 backdrop-blur-md mt-16 bg-slate-950/40">
        <p className="mb-2">© 2026 Market Analist Inc. Todos os direitos reservados.</p>
        <p>Desenvolvido com tecnologia de Inteligência Artificial Gemini e Design de Vidro Refratário.</p>
      </footer>
    </div>
  );
}
