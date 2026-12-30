import { useState, useMemo } from 'react';
import { 
  Calendar, MapPin, Clock, BookOpen, Heart, 
  Coins, Building2, Download, ExternalLink, ChevronRight,
  ShieldCheck, MessageSquare, Compass, Sparkles
} from 'lucide-react';
import { Language, ActiveTab } from '../types';
import { DICTIONARY, SERMONARIO_2026 } from '../data';
import DenominationLogo from './DenominationLogo';
// @ts-ignore
import churchFrontImg from '../assets/images/fachada-home.jpg';
import selo1912 from '../assets/icenv-selo-circular-1912-colorido.png';

interface HomeViewProps {
  language: Language;
  onChangeTab: (tab: ActiveTab, subTab?: string) => void;
}

export default function HomeView({ language, onChangeTab }: HomeViewProps) {
  const dict = DICTIONARY[language];
  const [selectedQuarter, setSelectedQuarter] = useState<'todos' | 'mateus' | 'advento'>('todos');

  // Next upcoming sermonario entries from canonical schedule
  const nextSermons = useMemo(() => {
    return SERMONARIO_2026.slice(0, 4);
  }, []);

  return (
    <div id="home-view" className="bg-[#f8fafb] text-[#515252] font-sans antialiased selection:bg-[#2a8182] selection:text-white">
      
      {/* ========================================================================= */}
      {/* 1. HERO SECTION: Monumental, Architectural & Grounded in 1912 History     */}
      {/* ========================================================================= */}
      <header className="relative min-h-[90vh] lg:min-h-[92vh] flex flex-col justify-between overflow-hidden bg-[#0c3945] text-white">
        {/* Background Historical Facade with Atmospheric Grade */}
        <div 
          className="absolute inset-0 bg-cover bg-center mix-blend-luminosity opacity-25 scale-105 transition-transform duration-1000 ease-out"
          style={{ backgroundImage: `url(${churchFrontImg})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0c3945] via-[#0c3945]/80 to-[#0c3945]/60" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-[#2a8182]/20 via-transparent to-transparent pointer-events-none" />

        {/* Top spacer for navbar harmony */}
        <div className="pt-24 sm:pt-28" />

        {/* Main Hero Container */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 relative z-10 w-full">
          <div className="max-w-3xl space-y-8">
            
            {/* Heritage Eyebrow & Denominational Unity */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono font-semibold bg-white/10 text-[#bbd2d0] border border-white/15 backdrop-blur-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2a8182]" />
                {language === 'pt' ? 'Primeira Igreja Evangélica da Zona Norte de SP • Desde 1912' : 'Earliest Evangelical Witness in Northern São Paulo • Since 1912'}
              </span>
              <div className="hidden sm:inline-flex items-center px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-xs">
                <DenominationLogo theme="dark" className="h-3.5" />
              </div>
            </div>

            {/* Canonical Headline */}
            <div className="space-y-4">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-white font-bold tracking-tight leading-[1.12]">
                Firmados no Evangelho, <br />
                <span className="italic font-normal text-[#bbd2d0]">intencionais no discipulado,</span> <br />
                frutíferos na missão.
              </h1>
              <p className="text-[#edf3f5] text-base sm:text-lg lg:text-xl font-normal leading-relaxed max-w-2xl font-sans">
                {language === 'pt'
                  ? 'Uma igreja histórica de tradição reformada, pregação expositiva e coração acolhedor no bairro de Santana / Mandaqui.'
                  : 'A historic reformed congregation dedicated to faithful biblical exposition, solemn liturgy, and Christian hospitality in northern São Paulo.'}
              </p>
            </div>

            {/* Direct Intentional CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => onChangeTab('cultos')}
                className="px-6 sm:px-7 py-3.5 rounded-xl font-semibold text-sm bg-[#2a8182] hover:bg-[#236e6f] text-white shadow-lg shadow-[#0c3945]/40 transition-all duration-200 cursor-pointer"
              >
                {dict.heroBtnVisit}
              </button>
              
              <a
                href="/docs/sermonario2026.pdf"
                target="_blank"
                rel="noopener noreferrer"
                download="sermonario2026_icenv.pdf"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-white/10 hover:bg-white/15 text-white border border-white/20 backdrop-blur-xs transition-all duration-200"
              >
                <Download className="h-4 w-4 text-[#bbd2d0]" />
                <span>{language === 'pt' ? 'Sermonário 2026 (PDF)' : '2026 Pulpit Booklet (PDF)'}</span>
              </a>
            </div>

          </div>
        </div>

        {/* Atmospheric Dock: Authoritative Schedule Banner */}
        <div className="w-full bg-[#08262e] border-t border-white/10 relative z-20 py-4 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs font-sans text-gray-300">
            <div className="flex flex-wrap items-center gap-6 sm:gap-8">
              <div className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-[#2a8182]" />
                <span className="font-semibold text-white">{language === 'pt' ? 'Culto Solene:' : 'Main Worship:'}</span>
                <span>{language === 'pt' ? 'Domingo às 18h00' : 'Sunday at 6:00 PM'}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-[#bbd2d0]" />
                <span className="font-semibold text-white">{language === 'pt' ? 'Escola Bíblica (EBD):' : 'Sunday School:'}</span>
                <span>{language === 'pt' ? 'Domingo às 9h30' : 'Sunday at 9:30 AM'}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-gray-400" />
                <span className="font-semibold text-white">{language === 'pt' ? 'Oração & Estudo:' : 'Prayer & Study:'}</span>
                <span>{language === 'pt' ? 'Terça-feira às 20h00' : 'Tuesday at 8:00 PM'}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-gray-300">
              <MapPin className="h-4 w-4 text-[#2a8182] shrink-0" />
              <span>Rua Luiz Antônio dos Santos, 54 — Santana / Mandaqui</span>
            </div>
          </div>
        </div>
      </header>

      {/* ========================================================================= */}
      {/* 2. WEEKLY GATHERINGS: Structured Liturgical Architecture                  */}
      {/* ========================================================================= */}
      <section id="weekly-gatherings" className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="max-w-3xl mb-14 space-y-3">
          <p className="text-xs font-mono font-semibold uppercase text-[#2a8182] tracking-wider">
            {language === 'pt' ? 'A Vida no Templo' : 'Life in the Sanctuary'}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl text-[#0c3945] font-bold tracking-tight">
            Nossos Encontros Regulares
          </h2>
          <p className="text-base text-[#515252] leading-relaxed font-sans">
            {language === 'pt'
              ? 'A vida comunitária da ICENV se desenvolve através da adoração reverente a Deus, da formação doutrinária contínua e da comunhão fraterna.'
              : 'Our congregational life centers upon reverent biblical worship, ongoing doctrinal discipleship, and brotherly fellowship.'}
          </p>
        </div>

        {/* Asymmetric Liturgical Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Main Service Highlight (Domingo 18h00) */}
          <div className="lg:col-span-7 bg-[#0c3945] text-white rounded-3xl p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden shadow-xl border border-[#2a8182]/30">
            <div className="absolute top-0 right-0 w-80 h-80 bg-[#2a8182]/15 rounded-full blur-3xl pointer-events-none" />
            
            <div className="space-y-6 relative z-10">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-md text-xs font-mono font-bold bg-[#2a8182] text-white uppercase tracking-wider">
                  {language === 'pt' ? 'Culto Principal' : 'Primary Gathering'}
                </span>
                <span className="text-sm font-mono text-[#bbd2d0]">Domingo • 18h00</span>
              </div>

              <div className="space-y-3">
                <h3 className="font-display text-2xl sm:text-3xl text-white font-bold leading-snug">
                  Culto Solene de Adoração
                </h3>
                <p className="text-gray-200 text-sm sm:text-base leading-relaxed font-sans">
                  {language === 'pt'
                    ? 'Momento central da congregação. Uma liturgia solene, alegre e reverente com orações pastorais, cânticos congregacionais maduros ao som do órgão e piano, e pregação bíblica expositiva versículo por versículo.'
                    : 'The heart of our week. A reverent and solemn liturgy featuring pastoral prayer, theocentric sacred hymns, and faithful expository preaching through the Scriptures.'}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-gray-300">
                <div className="flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-[#bbd2d0]" />
                  <span>{language === 'pt' ? 'Pregação Expositiva Fiel' : 'Verse-by-Verse Preaching'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Heart className="h-4 w-4 text-[#bbd2d0]" />
                  <span>{language === 'pt' ? 'Ceia do Senhor Regular' : 'Regular Lord\'s Supper'}</span>
                </div>
              </div>
            </div>

            <div className="pt-8 mt-6 relative z-10 flex items-center justify-between">
              <button
                onClick={() => onChangeTab('cultos')}
                className="text-xs font-semibold text-[#bbd2d0] hover:text-white transition-colors cursor-pointer"
              >
                {language === 'pt' ? 'Mais informações sobre os cultos' : 'Learn more about services'}
              </button>
              <button
                onClick={() => onChangeTab('contato')}
                className="px-5 py-2.5 rounded-xl bg-white text-[#0c3945] hover:bg-gray-100 font-semibold text-xs transition-colors shadow-sm cursor-pointer"
              >
                {language === 'pt' ? 'Planejar Visita' : 'Plan a Visit'}
              </button>
            </div>
          </div>

          {/* Secondary Stack (EBD & Oração) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            
            {/* EBD Card */}
            <div className="bg-white rounded-3xl p-7 border border-[#e2ecf0] shadow-sm hover:border-[#2a8182]/50 transition-colors flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-semibold text-[#2a8182] uppercase tracking-wider">
                    {language === 'pt' ? 'Educação Bíblica' : 'Christian Education'}
                  </span>
                  <span className="text-xs font-mono text-gray-500">Domingo • 9h30</span>
                </div>
                <h4 className="font-display text-xl text-[#0c3945] font-bold">
                  Escola Bíblica Dominical (EBD)
                </h4>
                <p className="text-xs sm:text-sm text-[#515252] leading-relaxed">
                  {language === 'pt'
                    ? 'Classes bíblicas estruturadas para crianças, adolescentes, jovens e adultos, capacitando a igreja na sã doutrina e na teologia bíblica reformada.'
                    : 'Systematic classes designed for every age group, grounding members and families in sound doctrine and practical theology.'}
                </p>
              </div>

              <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs">
                <span className="text-gray-500">{language === 'pt' ? 'Salas Climatizadas & Salão Sylvia Brown' : 'Air-Conditioned Rooms'}</span>
                <button
                  onClick={() => onChangeTab('sobre', 'ebd')}
                  className="font-semibold text-[#2a8182] hover:text-[#0c3945] cursor-pointer"
                >
                  {language === 'pt' ? 'Ver Classes' : 'View Classes'}
                </button>
              </div>
            </div>

            {/* Prayer Meeting Card */}
            <div className="bg-white rounded-3xl p-7 border border-[#e2ecf0] shadow-sm hover:border-[#2a8182]/50 transition-colors flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-semibold text-[#2a8182] uppercase tracking-wider">
                    {language === 'pt' ? 'Intercessão & Estudo' : 'Prayer & Study'}
                  </span>
                  <span className="text-xs font-mono text-gray-500">Terça-feira • 20h00</span>
                </div>
                <h4 className="font-display text-xl text-[#0c3945] font-bold">
                  Reunião de Oração e Estudo Bíblico
                </h4>
                <p className="text-xs sm:text-sm text-[#515252] leading-relaxed">
                  {language === 'pt'
                    ? 'Uma pausa congregacional no meio da semana para orar pelos enfermos, pela expansão da missão e pelas famílias, com estudo bíblico contínuo.'
                    : 'Mid-week gathering dedicated to heartfelt intercessory prayer, pastoral care, and in-depth study of the Scriptures.'}
                </p>
              </div>

              <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs">
                <span className="text-gray-500">{language === 'pt' ? 'Templo Principal' : 'Main Sanctuary'}</span>
                <button
                  onClick={() => onChangeTab('contato')}
                  className="font-semibold text-[#2a8182] hover:text-[#0c3945] cursor-pointer"
                >
                  {language === 'pt' ? 'Enviar Pedido de Oração' : 'Send Prayer Request'}
                </button>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. SERMONÁRIO 2026: Expository Focus on Matthew & Advent Series           */}
      {/* ========================================================================= */}
      <section id="sermonario-preview" className="py-20 bg-[#edf3f5] border-y border-[#d6e3e8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs font-mono font-semibold uppercase text-[#2a8182] tracking-wider">
                {language === 'pt' ? 'Escala Litúrgica Oficial' : 'Official Liturgical Calendar'}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl text-[#0c3945] font-bold tracking-tight">
                Sermonário Oficial 2026
              </h2>
              <p className="text-sm sm:text-base text-[#515252] leading-relaxed font-sans">
                {language === 'pt'
                  ? 'Acompanhe a sequência de estudos bíblicos expositivos ministrados aos domingos. Planejamento pastoral estruturado versículo por versículo.'
                  : 'Follow our systematic verse-by-verse Sunday preaching schedule through the Gospel of Matthew and the seasonal Advent series.'}
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <a
                href="/docs/sermonario2026.pdf"
                target="_blank"
                rel="noopener noreferrer"
                download="sermonario2026_icenv.pdf"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0c3945] hover:bg-[#2a8182] text-white text-xs font-semibold shadow-md transition-colors"
              >
                <Download className="h-4 w-4" />
                <span>{language === 'pt' ? 'Baixar Livreto Completo (PDF)' : 'Download Full Booklet (PDF)'}</span>
              </a>
              <button
                onClick={() => onChangeTab('sermoes')}
                className="px-5 py-3 rounded-xl bg-white hover:bg-gray-100 text-[#0c3945] border border-gray-200 text-xs font-semibold transition-colors cursor-pointer"
              >
                {language === 'pt' ? 'Ver Escala Completa' : 'View Full Schedule'}
              </button>
            </div>
          </div>

          {/* Expository Schedule Preview Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {nextSermons.map((entry) => (
              <div 
                key={entry.id}
                className="bg-white rounded-2xl p-6 border border-[#d6e3e8] shadow-xs flex flex-col justify-between space-y-4 hover:border-[#2a8182] transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-md bg-[#edf3f5] text-[#0c3945]">
                      {entry.dia} de {entry.mesNome[language]}
                    </span>
                    <span className="text-[10px] font-mono uppercase text-gray-400">2026</span>
                  </div>

                  <div className="space-y-1">
                    <span className="text-xs font-mono font-semibold text-[#2a8182] block">
                      {entry.textoBiblico}
                    </span>
                    <h4 className="font-display font-bold text-base text-[#0c3945] leading-snug line-clamp-2">
                      {entry.tituloTema?.[language] || entry.serie[language]}
                    </h4>
                  </div>
                </div>

                <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-500 font-sans">
                  <span className="truncate">{entry.serie[language]}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Social Streaming Note */}
          <div className="mt-8 p-4 rounded-2xl bg-white border border-[#d6e3e8] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-lg bg-[#2a8182]/10 text-[#2a8182] flex items-center justify-center shrink-0">
                <Sparkles className="h-4 w-4" />
              </div>
              <p className="text-[#515252]">
                {language === 'pt'
                  ? 'Transmissões ao vivo e pequenos trechos das pregações são divulgados no Instagram oficial da igreja.'
                  : 'Live streams and sermon highlights are shared weekly via our official Instagram profile.'}
              </p>
            </div>
            <a
              href="https://www.instagram.com/icenovavidasp/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-[#2a8182] hover:text-[#0c3945] shrink-0"
            >
              <span>@icenovavidasp</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. PASTORAL ESSAY: Editorial Greeting by Pastor Vinicius Araújo Ferreira  */}
      {/* ========================================================================= */}
      <section id="pastor-essay" className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Historical Seal / Context Visual */}
          <div className="lg:col-span-5 flex flex-col items-center sm:items-start text-center sm:text-left space-y-6">
            <div className="relative">
              <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-full bg-white p-3 shadow-lg border border-[#e2ecf0] flex items-center justify-center">
                <img 
                  src={selo1912} 
                  alt="Selo Histórico ICENV Desde 1912" 
                  className="w-full h-full object-contain"
                />
              </div>
            </div>

            <div className="space-y-2">
              <span className="font-mono text-xs uppercase tracking-wider text-[#2a8182] font-semibold block">
                {language === 'pt' ? 'Raízes Centenárias' : 'Centennial Roots'}
              </span>
              <h3 className="font-display text-2xl text-[#0c3945] font-bold">
                Mais de 112 Anos de Proclamação Fiel
              </h3>
              <p className="text-xs sm:text-sm text-[#515252] leading-relaxed">
                {language === 'pt'
                  ? 'Uma história preservada sob a fidelidade de Deus e conectada à denominação da Igreja Cristã Evangélica do Brasil (ICEB).'
                  : 'A heritage preserved under God\'s faithfulness, affiliated with the Evangelical Christian Church of Brazil (ICEB).'}
              </p>
            </div>
          </div>

          {/* Pastoral Letter */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-12 border border-[#e2ecf0] shadow-sm space-y-6">
            <div className="space-y-2 border-b border-gray-100 pb-5">
              <span className="text-xs font-mono font-semibold uppercase text-[#2a8182] tracking-wider block">
                {dict.pastorTitle}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl text-[#0c3945] font-bold leading-tight">
                {dict.pastorGreeting}
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-[#515252] leading-relaxed font-sans">
              <p>{dict.pastorText1}</p>
              <p>{dict.pastorText2}</p>
            </div>

            <div className="pt-6 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h4 className="font-display font-bold text-lg text-[#0c3945]">
                  {dict.pastorSignature}
                </h4>
                <p className="text-xs font-mono text-[#2a8182] font-semibold">
                  {dict.pastorRole} • ICE Nova Vida
                </p>
              </div>

              <button
                onClick={() => onChangeTab('sobre', 'lideranca')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0c3945] hover:text-[#2a8182] transition-colors cursor-pointer self-start sm:self-auto"
              >
                <span>{language === 'pt' ? 'Conhecer a liderança completa' : 'View leadership roster'}</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. AUTHENTIC COMMUNITY MINISTRIES: Corpo & Alma, Stewardship & Facilities  */}
      {/* ========================================================================= */}
      <section id="community-ministries" className="py-20 bg-white border-t border-[#e2ecf0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mb-14 space-y-3">
            <span className="text-xs font-mono font-semibold uppercase text-[#2a8182] tracking-wider">
              {language === 'pt' ? 'Frentes de Atuação' : 'Active Ministries'}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl text-[#0c3945] font-bold tracking-tight">
              A Fé em Obras no Dia a Dia
            </h2>
            <p className="text-sm sm:text-base text-[#515252] leading-relaxed font-sans">
              {language === 'pt'
                ? 'Conheça as iniciativas práticas que refletem nossa vocação cristã de misericórdia, discipulado bíblico e comunhão comunitária.'
                : 'Explore authentic initiatives reflecting our Christian vocation of mercy, biblical stewardship, and brotherly fellowship.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Ministry 1: Ação Social Corpo & Alma */}
            <div className="bg-[#f8fafb] rounded-3xl p-8 border border-[#e2ecf0] flex flex-col justify-between space-y-6 hover:border-[#2a8182] transition-colors">
              <div className="space-y-4">
                <div className="h-12 w-12 rounded-2xl bg-[#0c3945]/10 text-[#0c3945] flex items-center justify-center">
                  <Heart className="h-6 w-6 text-[#2a8182]" />
                </div>
                <h3 className="font-display text-xl text-[#0c3945] font-bold leading-snug">
                  Ação Social "Corpo & Alma"
                </h3>
                <p className="text-xs sm:text-sm text-[#515252] leading-relaxed">
                  {language === 'pt'
                    ? 'Iniciativa contínua de amparo comunitário através do fornecimento sistemático de cestas de alimentos, socorro a famílias em vulnerabilidade e acompanhamento pastoral.'
                    : 'Ongoing benevolence program providing regular food baskets, spiritual care, and compassionate community relief to local families in need.'}
                </p>
              </div>

              <div className="pt-4 border-t border-gray-200 text-xs">
                <span className="text-gray-500 block mb-2">{language === 'pt' ? 'Como participar ou apoiar:' : 'How to participate:'}</span>
                <button
                  onClick={() => onChangeTab('contato')}
                  className="font-semibold text-[#2a8182] hover:text-[#0c3945] cursor-pointer"
                >
                  {language === 'pt' ? 'Doações e Apoio Comunitário' : 'Donations & Support'}
                </button>
              </div>
            </div>

            {/* Ministry 2: Formação Financeira Bíblica */}
            <div className="bg-[#f8fafb] rounded-3xl p-8 border border-[#e2ecf0] flex flex-col justify-between space-y-6 hover:border-[#2a8182] transition-colors">
              <div className="space-y-4">
                <div className="h-12 w-12 rounded-2xl bg-[#0c3945]/10 text-[#0c3945] flex items-center justify-center">
                  <Coins className="h-6 w-6 text-[#2a8182]" />
                </div>
                <h3 className="font-display text-xl text-[#0c3945] font-bold leading-snug">
                  Gestão Financeira Bíblica
                </h3>
                <p className="text-xs sm:text-sm text-[#515252] leading-relaxed">
                  {language === 'pt'
                    ? 'Treinamento modular em mordomia cristã estruturado em 3 temas: 1. Dinheiro x Bíblia (mordomia); 2. Dinheiro x Consumo (consciência); 3. Dinheiro x Planejamento (orçamento e poupança).'
                    : 'Structured stewardship curriculum covering biblical money management, conscious consumerism, and responsible family budgeting under Christian principles.'}
                </p>
              </div>

              <div className="pt-4 border-t border-gray-200 text-xs">
                <span className="text-gray-500 block mb-2">{language === 'pt' ? 'Formato:' : 'Format:'}</span>
                <span className="font-mono text-xs text-[#0c3945] font-medium">{language === 'pt' ? 'Módulos Periódicos na EBD' : 'Periodic Modules in EBD'}</span>
              </div>
            </div>

            {/* Ministry 3: Salão Sylvia Brown Fernandes */}
            <div className="bg-[#f8fafb] rounded-3xl p-8 border border-[#e2ecf0] flex flex-col justify-between space-y-6 hover:border-[#2a8182] transition-colors">
              <div className="space-y-4">
                <div className="h-12 w-12 rounded-2xl bg-[#0c3945]/10 text-[#0c3945] flex items-center justify-center">
                  <Building2 className="h-6 w-6 text-[#2a8182]" />
                </div>
                <h3 className="font-display text-xl text-[#0c3945] font-bold leading-snug">
                  Salão Sylvia Brown Fernandes
                </h3>
                <p className="text-xs sm:text-sm text-[#515252] leading-relaxed">
                  {language === 'pt'
                    ? 'Espaço social e comunitário do complexo da ICENV dedicado ao café de comunhão pós-culto, reuniões fraternas, estudos em grupo e recepção aos visitantes.'
                    : 'The church campus fellowship hall dedicated to post-service coffee, community meetings, small group workshops, and welcoming newcomers.'}
                </p>
              </div>

              <div className="pt-4 border-t border-gray-200 text-xs">
                <span className="text-gray-500 block mb-2">{language === 'pt' ? 'Localização:' : 'Location:'}</span>
                <span className="font-mono text-xs text-[#0c3945] font-medium">{language === 'pt' ? 'Anexo do Templo Sede' : 'Church Campus Annex'}</span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. FIRST-TIME VISITOR GUIDE: Quiet, Practical Hospitality                 */}
      {/* ========================================================================= */}
      <section id="visitor-guide" className="py-20 lg:py-24 bg-[#0c3945] text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-4 mb-14">
            <span className="text-xs font-mono font-semibold uppercase text-[#bbd2d0] tracking-wider">
              {language === 'pt' ? 'Primeira Vez Conosco?' : 'First Time Visiting?'}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl text-white font-bold tracking-tight">
              O Que Esperar ao Visitar a ICENV
            </h2>
            <p className="text-sm sm:text-base text-[#edf3f5] leading-relaxed font-sans">
              {language === 'pt'
                ? 'Sabemos que visitar uma igreja pela primeira vez pode gerar dúvidas. Preparamos estas orientações simples para que sua experiência seja serena e acolhedora.'
                : 'Visiting a church for the first time should feel comfortable and clear. Here is practical guidance to help you plan your Sunday visit.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-3">
              <span className="h-8 w-8 rounded-lg bg-[#2a8182] text-white flex items-center justify-center font-mono font-bold text-xs">
                1
              </span>
              <h4 className="font-display font-bold text-lg text-white">
                Como Chegar
              </h4>
              <p className="text-xs text-gray-300 leading-relaxed font-sans">
                {language === 'pt'
                  ? 'Ficamos na Rua Luiz Antônio dos Santos, 54, no bairro de Santana / Mandaqui, com acesso rápido pelas principais vias da Zona Norte.'
                  : 'Located on Rua Luiz Antônio dos Santos, 54, in northern São Paulo, easily accessible via major avenues.'}
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-3">
              <span className="h-8 w-8 rounded-lg bg-[#2a8182] text-white flex items-center justify-center font-mono font-bold text-xs">
                2
              </span>
              <h4 className="font-display font-bold text-lg text-white">
                Recepção e Acolhimento
              </h4>
              <p className="text-xs text-gray-300 leading-relaxed font-sans">
                {language === 'pt'
                  ? 'Você será recebido cordialmente por nossos diáconos e membros na entrada, sem exposições públicas desconfortáveis durante o culto.'
                  : 'You will be warmly greeted at the door by our diaconate, without awkward public callouts during service.'}
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-3">
              <span className="h-8 w-8 rounded-lg bg-[#2a8182] text-white flex items-center justify-center font-mono font-bold text-xs">
                3
              </span>
              <h4 className="font-display font-bold text-lg text-white">
                Cuidado com Crianças
              </h4>
              <p className="text-xs text-gray-300 leading-relaxed font-sans">
                {language === 'pt'
                  ? 'Na EBD (9h30) e nos cultos, temos salas seguras e voluntários capacitados para o ensino bíblico adequado às crianças.'
                  : 'During Sunday School (9:30 AM) and worship, we offer safe classrooms with prepared teachers for children.'}
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-3">
              <span className="h-8 w-8 rounded-lg bg-[#2a8182] text-white flex items-center justify-center font-mono font-bold text-xs">
                4
              </span>
              <h4 className="font-display font-bold text-lg text-white">
                Café e Comunhão
              </h4>
              <p className="text-xs text-gray-300 leading-relaxed font-sans">
                {language === 'pt'
                  ? 'Após o culto, compartilhamos momentos no Salão Sylvia Brown para conversar e nos conhecermos com calma.'
                  : 'After services, join us in the Sylvia Brown Hall for friendly conversation and community connection.'}
              </p>
            </div>

          </div>

          <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs text-gray-300">
              {language === 'pt' ? 'Deseja tirar alguma dúvida antes de nos visitar?' : 'Have any questions before coming?'}
            </span>
            <button
              onClick={() => onChangeTab('contato')}
              className="px-6 py-3 rounded-xl bg-white text-[#0c3945] hover:bg-gray-100 font-semibold text-xs transition-colors cursor-pointer"
            >
              {language === 'pt' ? 'Falar com a Secretaria ou Pastoral' : 'Contact Church Pastoral Team'}
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
