/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { X, ShieldAlert } from "lucide-react";
import { User, MarketPublication, FollowerLead, MarketNews } from "./types";
import { INITIAL_PUBLICATIONS, INITIAL_LEADS, INITIAL_NEWS } from "./initialData";
import LandingPage from "./components/LandingPage";
import LoginForm from "./components/LoginForm";
import Workspace from "./components/Workspace";
import AdminPanel from "./components/AdminPanel";

export default function App() {
  // Application Data States
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem("market_analist_user");
    return saved ? JSON.parse(saved) : null;
  });

  const [publications, setPublications] = useState<MarketPublication[]>(() => {
    const saved = localStorage.getItem("market_analist_pubs");
    return saved ? JSON.parse(saved) : INITIAL_PUBLICATIONS;
  });

  const [leads, setLeads] = useState<FollowerLead[]>(() => {
    const saved = localStorage.getItem("market_analist_leads");
    return saved ? JSON.parse(saved) : INITIAL_LEADS;
  });

  const [news, setNews] = useState<MarketNews[]>(() => {
    const saved = localStorage.getItem("market_analist_news");
    return saved ? JSON.parse(saved) : INITIAL_NEWS;
  });

  // UI Flow States
  const [currentView, setCurrentView] = useState<"landing" | "workspace" | "admin_panel">(() => {
    const saved = localStorage.getItem("market_analist_view");
    if (saved === "workspace" || saved === "admin_panel") {
      return saved as any;
    }
    return "landing";
  });

  const [loginModalOpen, setLoginModalOpen] = useState(false);

  // Sync to local storage
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem("market_analist_user", JSON.stringify(currentUser));
    } else {
      localStorage.removeItem("market_analist_user");
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem("market_analist_pubs", JSON.stringify(publications));
  }, [publications]);

  useEffect(() => {
    localStorage.setItem("market_analist_leads", JSON.stringify(leads));
  }, [leads]);

  useEffect(() => {
    localStorage.setItem("market_analist_news", JSON.stringify(news));
  }, [news]);

  useEffect(() => {
    localStorage.setItem("market_analist_view", currentView);
  }, [currentView]);

  // Auth Handlers
  const handleLoginSuccess = (user: User) => {
    setCurrentUser(user);
    setLoginModalOpen(false);
    // If Admin, go directly or allow workspace entrance
    if (user.role === "admin") {
      setCurrentView("admin_panel");
    } else {
      setCurrentView("workspace");
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentView("landing");
    localStorage.removeItem("market_analist_user");
    localStorage.removeItem("market_analist_view");
  };

  const handleEnterAppDirectly = () => {
    if (currentUser) {
      if (currentUser.role === "admin" && currentView === "landing") {
        setCurrentView("admin_panel");
      } else {
        setCurrentView("workspace");
      }
    } else {
      setLoginModalOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#030712] relative text-slate-100 selection:bg-blue-600/30 selection:text-white overflow-hidden">
      
      {/* 1. RENDER ACTIVE VIEW */}
      {currentView === "landing" && (
        <LandingPage 
          currentUser={currentUser} 
          onOpenLogin={() => setLoginModalOpen(true)}
          onEnterApp={handleEnterAppDirectly} 
        />
      )}

      {currentView === "workspace" && currentUser && (
        <Workspace
          currentUser={currentUser}
          publications={publications}
          leads={leads}
          onLeadsChange={setLeads}
          news={news}
          onLogout={handleLogout}
          onGoToAdmin={() => setCurrentView("admin_panel")}
        />
      )}

      {currentView === "admin_panel" && currentUser && (
        <AdminPanel
          publications={publications}
          onPublicationsChange={setPublications}
          leads={leads}
          onLeadsChange={setLeads}
          news={news}
          onNewsChange={setNews}
          onGoToDashboard={() => setCurrentView("workspace")}
        />
      )}

      {/* 2. SECURITY GUARD (If someone lands on admin_panel or workspace without login) */}
      {(currentView === "workspace" || currentView === "admin_panel") && !currentUser && (
        <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center space-y-4">
          <div className="p-4 bg-red-950/20 border border-red-500/30 text-red-400 rounded-full animate-bounce">
            <ShieldAlert className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white font-display">Acesso Restrito</h2>
            <p className="text-slate-400 text-sm mt-1 max-w-sm">
              Por favor, efetue o login no topo superior direito para obter acesso ao Market Analist Workspace.
            </p>
          </div>
          <button
            onClick={() => {
              setCurrentView("landing");
              setLoginModalOpen(true);
            }}
            className="py-2 px-6 bg-blue-600 hover:bg-blue-500 rounded-xl text-xs font-bold text-white cursor-pointer"
          >
            Voltar para a Landing Page
          </button>
        </div>
      )}

      {/* 3. LIGHTWEIGHT GLASS OVERLAY LOGIN MODAL */}
      {loginModalOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 overflow-y-auto"
          id="login-modal-overlay"
        >
          <div className="relative w-full max-w-md my-8 animate-in fade-in zoom-in duration-200">
            {/* Modal Close Trigger */}
            <button
              id="login-modal-close-btn"
              onClick={() => setLoginModalOpen(false)}
              className="absolute top-4 right-4 z-10 p-2 bg-slate-900/30 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg transition duration-200 cursor-pointer"
              title="Fechar"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Login form */}
            <LoginForm 
              onLoginSuccess={handleLoginSuccess}
              onClose={() => setLoginModalOpen(false)}
            />
          </div>
        </div>
      )}

    </div>
  );
}
