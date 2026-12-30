import { Database, AlertTriangle, ArrowUpRight } from 'lucide-react';

export default function AdminSetupView() {
  return (
    <div className="min-h-screen pt-28 pb-16 bg-slate-50 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto bg-white border border-gray-200 rounded-2xl shadow-xl overflow-hidden mt-6">
        <div className="bg-gradient-to-r from-[#0c3945] to-[#2a8182] p-6 text-white flex items-center space-x-4">
          <div className="bg-white/10 p-3 rounded-xl">
            <Database className="h-8 w-8 text-amber-300" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-black font-sans tracking-tight">Supabase não Configurado</h1>
            <p className="text-sm text-neutral-200 mt-0.5">Prepare seu projeto para Hostinger & Supabase</p>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex items-start space-x-3 bg-amber-50 border border-amber-200 rounded-xl p-4">
            <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-amber-900 text-sm">Sua aplicação está pronta para o Banco de Dados!</h3>
              <p className="text-xs text-amber-800 mt-1">
                O código foi estruturado para ler de forma dinâmica e possui fallback automático. Agora, basta conectar o Supabase e adicionar as credenciais nas variáveis de ambiente na Hostinger ou localmente.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="font-bold text-gray-900 text-base flex items-center">
              <span className="bg-[#0c3945]/15 text-[#0c3945] h-6 w-6 rounded-full flex items-center justify-center text-xs mr-2 font-mono">1</span>
              Passo 1: Criar Tabelas no Supabase
            </h2>
            <p className="text-xs text-gray-600 leading-relaxed pl-8">
              Abra o seu painel do Supabase, crie um projeto e acesse o menu <strong>SQL Editor</strong>. Copie o script completo que preparamos para você no arquivo <strong className="text-gray-800">/supabase/schema.sql</strong> localizado na raiz deste projeto e execute-o. Ele criará as tabelas de <code>sermons</code>, <code>events</code>, e <code>schedules</code> já configurando a segurança.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="font-bold text-gray-900 text-base flex items-center">
              <span className="bg-[#0c3945]/15 text-[#0c3945] h-6 w-6 rounded-full flex items-center justify-center text-xs mr-2 font-mono">2</span>
              Passo 2: Configurar Variáveis de Ambiente
            </h2>
            <p className="text-xs text-gray-600 leading-relaxed pl-8">
              Copie os valores do Supabase (<strong>Project URL</strong> e <strong>Anon Key</strong>) e configure no seu servidor ou no painel da Hostinger como variáveis de ambiente:
            </p>
            <div className="bg-neutral-900 text-gray-300 font-mono text-xs p-4 rounded-xl overflow-x-auto pl-8">
              <p className="text-amber-400"># Variáveis exigidas pelo Vite (com prefixo VITE_)</p>
              <p className="mt-1">VITE_SUPABASE_URL=<span className="text-[#2a8182]">"https://sua-url-aqui.supabase.co"</span></p>
              <p>VITE_SUPABASE_ANON_KEY=<span className="text-[#2a8182]">"seu-token-anonimo-key-aqui"</span></p>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="font-bold text-gray-900 text-base flex items-center">
              <span className="bg-[#0c3945]/15 text-[#0c3945] h-6 w-6 rounded-full flex items-center justify-center text-xs mr-2 font-mono">3</span>
              Passo 3: Criar um Usuário Administrador
            </h2>
            <p className="text-xs text-gray-600 leading-relaxed pl-8">
              No painel do Supabase, vá em <strong>Authentication &gt; Users</strong>, clique em <strong>Add User &gt; Create User</strong>. Adicione o email e senha do administrador da igreja. Este usuário será usado para logar neste Painel Administrativo.
            </p>
          </div>

          <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="text-[11px] text-gray-400">
              A aplicação continuará funcionando com os dados locais salvos em <code>src/data.ts</code> até ser configurada.
            </div>
            <a
              href="https://supabase.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center space-x-1 px-4 py-2 bg-[#0c3945] hover:bg-[#0c3945]/90 text-white font-semibold text-xs rounded-lg transition-colors cursor-pointer"
            >
              <span>Acessar Supabase</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
