import React, { useState } from "react";
import { Lock, Mail, Users, ArrowRight, ShieldCheck, UserCheck } from "lucide-react";
import { User } from "../types";
import { DEMO_USERS } from "../initialData";

interface LoginFormProps {
  onLoginSuccess: (user: User) => void;
  onClose?: () => void;
}

export default function LoginForm({ onLoginSuccess, onClose }: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validate in demo users list
    const foundUser = DEMO_USERS.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase()
    );

    if (foundUser) {
      if (password === "123456") {
        onLoginSuccess(foundUser);
      } else {
        setError("Senha incorreta. Use a senha padrão: 123456");
      }
    } else {
      setError("Usuário não encontrado. Utilize os atalhos de preenchimento abaixo.");
    }
  };

  const handleShortcutFill = (role: "admin" | "user") => {
    const demo = DEMO_USERS.find((u) => u.role === role);
    if (demo) {
      setEmail(demo.email);
      setPassword("123456");
      setError(null);
      // Auto submit with slight delay for visual feedback
      setTimeout(() => {
        onLoginSuccess(demo);
      }, 350);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto" id="login-form-container">
      {/* Login Card */}
      <div className="glass-panel p-8 rounded-2xl shadow-xl shadow-blue-950/20 relative overflow-hidden">
        {/* Decorative ambient background glow inside Card */}
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl pointer-events-none"></div>
        <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none"></div>

        <div className="mb-6 text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-blue-600/20 border border-blue-500/30 text-blue-400 mb-3">
            <Lock className="w-6 h-6" />
          </div>
          <h3 className="font-display text-2xl font-bold text-white">Acesse sua Conta</h3>
          <p className="text-slate-400 text-sm mt-1">Insira suas credenciais do Market Analist</p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-950/40 border border-red-500/30 text-red-300 text-xs rounded-lg text-center font-medium animate-pulse">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-slate-300 text-xs font-semibold mb-1 uppercase tracking-wider">
              E-mail corporativo
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                <Mail className="w-4 h-4" />
              </span>
              <input
                id="login-email-input"
                type="email"
                required
                className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm glass-input"
                placeholder="nome@empresa.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="block text-slate-300 text-xs font-semibold mb-1 uppercase tracking-wider">
              Senha de Acesso
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                <Lock className="w-4 h-4" />
              </span>
              <input
                id="login-password-input"
                type="password"
                required
                className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm glass-input"
                placeholder="••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <div className="text-right mt-1">
              <span className="text-indigo-400 text-xs cursor-not-allowed hover:underline">
                Esqueceu a senha?
              </span>
            </div>
          </div>

          <button
            id="login-submit-button"
            type="submit"
            className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-medium text-sm rounded-xl transition duration-200 cursor-pointer shadow-lg shadow-blue-500/10 focus:ring-2 focus:ring-blue-500"
          >
            Entrar no Workspace
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>

      {/* Quick Fill Shortcuts Card under the Login form */}
      <div id="quick-fill-shortcuts-card" className="mt-5 bg-slate-950/80 border border-blue-500/20 backdrop-blur-md p-5 rounded-2xl shadow-lg relative overflow-hidden">
        {/* Glow effect indicator */}
        <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-blue-500 to-transparent"></div>
        
        <div className="flex items-center gap-2 mb-3">
          <Users className="w-4 h-4 text-blue-400" />
          <h4 className="text-slate-200 text-xs font-bold uppercase tracking-wider">
            Atalhos de Preenchimento Rápido
          </h4>
        </div>
        <p className="text-slate-400 text-xs mb-4">
          Clique abaixo para preencher automaticamente as credenciais configuradas e entrar no sistema (senha padrão: <strong>123456</strong>):
        </p>

        <div className="grid grid-cols-2 gap-3">
          {/* Admin Shortcut */}
          <button
            id="shortcut-admin-button"
            type="button"
            onClick={() => handleShortcutFill("admin")}
            className="flex flex-col items-start p-3 bg-gradient-to-br from-slate-900 to-slate-950 hover:from-slate-800 hover:to-slate-900 border border-white/5 hover:border-blue-500/40 rounded-xl transition duration-200 text-left group"
          >
            <div className="flex items-center gap-1.5 mb-1 text-blue-400 group-hover:text-cyan-300 font-medium text-xs">
              <ShieldCheck className="w-3.5 h-3.5" />
              Administrador
            </div>
            <p className="text-[11px] text-slate-400 group-hover:text-slate-300 truncate w-full">
              admin@marketanalist.com
            </p>
            <span className="text-[9px] text-slate-500 mt-1 uppercase font-mono tracking-wider bg-white/5 py-0.5 px-1.5 rounded">
              Acesso Total
            </span>
          </button>

          {/* User/Analyst Shortcut */}
          <button
            id="shortcut-user-button"
            type="button"
            onClick={() => handleShortcutFill("user")}
            className="flex flex-col items-start p-3 bg-gradient-to-br from-slate-900 to-slate-950 hover:from-slate-800 hover:to-slate-900 border border-white/5 hover:border-blue-500/40 rounded-xl transition duration-200 text-left group"
          >
            <div className="flex items-center gap-1.5 mb-1 text-slate-300 group-hover:text-blue-400 font-medium text-xs">
              <UserCheck className="w-3.5 h-3.5" />
              Usuário (Analista)
            </div>
            <p className="text-[11px] text-slate-400 group-hover:text-slate-300 truncate w-full">
              user@marketanalist.com
            </p>
            <span className="text-[9px] text-slate-500 mt-1 uppercase font-mono tracking-wider bg-white/5 py-0.5 px-1.5 rounded">
              Análise & Workspace
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
