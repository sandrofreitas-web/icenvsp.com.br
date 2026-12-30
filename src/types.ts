export type Language = 'pt' | 'en';

export type ActiveTab = 'home' | 'sobre' | 'cultos' | 'sermoes' | 'eventos' | 'contato' | 'admin';

export interface Sermon {
  id: string;
  title: { pt: string; en: string };
  series: { pt: string; en: string };
  preacher: { pt: string; en: string };
  date: string;
  theme: { pt: string; en: string };
  duration?: string;
  videoUrl?: string;
  image?: string;
  verse?: string;
}

export interface ChurchEvent {
  id: string;
  day: string;
  month: { pt: string; en: string };
  year: string;
  title: { pt: string; en: string };
  description: { pt: string; en: string };
  time: string;
  location: { pt: string; en: string };
  category: 'proximos' | 'conferencias' | 'ministerios';
  image?: string;
}

export interface Leader {
  id: string;
  name: string;
  role: { pt: string; en: string };
  image?: string;
  bio: { pt: string; en: string };
  category?: 'pastoral' | 'mesa' | 'presbiterio' | 'diaconia';
}

export interface LeadershipOfficer {
  name: string;
  role: { pt: string; en: string };
  title?: string;
  category: 'mesa' | 'presbiterio' | 'diaconia';
}

export interface LeadershipBiennium {
  mandato: string;
  mesa: LeadershipOfficer[];
  presbiterio: LeadershipOfficer[];
  diaconia: LeadershipOfficer[];
}

export interface TimelineEvent {
  year: string;
  title: { pt: string; en: string };
  description: { pt: string; en: string };
  image?: string;
}

export interface CarouselSlide {
  id: string;
  tag: { pt: string; en: string };
  title: { pt: string; en: string };
  description: { pt: string; en: string };
  buttonText: { pt: string; en: string };
  buttonLink: string;
  image: string;
  sort_order: number;
  active: boolean;
}

export type MessageSubject = 'info' | 'prayer' | 'pastoral' | 'admin' | 'ministries';
export type MessageStatus = 'unread' | 'read' | 'answered' | 'archived';

export interface ContactMessage {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  phone?: string;
  subject: MessageSubject;
  message: string;
  status: MessageStatus;
  notes?: string;
}

export interface SermonarioEntry {
  id: string;
  dia: string;
  mes: string;
  mesNome: { pt: string; en: string };
  dataIso: string;
  textoBiblico: string;
  serie: { pt: string; en: string };
  tituloTema?: { pt: string; en: string };
  tipo: 'exposicao' | 'especial' | 'advento' | 'gratidao';
  referencias?: string;
  destaque?: boolean;
}


