import { ExternalLink, LayoutDashboard } from 'lucide-react';
import { Language } from '../types';

interface AdminViewProps {
  language: Language;
}

const MEAL_ADMIN_URL = 'https://meal.icenvsp.com.br/site';

export default function AdminView({ language }: AdminViewProps) {
  return (
    <div className="min-h-screen pt-32 pb-20 px-4 bg-slate-50 flex items-start justify-center">
      <div className="max-w-lg w-full bg-white border border-gray-200 rounded-2xl shadow-sm p-8 text-center space-y-5">
        <div className="h-14 w-14 mx-auto rounded-2xl bg-[#0c3945]/10 text-[#0c3945] flex items-center justify-center">
          <LayoutDashboard className="h-7 w-7" />
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl font-display font-bold text-[#0c3945]">
            {language === 'pt'
              ? 'Painel Administrativo Unificado'
              : 'Unified Leadership Panel'}
          </h1>
          <p className="text-sm text-[#515252] leading-relaxed">
            {language === 'pt'
              ? 'A gestão de sermões, cultos, eventos públicos, carrossel e mensagens foi unificada no Portal da Liderança (ICENV MEAL).'
              : 'Management of sermons, services, public events, carousel, and messages is now unified in the Leadership Portal (ICENV MEAL).'}
          </p>
        </div>

        <a
          href={MEAL_ADMIN_URL}
          className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 rounded-xl bg-[#0c3945] hover:bg-[#164f5e] text-white text-sm font-semibold transition-colors"
        >
          <span>
            {language === 'pt'
              ? 'Acessar meal.icenvsp.com.br'
              : 'Open meal.icenvsp.com.br'}
          </span>
          <ExternalLink className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}
