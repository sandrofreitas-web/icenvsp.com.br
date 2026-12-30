import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard, Calendar, Video, Clock, Plus, LogOut,
  CheckCircle, AlertTriangle, RefreshCw, Layers, Inbox
} from 'lucide-react';
import { Language, Sermon, ChurchEvent, CarouselSlide, ContactMessage, MessageStatus } from '../types';
import {
  supabase,
  isSupabaseConfigured,
  getSermons,
  saveSermon,
  deleteSermon,
  getEvents,
  saveEvent,
  deleteEvent,
  getWeeklySchedules,
  saveWeeklySchedule,
  deleteWeeklySchedule,
  WeeklySchedule,
  getCarouselSlides,
  saveCarouselSlide,
  deleteCarouselSlide,
  uploadImage,
  getMessages,
  updateMessageStatus,
  deleteMessage
} from '../lib/supabase';
import AdminSetupView from './admin/AdminSetupView';
import AdminLoginView from './admin/AdminLoginView';
import SermonsTab from './admin/SermonsTab';
import EventsTab from './admin/EventsTab';
import SchedulesTab from './admin/SchedulesTab';
import CarouselTab from './admin/CarouselTab';
import MessagesTab, { MessageFilter } from './admin/MessagesTab';

interface AdminViewProps {
  language: Language;
}

type AdminSubTab = 'sermons' | 'events' | 'schedules' | 'carousel' | 'messages';

export default function AdminView({ language }: AdminViewProps) {
  void language;

  // Session & Auth state
  const [session, setSession] = useState<any>(null);
  const [loadingSession, setLoadingSession] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  // Active Admin Sub-Tab
  const [subTab, setSubTab] = useState<AdminSubTab>('sermons');

  // Database Data States
  const [sermons, setSermons] = useState<Sermon[]>([]);
  const [events, setEvents] = useState<ChurchEvent[]>([]);
  const [schedules, setSchedules] = useState<WeeklySchedule[]>([]);
  const [carouselSlides, setCarouselSlides] = useState<CarouselSlide[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  // Messages specific state
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);
  const [messageFilter, setMessageFilter] = useState<MessageFilter>('all');
  const [messageNotes, setMessageNotes] = useState<string>('');

  // Editing/Creating Modals States
  const [activeModal, setActiveModal] = useState<'sermon' | 'event' | 'schedule' | 'carousel' | null>(null);
  const [editSermon, setEditSermon] = useState<Partial<Sermon> | null>(null);
  const [editEvent, setEditEvent] = useState<Partial<ChurchEvent> | null>(null);
  const [editSchedule, setEditSchedule] = useState<Partial<WeeklySchedule> | null>(null);
  const [editCarousel, setEditCarousel] = useState<Partial<CarouselSlide> | null>(null);

  // Status message state
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  // Image Uploading States
  const [uploadingSermonImage, setUploadingSermonImage] = useState(false);
  const [uploadingEventImage, setUploadingEventImage] = useState(false);
  const [uploadingCarouselImage, setUploadingCarouselImage] = useState(false);

  const triggerToast = (type: 'success' | 'error', text: string) => {
    setStatusMessage({ type, text });
    setTimeout(() => setStatusMessage(null), 4500);
  };

  // Image Upload Handlers
  const handleSermonImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingSermonImage(true);
    try {
      const url = await uploadImage(file, 'sermons');
      setEditSermon((prev) => ({ ...prev, image: url }));
      triggerToast('success', 'Imagem da capa carregada com sucesso!');
    } catch (err: any) {
      console.error(err);
      triggerToast('error', `Falha no upload: ${err.message || err}`);
    } finally {
      setUploadingSermonImage(false);
    }
  };

  const handleEventImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingEventImage(true);
    try {
      const url = await uploadImage(file, 'events');
      setEditEvent((prev) => ({ ...prev, image: url }));
      triggerToast('success', 'Imagem de divulgação carregada com sucesso!');
    } catch (err: any) {
      console.error(err);
      triggerToast('error', `Falha no upload: ${err.message || err}`);
    } finally {
      setUploadingEventImage(false);
    }
  };

  const handleCarouselImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingCarouselImage(true);
    try {
      const url = await uploadImage(file, 'carousel');
      setEditCarousel((prev) => ({ ...prev, image: url }));
      triggerToast('success', 'Imagem do banner carregada com sucesso!');
    } catch (err: any) {
      console.error(err);
      triggerToast('error', `Falha no upload: ${err.message || err}`);
    } finally {
      setUploadingCarouselImage(false);
    }
  };

  // Load Auth Session
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setLoadingSession(false);
      return;
    }

    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoadingSession(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  // Fetch Database tables when authenticated or subtab changes
  useEffect(() => {
    if (session) {
      fetchCurrentTab();
      getMessages().then(setMessages).catch(() => {});
    }
  }, [session, subTab]);

  const fetchCurrentTab = async () => {
    setLoadingData(true);
    try {
      if (subTab === 'sermons') setSermons(await getSermons());
      else if (subTab === 'events') setEvents(await getEvents());
      else if (subTab === 'schedules') setSchedules(await getWeeklySchedules());
      else if (subTab === 'carousel') setCarouselSlides(await getCarouselSlides());
      else if (subTab === 'messages') setMessages(await getMessages());
    } catch (err: any) {
      console.error(err);
      triggerToast('error', 'Erro ao buscar dados do Supabase. Verifique a tabela e RLS.');
    } finally {
      setLoadingData(false);
    }
  };

  // Auth handlers
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setAuthLoading(true);
    setAuthError(null);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      setSession(data.session);
      triggerToast('success', 'Conectado com sucesso!');
    } catch (err: any) {
      console.error(err);
      setAuthError(err.message || 'Erro de autenticação. Verifique os dados.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    if (!supabase) return;
    try {
      await supabase.auth.signOut();
      setSession(null);
      triggerToast('success', 'Sessão encerrada.');
    } catch (err) {
      console.error(err);
    }
  };

  // Message handlers
  const handleOpenMessageModal = async (msg: ContactMessage) => {
    setSelectedMessage(msg);
    setMessageNotes(msg.notes || '');
    if (msg.status === 'unread') {
      try {
        await updateMessageStatus(msg.id, 'read');
        setMessages((prev) => prev.map((m) => (m.id === msg.id ? { ...m, status: 'read' } : m)));
      } catch (err) {
        console.warn('Failed to auto-update unread status:', err);
      }
    }
  };

  const handleUpdateMessageStatus = async (id: string, newStatus: MessageStatus, notesToSave?: string) => {
    setActionLoading(`status_${id}`);
    try {
      const finalNotes = notesToSave !== undefined ? notesToSave : messageNotes;
      await updateMessageStatus(id, newStatus, finalNotes);
      setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, status: newStatus, notes: finalNotes } : m)));
      if (selectedMessage && selectedMessage.id === id) {
        setSelectedMessage((prev) => prev ? { ...prev, status: newStatus, notes: finalNotes } : null);
      }
      triggerToast('success', `Status da mensagem atualizado para "${newStatus}".`);
    } catch (err: any) {
      console.error(err);
      triggerToast('error', `Falha ao atualizar status: ${err.message || err}`);
    } finally {
      setActionLoading(null);
    }
  };

  const handleDeleteMessage = async (id: string) => {
    if (!window.confirm('Tem certeza que deseja excluir permanentemente esta mensagem?')) return;
    setActionLoading(`delete_msg_${id}`);
    try {
      await deleteMessage(id);
      setMessages((prev) => prev.filter((m) => m.id !== id));
      if (selectedMessage && selectedMessage.id === id) setSelectedMessage(null);
      triggerToast('success', 'Mensagem excluída.');
    } catch (err: any) {
      console.error(err);
      triggerToast('error', `Falha ao excluir: ${err.message || err}`);
    } finally {
      setActionLoading(null);
    }
  };

  // Sermon handlers
  const handleOpenSermonModal = (sermon: Sermon | null = null) => {
    setEditSermon(sermon ? { ...sermon } : {
      title: { pt: '', en: '' },
      series: { pt: '', en: '' },
      preacher: { pt: '', en: '' },
      date: new Date().toISOString().split('T')[0],
      theme: { pt: '', en: '' },
      duration: '',
      videoUrl: '',
      image: 'https://images.unsplash.com/photo-1504052434569-70ad58565b90?auto=format&fit=crop&w=600&q=80',
      verse: ''
    });
    setActiveModal('sermon');
  };

  const handleSaveSermon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editSermon || !editSermon.title?.pt || !editSermon.series?.pt || !editSermon.preacher?.pt) {
      triggerToast('error', 'Preencha os campos obrigatórios (Título, Série e Pregador em Português).');
      return;
    }
    setActionLoading('save_sermon');
    try {
      if (await saveSermon(editSermon as Sermon)) {
        triggerToast('success', 'Sermão salvo com sucesso no banco de dados!');
        setActiveModal(null);
        setEditSermon(null);
        fetchCurrentTab();
      }
    } catch (err: any) {
      console.error(err);
      triggerToast('error', `Falha ao salvar: ${err.message || err}`);
    } finally {
      setActionLoading(null);
    }
  };

  const handleDeleteSermon = async (id: string) => {
    if (!window.confirm('Tem certeza que deseja excluir permanentemente este sermão?')) return;
    setActionLoading(`delete_${id}`);
    try {
      await deleteSermon(id);
      triggerToast('success', 'Sermão excluído.');
      fetchCurrentTab();
    } catch (err: any) {
      console.error(err);
      triggerToast('error', `Falha ao excluir: ${err.message || err}`);
    } finally {
      setActionLoading(null);
    }
  };

  // Event handlers
  const handleOpenEventModal = (event: ChurchEvent | null = null) => {
    setEditEvent(event ? { ...event } : {
      day: '',
      month: { pt: '', en: '' },
      year: String(new Date().getFullYear()),
      title: { pt: '', en: '' },
      description: { pt: '', en: '' },
      time: '',
      location: { pt: '', en: '' },
      category: 'proximos',
      image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=600&q=80'
    });
    setActiveModal('event');
  };

  const handleSaveEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editEvent || !editEvent.title?.pt || !editEvent.day || !editEvent.month?.pt || !editEvent.time || !editEvent.location?.pt) {
      triggerToast('error', 'Preencha os campos obrigatórios (Dia, Mês, Título, Hora e Local em Português).');
      return;
    }
    setActionLoading('save_event');
    try {
      if (await saveEvent(editEvent as ChurchEvent)) {
        triggerToast('success', 'Evento salvo com sucesso!');
        setActiveModal(null);
        setEditEvent(null);
        fetchCurrentTab();
      }
    } catch (err: any) {
      console.error(err);
      triggerToast('error', `Falha ao salvar: ${err.message || err}`);
    } finally {
      setActionLoading(null);
    }
  };

  const handleDeleteEvent = async (id: string) => {
    if (!window.confirm('Tem certeza que deseja deletar este evento?')) return;
    setActionLoading(`delete_${id}`);
    try {
      await deleteEvent(id);
      triggerToast('success', 'Evento deletado.');
      fetchCurrentTab();
    } catch (err: any) {
      console.error(err);
      triggerToast('error', `Falha ao deletar: ${err.message || err}`);
    } finally {
      setActionLoading(null);
    }
  };

  // Schedule handlers
  const handleOpenScheduleModal = (schedule: WeeklySchedule | null = null) => {
    setEditSchedule(schedule ? { ...schedule } : {
      day_time: { pt: '', en: '' },
      title: { pt: '', en: '' },
      description: { pt: '', en: '' },
      sort_order: schedules.length + 1
    });
    setActiveModal('schedule');
  };

  const handleSaveSchedule = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editSchedule || !editSchedule.day_time?.pt || !editSchedule.title?.pt) {
      triggerToast('error', 'Preencha o Dia/Horário e o Título em Português.');
      return;
    }
    setActionLoading('save_schedule');
    try {
      if (await saveWeeklySchedule(editSchedule as WeeklySchedule)) {
        triggerToast('success', 'Culto/Programação atualizada no banco de dados!');
        setActiveModal(null);
        setEditSchedule(null);
        fetchCurrentTab();
      }
    } catch (err: any) {
      console.error(err);
      triggerToast('error', `Falha ao salvar: ${err.message || err}`);
    } finally {
      setActionLoading(null);
    }
  };

  const handleDeleteSchedule = async (id: string) => {
    if (!window.confirm('Excluir este culto da programação semanal do site?')) return;
    setActionLoading(`delete_${id}`);
    try {
      await deleteWeeklySchedule(id);
      triggerToast('success', 'Culto excluído.');
      fetchCurrentTab();
    } catch (err: any) {
      console.error(err);
      triggerToast('error', `Falha ao excluir: ${err.message || err}`);
    } finally {
      setActionLoading(null);
    }
  };

  // Carousel handlers
  const handleOpenCarouselModal = (slide: CarouselSlide | null = null) => {
    setEditCarousel(slide ? { ...slide } : {
      tag: { pt: '', en: '' },
      title: { pt: '', en: '' },
      description: { pt: '', en: '' },
      buttonText: { pt: 'Saiba Mais', en: 'Learn More' },
      buttonLink: 'eventos',
      image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
      sort_order: (carouselSlides.length || 0) + 1,
      active: true,
    });
    setActiveModal('carousel');
  };

  const handleSaveCarousel = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editCarousel || !editCarousel.title?.pt || !editCarousel.tag?.pt) {
      triggerToast('error', 'Preencha os campos obrigatórios (Etiqueta/Data e Título em Português).');
      return;
    }
    setActionLoading('save_carousel');
    try {
      if (await saveCarouselSlide(editCarousel as CarouselSlide)) {
        triggerToast('success', 'Banner do carrossel salvo com sucesso!');
        setActiveModal(null);
        setEditCarousel(null);
        fetchCurrentTab();
      }
    } catch (err: any) {
      console.error(err);
      triggerToast('error', `Falha ao salvar banner: ${err.message || err}`);
    } finally {
      setActionLoading(null);
    }
  };

  const handleDeleteCarousel = async (id: string) => {
    if (!window.confirm('Tem certeza que deseja excluir este banner do carrossel?')) return;
    setActionLoading(`delete_${id}`);
    try {
      await deleteCarouselSlide(id);
      triggerToast('success', 'Banner excluído com sucesso.');
      fetchCurrentTab();
    } catch (err: any) {
      console.error(err);
      triggerToast('error', `Falha ao excluir: ${err.message || err}`);
    } finally {
      setActionLoading(null);
    }
  };

  if (loadingSession) {
    return (
      <div className="min-h-screen pt-32 pb-20 flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center">
          <RefreshCw className="h-8 w-8 text-[#0c3945] animate-spin mb-3" />
          <span className="text-gray-500 font-mono text-sm">Carregando painel...</span>
        </div>
      </div>
    );
  }

  if (!isSupabaseConfigured) {
    return <AdminSetupView />;
  }

  if (!session) {
    return (
      <AdminLoginView
        email={email}
        password={password}
        showPassword={showPassword}
        authLoading={authLoading}
        authError={authError}
        onEmailChange={setEmail}
        onPasswordChange={setPassword}
        onTogglePassword={() => setShowPassword(!showPassword)}
        onSubmit={handleLogin}
      />
    );
  }

  const unreadCount = messages.filter((m) => m.status === 'unread').length;

  return (
    <div className="min-h-screen pt-28 pb-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {statusMessage && (
          <div className={`fixed bottom-6 right-6 z-50 flex items-center space-x-2.5 px-4.5 py-3 rounded-xl shadow-2xl border text-sm font-medium animate-fade-in ${
            statusMessage.type === 'success'
              ? 'bg-emerald-50 border-emerald-100 text-emerald-800'
              : 'bg-red-50 border-red-100 text-red-800'
          }`}>
            {statusMessage.type === 'success' ? (
              <CheckCircle className="h-5 w-5 text-emerald-600" />
            ) : (
              <AlertTriangle className="h-5 w-5 text-red-600" />
            )}
            <span>{statusMessage.text}</span>
          </div>
        )}

        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex items-center space-x-3.5">
            <div className="bg-[#0c3945]/10 p-3 rounded-xl">
              <LayoutDashboard className="h-7 w-7 text-[#0c3945]" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black font-sans text-gray-900 leading-tight">Painel Administrativo</h1>
              <p className="text-xs text-gray-500 mt-0.5">ICE Nova Vida · São Paulo Est. 1912</p>
            </div>
          </div>

          <div className="flex items-center space-x-3 w-full sm:w-auto justify-end">
            <div className="hidden sm:flex flex-col text-right text-xs mr-2">
              <span className="font-semibold text-gray-800">{session.user.email}</span>
              <span className="text-[10px] text-emerald-600 font-mono font-bold uppercase">● Conectado Supabase</span>
            </div>
            <button
              onClick={handleLogout}
              className="bg-gray-100 hover:bg-red-50 text-gray-600 hover:text-red-700 p-2 sm:px-3 sm:py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer flex items-center space-x-1.5"
              title="Sair"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Encerrar Sessão</span>
            </button>
          </div>
        </div>

        <div className="flex items-center space-x-2 bg-white border border-gray-100 p-1.5 rounded-xl shadow-sm mb-6 overflow-x-auto scrollbar-none">
          <button
            onClick={() => setSubTab('sermons')}
            className={`flex items-center space-x-2 px-4 py-2.5 rounded-lg text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
              subTab === 'sermons' ? 'bg-[#0c3945] text-white' : 'text-gray-500 hover:text-gray-800 hover:bg-gray-50'
            }`}
          >
            <Video className="h-4 w-4" />
            <span>Sermões</span>
          </button>
          <button
            onClick={() => setSubTab('events')}
            className={`flex items-center space-x-2 px-4 py-2.5 rounded-lg text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
              subTab === 'events' ? 'bg-[#0c3945] text-white' : 'text-gray-500 hover:text-gray-800 hover:bg-gray-50'
            }`}
          >
            <Calendar className="h-4 w-4" />
            <span>Eventos</span>
          </button>
          <button
            onClick={() => setSubTab('schedules')}
            className={`flex items-center space-x-2 px-4 py-2.5 rounded-lg text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
              subTab === 'schedules' ? 'bg-[#0c3945] text-white' : 'text-gray-500 hover:text-gray-800 hover:bg-gray-50'
            }`}
          >
            <Clock className="h-4 w-4" />
            <span>Cultos / Agenda</span>
          </button>
          <button
            onClick={() => setSubTab('carousel')}
            className={`flex items-center space-x-2 px-4 py-2.5 rounded-lg text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
              subTab === 'carousel' ? 'bg-[#0c3945] text-white' : 'text-gray-500 hover:text-gray-800 hover:bg-gray-50'
            }`}
          >
            <Layers className="h-4 w-4" />
            <span>Carrossel Home</span>
          </button>
          <button
            onClick={() => setSubTab('messages')}
            className={`flex items-center space-x-2 px-4 py-2.5 rounded-lg text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
              subTab === 'messages' ? 'bg-[#0c3945] text-white' : 'text-gray-500 hover:text-gray-800 hover:bg-gray-50'
            }`}
          >
            <Inbox className="h-4 w-4" />
            <span>Mensagens</span>
            {unreadCount > 0 && (
              <span className={`ml-1 px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                subTab === 'messages' ? 'bg-amber-400 text-gray-950' : 'bg-[#2a8182] text-white'
              }`}>
                {unreadCount}
              </span>
            )}
          </button>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden min-h-[400px]">
          <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-slate-50/50">
            <div>
              <h2 className="text-base font-bold text-gray-900 font-sans uppercase tracking-tight">
                {subTab === 'sermons' && 'Gerenciador de Sermões'}
                {subTab === 'events' && 'Gerenciador de Eventos'}
                {subTab === 'schedules' && 'Gerenciador da Programação Semanal'}
                {subTab === 'carousel' && 'Gerenciador do Carrossel (Home)'}
                {subTab === 'messages' && 'Caixa de Entrada / Mensagens Recebidas'}
              </h2>
              <p className="text-xs text-gray-500 mt-0.5">
                {subTab === 'sermons' && 'Publique novos sermões ou gerencie as gravações bíblicas existentes.'}
                {subTab === 'events' && 'Organize congressos, ações e reuniões de ministério.'}
                {subTab === 'schedules' && 'Defina os horários e descrições dos cultos da semana.'}
                {subTab === 'carousel' && 'Cadastre e edite os banners do carrossel principal exibidos na página inicial.'}
                {subTab === 'messages' && 'Acompanhe pedidos de oração, atendimentos pastorais e mensagens enviadas pelos visitantes.'}
              </p>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={fetchCurrentTab}
                disabled={loadingData}
                className="p-2 border border-gray-200 rounded-xl hover:bg-gray-50 text-gray-500 transition-all cursor-pointer"
                title="Recarregar dados"
              >
                <RefreshCw className={`h-4 w-4 ${loadingData ? 'animate-spin' : ''}`} />
              </button>
              {subTab !== 'messages' && (
                <button
                  onClick={() => {
                    if (subTab === 'sermons') handleOpenSermonModal();
                    else if (subTab === 'events') handleOpenEventModal();
                    else if (subTab === 'schedules') handleOpenScheduleModal();
                    else if (subTab === 'carousel') handleOpenCarouselModal();
                  }}
                  className="bg-[#2a8182] hover:bg-[#2a8182]/90 text-white px-3.5 py-2 rounded-xl text-xs font-bold transition-all shadow-sm flex items-center space-x-1.5 cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                  <span className="hidden sm:inline">Adicionar</span>
                </button>
              )}
            </div>
          </div>

          {loadingData ? (
            <div className="py-24 flex flex-col items-center justify-center">
              <RefreshCw className="h-8 w-8 text-[#2a8182] animate-spin mb-3" />
              <span className="text-xs text-gray-400 font-mono">Sincronizando com Supabase...</span>
            </div>
          ) : (
            <div className="p-4 sm:p-6">
              {subTab === 'sermons' && (
                <SermonsTab
                  sermons={sermons}
                  actionLoading={actionLoading}
                  isModalOpen={activeModal === 'sermon'}
                  editSermon={editSermon}
                  uploadingImage={uploadingSermonImage}
                  onOpenModal={handleOpenSermonModal}
                  onCloseModal={() => setActiveModal(null)}
                  onChangeSermon={setEditSermon}
                  onSave={handleSaveSermon}
                  onDelete={handleDeleteSermon}
                  onUploadImage={handleSermonImageUpload}
                />
              )}

              {subTab === 'events' && (
                <EventsTab
                  events={events}
                  actionLoading={actionLoading}
                  isModalOpen={activeModal === 'event'}
                  editEvent={editEvent}
                  uploadingImage={uploadingEventImage}
                  onOpenModal={handleOpenEventModal}
                  onCloseModal={() => setActiveModal(null)}
                  onChangeEvent={setEditEvent}
                  onSave={handleSaveEvent}
                  onDelete={handleDeleteEvent}
                  onUploadImage={handleEventImageUpload}
                />
              )}

              {subTab === 'schedules' && (
                <SchedulesTab
                  schedules={schedules}
                  actionLoading={actionLoading}
                  isModalOpen={activeModal === 'schedule'}
                  editSchedule={editSchedule}
                  onOpenModal={handleOpenScheduleModal}
                  onCloseModal={() => setActiveModal(null)}
                  onChangeSchedule={setEditSchedule}
                  onSave={handleSaveSchedule}
                  onDelete={handleDeleteSchedule}
                />
              )}

              {subTab === 'carousel' && (
                <CarouselTab
                  slides={carouselSlides}
                  actionLoading={actionLoading}
                  isModalOpen={activeModal === 'carousel'}
                  editCarousel={editCarousel}
                  uploadingImage={uploadingCarouselImage}
                  isSupabaseConfigured={isSupabaseConfigured}
                  onOpenModal={handleOpenCarouselModal}
                  onCloseModal={() => setActiveModal(null)}
                  onChangeCarousel={setEditCarousel}
                  onSave={handleSaveCarousel}
                  onDelete={handleDeleteCarousel}
                  onUploadImage={handleCarouselImageUpload}
                />
              )}

              {subTab === 'messages' && (
                <MessagesTab
                  messages={messages}
                  messageFilter={messageFilter}
                  selectedMessage={selectedMessage}
                  messageNotes={messageNotes}
                  actionLoading={actionLoading}
                  onChangeFilter={setMessageFilter}
                  onOpenMessage={handleOpenMessageModal}
                  onCloseMessage={() => setSelectedMessage(null)}
                  onChangeNotes={setMessageNotes}
                  onUpdateStatus={handleUpdateMessageStatus}
                  onDelete={handleDeleteMessage}
                />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
