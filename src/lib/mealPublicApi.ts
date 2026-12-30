import { CarouselSlide, ChurchEvent, ContactMessage, MessageStatus, Sermon } from '../types';
import { CAROUSEL_SLIDES, EVENTS, SERMONS } from '../data';
import { triggerNotificationEngines } from './notifications';

export interface WeeklySchedule {
  id: string;
  day_time: { pt: string; en: string };
  title: { pt: string; en: string };
  description: { pt: string; en: string };
  sort_order: number;
}

const MONTHS_PT = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'];
const MONTHS_EN = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

const MEAL_API_BASE = (
  (import.meta.env.VITE_MEAL_PUBLIC_API_URL as string | undefined) || 'https://meal.icenvsp.com.br'
).replace(/\/$/, '');

const FALLBACK_SCHEDULES: WeeklySchedule[] = [
  {
    id: 'ebd',
    day_time: { pt: 'Domingo, 09h30', en: 'Sunday, 09:30 AM' },
    title: { pt: 'Escola Bíblica Dominical (EBD)', en: 'Sunday Bible School' },
    description: {
      pt: 'Classes para crianças, jovens e adultos sobre teologia, casamento e vida cristã.',
      en: 'Classes for children, youth, and adults about theology, marriage, and Christian life.',
    },
    sort_order: 1,
  },
  {
    id: 'culto',
    day_time: { pt: 'Domingo, 18h00', en: 'Sunday, 06:00 PM' },
    title: { pt: 'Culto de Adoração Principal', en: 'Main Worship Service' },
    description: {
      pt: 'Nosso encontro comunitário principal focado na liturgia bíblica, louvor congregacional e pregação bíblica expositiva.',
      en: 'Our primary community gathering focused on biblical liturgy, congregational praise, and expository biblical preaching.',
    },
    sort_order: 2,
  },
  {
    id: 'oracao',
    day_time: { pt: 'Terça-feira, 20h00', en: 'Tuesday, 08:00 PM' },
    title: { pt: 'Reunião de Oração e Estudo Bíblico', en: 'Prayer and Bible Study Meeting' },
    description: {
      pt: 'Momento devocional no meio da semana com períodos de oração comunitária e estudo temático aprofundado.',
      en: 'Mid-week devotional moment with times of community prayer and deep thematic study.',
    },
    sort_order: 3,
  },
];

async function fetchJsonWithTimeout<T>(path: string, timeoutMs = 4500): Promise<T> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(`${MEAL_API_BASE}${path}`, {
      signal: controller.signal,
      credentials: 'omit',
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} ao consultar ${path}`);
    }
    return (await res.json()) as T;
  } finally {
    window.clearTimeout(timer);
  }
}

function toSaoPauloParts(isoUtc: string): { day: string; monthIndex: number; year: string; time: string } {
  const dt = new Date(isoUtc);
  const fmt = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Sao_Paulo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  const parts = fmt.formatToParts(dt);
  const get = (type: string) => parts.find((p) => p.type === type)?.value || '';
  const monthStr = get('month');
  return {
    day: get('day'),
    monthIndex: Math.max(0, Math.min(11, parseInt(monthStr, 10) - 1)),
    year: get('year'),
    time: `${get('hour')}:${get('minute')}`,
  };
}

interface MealSermonDto {
  id: number;
  title_pt: string;
  title_en: string | null;
  series_pt: string;
  series_en: string | null;
  preacher_pt: string;
  preacher_en: string | null;
  date: string;
  theme_pt: string | null;
  theme_en: string | null;
  duration: string | null;
  video_url: string | null;
  image_url: string | null;
  verse: string | null;
}

export async function getSermons(): Promise<Sermon[]> {
  try {
    const payload = await fetchJsonWithTimeout<{ sermons?: MealSermonDto[] }>('/api/public/sermons');
    const rows = Array.isArray(payload.sermons) ? payload.sermons : [];
    if (rows.length === 0) return SERMONS;

    return rows.map((r) => ({
      id: String(r.id),
      title: { pt: r.title_pt || '', en: r.title_en || r.title_pt || '' },
      series: { pt: r.series_pt || '', en: r.series_en || r.series_pt || '' },
      preacher: { pt: r.preacher_pt || '', en: r.preacher_en || r.preacher_pt || '' },
      date: r.date || '',
      theme: { pt: r.theme_pt || '', en: r.theme_en || r.theme_pt || '' },
      duration: r.duration || '',
      videoUrl: r.video_url || '',
      image:
        r.image_url ||
        'https://images.unsplash.com/photo-1504052434569-70ad58565b90?auto=format&fit=crop&w=600&q=80',
      verse: r.verse || '',
    }));
  } catch (err) {
    console.warn('[MEAL API] Sermões indisponíveis; usando fallback local:', err);
    return SERMONS;
  }
}

interface MealScheduleDto {
  id: number;
  day_time_pt: string;
  day_time_en: string | null;
  title_pt: string;
  title_en: string | null;
  description_pt: string | null;
  description_en: string | null;
  sort_order: number;
}

export async function getWeeklySchedules(): Promise<WeeklySchedule[]> {
  try {
    const payload = await fetchJsonWithTimeout<{ schedules?: MealScheduleDto[] }>('/api/public/schedules');
    const rows = Array.isArray(payload.schedules) ? payload.schedules : [];
    if (rows.length === 0) return FALLBACK_SCHEDULES;

    return rows.map((r) => ({
      id: String(r.id),
      day_time: { pt: r.day_time_pt, en: r.day_time_en || r.day_time_pt },
      title: { pt: r.title_pt, en: r.title_en || r.title_pt },
      description: { pt: r.description_pt || '', en: r.description_en || r.description_pt || '' },
      sort_order: r.sort_order ?? 1,
    }));
  } catch (err) {
    console.warn('[MEAL API] Programação semanal indisponível; usando fallback local:', err);
    return FALLBACK_SCHEDULES;
  }
}

interface MealEventDto {
  id: number;
  title: string;
  description_public: string | null;
  starts_at: string;
  ends_at: string;
  location_label: string;
  image_url?: string | null;
  category?: 'proximos' | 'conferencias' | 'ministerios';
}

export async function getPublicEvents(): Promise<ChurchEvent[]> {
  try {
    const payload = await fetchJsonWithTimeout<{ events?: MealEventDto[] }>('/api/public/events');
    const rows = Array.isArray(payload.events) ? payload.events : [];
    if (rows.length === 0) return [];

    return rows.map((dto) => {
      const sp = toSaoPauloParts(dto.starts_at);
      const description = dto.description_public?.trim() || dto.title;
      const location = dto.location_label?.trim() || 'Igreja Cristã Evangélica Nova Vida';
      return {
        id: `meal-${dto.id}`,
        day: sp.day,
        month: { pt: MONTHS_PT[sp.monthIndex], en: MONTHS_EN[sp.monthIndex] },
        year: sp.year,
        title: { pt: dto.title, en: dto.title },
        description: { pt: description, en: description },
        time: sp.time,
        location: { pt: location, en: location },
        category: dto.category || 'proximos',
        image: dto.image_url || undefined,
      };
    });
  } catch (err) {
    console.warn('[MEAL API] Eventos públicos indisponíveis; usando fallback local:', err);
    return EVENTS;
  }
}

interface MealSlideDto {
  id: number;
  tag_pt: string;
  tag_en: string | null;
  title_pt: string;
  title_en: string | null;
  description_pt: string | null;
  description_en: string | null;
  button_text_pt: string;
  button_text_en: string | null;
  button_link: string;
  image_url: string;
  sort_order: number;
}

export async function getCarouselSlides(): Promise<CarouselSlide[]> {
  try {
    const payload = await fetchJsonWithTimeout<{ slides?: MealSlideDto[] }>('/api/public/carousel');
    const rows = Array.isArray(payload.slides) ? payload.slides : [];
    if (rows.length === 0) return CAROUSEL_SLIDES;

    return rows.map((r) => ({
      id: String(r.id),
      tag: { pt: r.tag_pt, en: r.tag_en || r.tag_pt },
      title: { pt: r.title_pt, en: r.title_en || r.title_pt },
      description: { pt: r.description_pt || '', en: r.description_en || r.description_pt || '' },
      buttonText: { pt: r.button_text_pt, en: r.button_text_en || r.button_text_pt },
      buttonLink: r.button_link as CarouselSlide['buttonLink'],
      image: r.image_url,
      sort_order: r.sort_order,
      active: true,
    }));
  } catch (err) {
    console.warn('[MEAL API] Carrossel indisponível; usando fallback local:', err);
    return CAROUSEL_SLIDES;
  }
}

export async function sendMessage(
  msg: Omit<ContactMessage, 'id' | 'createdAt' | 'status' | 'notes'>
): Promise<ContactMessage> {
  const payload = {
    name: msg.name.trim(),
    email: msg.email.trim().toLowerCase(),
    phone: msg.phone?.trim() || '',
    subject: msg.subject || 'info',
    message: msg.message.trim(),
  };

  const res = await fetch(`${MEAL_API_BASE}/api/public/messages`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'omit',
    body: JSON.stringify(payload),
  });

  const data = await res.json().catch(() => null);
  if (!res.ok) {
    throw new Error((data && data.error) || `Erro HTTP ${res.status} ao enviar mensagem.`);
  }

  const savedMessage: ContactMessage = {
    id: String(data?.id ?? Date.now()),
    createdAt: new Date().toISOString(),
    name: payload.name,
    email: payload.email,
    phone: payload.phone || undefined,
    subject: payload.subject,
    message: payload.message,
    status: 'unread' as MessageStatus,
  };

  triggerNotificationEngines(savedMessage).catch((err) =>
    console.warn('Background notification error:', err)
  );

  return savedMessage;
}
