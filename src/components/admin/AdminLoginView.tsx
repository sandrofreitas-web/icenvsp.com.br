import React from 'react';
import { Lock, Mail, Eye, EyeOff, AlertTriangle, RefreshCw } from 'lucide-react';

interface AdminLoginViewProps {
  email: string;
  password: string;
  showPassword: boolean;
  authLoading: boolean;
  authError: string | null;
  onEmailChange: (value: string) => void;
  onPasswordChange: (value: string) => void;
  onTogglePassword: () => void;
  onSubmit: (e: React.FormEvent) => void;
}

export default function AdminLoginView({
  email,
  password,
  showPassword,
  authLoading,
  authError,
  onEmailChange,
  onPasswordChange,
  onTogglePassword,
  onSubmit,
}: AdminLoginViewProps) {
  return (
    <div className="min-h-screen pt-32 pb-20 flex items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-md bg-white border border-gray-200 rounded-2xl shadow-xl overflow-hidden">
        <div className="bg-[#0c3945] p-6 text-white text-center">
          <Lock className="h-8 w-8 text-amber-400 mx-auto mb-2" />
          <h1 className="text-xl font-bold">Painel Administrativo</h1>
          <p className="text-xs text-neutral-300 mt-1">Conecte-se com sua conta da ICE Nova Vida</p>
        </div>

        <form onSubmit={onSubmit} className="p-6 sm:p-8 space-y-4">
          {authError && (
            <div className="bg-red-50 text-red-700 text-xs p-3 rounded-lg border border-red-100 flex items-start space-x-2">
              <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{authError}</span>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-1.5">
              E-mail
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-gray-400" />
              <input
                type="email"
                required
                placeholder="admin@icenovavida.com"
                value={email}
                onChange={(e) => onEmailChange(e.target.value)}
                className="w-full pl-10 pr-3 py-2 bg-slate-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0c3945] focus:bg-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-1.5">
              Senha
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-gray-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => onPasswordChange(e.target.value)}
                className="w-full pl-10 pr-10 py-2 bg-slate-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0c3945] focus:bg-white"
              />
              <button
                type="button"
                onClick={onTogglePassword}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={authLoading}
            className="w-full bg-[#0c3945] hover:bg-[#0c3945]/90 text-white py-2.5 rounded-lg text-sm font-semibold transition-all shadow-md shadow-[#0c3945]/10 cursor-pointer flex items-center justify-center space-x-2"
          >
            {authLoading ? (
              <>
                <RefreshCw className="h-4 w-4 animate-spin" />
                <span>Autenticando...</span>
              </>
            ) : (
              <span>Entrar no Painel</span>
            )}
          </button>

          <div className="text-[11px] text-gray-400 text-center leading-relaxed mt-4">
            Tip: Cadastre os usuários administradores na aba Authentication &gt; Users no painel do Supabase.
          </div>
        </form>
      </div>
    </div>
  );
}
