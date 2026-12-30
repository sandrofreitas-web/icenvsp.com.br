import type { ChurchEvent } from '../types';

interface MealPublicEventDto {
  id: number;
  title: string;
  description_public: string | null;
  starts_at: string;
  ends_at: string;
  location_label: string;
}

const MONTHS_PT = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'];
const MONTHS_EN = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

const MEAL_API_BASE = (import.meta.env.VITE_MEAL_PUBLIC_API_URL as string | undefined) || 'https://meal.icenvsp.com.br';

function toSaoPauloParts(isoUtc: string): {
  day: string;
  monthIndex: number;
  year: string;
  time: string;
  isoDate: string;
  sortKey: number;
} {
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
  const year = get('year');
  const monthStr = get('month');
  const day = get('day');
  const hour = get('hour');
  const minute = get('minute');
  const monthIndex = Math.max(0, Math.min(11, parseInt(monthStr, 10) - 1));

  return {
    day,
    monthIndex,
    year,
    time: `${hour}:${minute}`,
    isoDate: `${year}-${monthStr}-${day}`,
    sortKey: dt.getTime(),
  };
}

export async function getMealPublicEvents(): Promise<Array<{ event: ChurchEvent; sortKey: number; isoDate: string }>> {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 4000);

  try {
    const res = await fetch(`${MEAL_API_BASE.replace(/\/$/, '')}/api/public/events`, {
      signal: controller.signal,
      credentials: 'omit',
    });
    if (!res.ok) {
      console.warn(`[MEAL Events] Resposta HTTP ${res.status}; usando apenas eventos do portal.`);
      return [];
    }
    const payload = (await res.json()) as { events?: MealPublicEventDto[] };
    const list = Array.isArray(payload?.events) ? payload.events : [];

    return list.map((dto) => {
      const sp = toSaoPauloParts(dto.starts_at);
      const description = dto.description_public?.trim() || dto.title;
      const location = dto.location_label?.trim() || 'Igreja Cristã Evangélica Nova Vida';

      const event: ChurchEvent = {
        id: `meal-${dto.id}`,
        day: sp.day,
        month: { pt: MONTHS_PT[sp.monthIndex], en: MONTHS_EN[sp.monthIndex] },
        year: sp.year,
        title: { pt: dto.title, en: dto.title },
        description: { pt: description, en: description },
        time: sp.time,
        location: { pt: location, en: location },
        category: 'proximos',
      };
      return { event, sortKey: sp.sortKey, isoDate: sp.isoDate };
    });
  } catch (err) {
    console.warn('[MEAL Events] Falha ao consultar agenda pública da MEAL:', err);
    return [];
  } finally {
    window.clearTimeout(timeout);
  }
}

function supabaseEventSortKey(evt: ChurchEvent): { sortKey: number; isoDate: string } {
  const mIdx = MONTHS_PT.indexOf(evt.month.pt.slice(0, 3).toUpperCase());
  const month = mIdx >= 0 ? String(mIdx + 1).padStart(2, '0') : '01';
  const day = evt.day.padStart(2, '0');
  const isoDate = `${evt.year}-${month}-${day}`;
  const ts = Date.parse(`${isoDate}T12:00:00-03:00`);
  return { sortKey: Number.isNaN(ts) ? Number.MAX_SAFE_INTEGER : ts, isoDate };
}

function normalizeTitle(title: string): string {
  return title.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

/**
 * Une eventos MEAL (precedencia) e eventos Supabase, deduplicando por (isoDate, titulo normalizado)
 * e ordenando cronologicamente.
 */
export function mergeChurchEvents(
  mealItems: Array<{ event: ChurchEvent; sortKey: number; isoDate: string }>,
  supabaseEvents: ChurchEvent[]
): ChurchEvent[] {
  const seen = new Set<string>();
  const merged: Array<{ event: ChurchEvent; sortKey: number }> = [];

  for (const item of mealItems) {
    const key = `${item.isoDate}|${normalizeTitle(item.event.title.pt)}`;
    seen.add(key);
    merged.push({ event: item.event, sortKey: item.sortKey });
  }

  for (const evt of supabaseEvents) {
    const meta = supabaseEventSortKey(evt);
    const key = `${meta.isoDate}|${normalizeTitle(evt.title.pt)}`;
    if (!seen.has(key)) {
      seen.add(key);
      merged.push({ event: evt, sortKey: meta.sortKey });
    }
  }

  merged.sort((a, b) => a.sortKey - b.sortKey);
  return merged.map((m) => m.event);
}
