import { useState, useEffect } from 'react';
import { AlertCircle, X, ExternalLink } from 'lucide-react';
import { Language } from '../types';

interface StagingBannerProps {
  language?: Language;
}

export default function StagingBanner({ language = 'pt' }: StagingBannerProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const hostname = window.location.hostname;
      const isStaging =
        hostname.includes('hostingersite.com') ||
        hostname.includes('localhost') ||
        hostname.includes('127.0.0.1') ||
        hostname.includes('dev');
      
      const dismissed = sessionStorage.getItem('icenv_staging_banner_dismissed');
      if (isStaging && dismissed !== 'true') {
        setIsVisible(true);
      }
    }
  }, []);

  const handleDismiss = () => {
    setIsVisible(false);
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('icenv_staging_banner_dismissed', 'true');
    }
  };

  if (!isVisible) return null;

  return (
    <aside aria-label="Aviso de Homologação" className="bg-[#0c3945] text-white border-b border-[#2a8182]/50 text-xs py-2 px-4 sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center justify-center px-2 py-0.5 rounded text-[10px] font-bold font-mono uppercase bg-[#2a8182] text-white tracking-wider">
            {language === 'pt' ? 'Homologação' : 'Staging'}
          </span>
          <p className="text-gray-200">
            {language === 'pt' ? (
              <>
                <strong className="text-white font-medium">Ambiente Provisório:</strong> Versão oficial 2026 com dados canônicos em validação pela liderança da ICENV.
              </>
            ) : (
              <>
                <strong className="text-white font-medium">Staging Environment:</strong> 2026 canonical release candidate undergoing executive leadership audit.
              </>
            )}
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="https://icenvsp.com.br"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1 text-[#bbd2d0] hover:text-white transition-colors underline underline-offset-2"
          >
            <span>{language === 'pt' ? 'Site Atual em Produção' : 'Live Production Site'}</span>
            <ExternalLink className="h-3 w-3" />
          </a>
          <button
            onClick={handleDismiss}
            aria-label={language === 'pt' ? 'Fechar aviso' : 'Dismiss notice'}
            className="p-1 rounded hover:bg-white/10 text-gray-300 hover:text-white transition-colors cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </aside>
  );
}
