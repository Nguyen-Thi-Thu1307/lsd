import { AnalyticsEvent, AnalyticsEventType, AnalyticsState } from '../types';

const ANALYTICS_KEY = 'neu_lsd_analytics_v1';
const SESSION_KEY = 'neu_lsd_session_id_v1';
export const ANALYTICS_CHANNEL_NAME = 'neu_lsd_analytics_sync_v1';

const MAX_STORED_EVENTS = 1500;

export function getOrCreateSessionId(): { sessionId: string; isNewVisit: boolean } {
  const existing = sessionStorage.getItem(SESSION_KEY);
  if (existing) {
    return { sessionId: existing, isNewVisit: false };
  }
  const created = `sess-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  sessionStorage.setItem(SESSION_KEY, created);
  return { sessionId: created, isNewVisit: true };
}

export function detectDevice(): 'desktop' | 'mobile' {
  if (typeof window === 'undefined') return 'desktop';
  return window.innerWidth < 768 ? 'mobile' : 'desktop';
}

export function detectReferrer(): string {
  if (typeof document === 'undefined' || !document.referrer) return 'Trực tiếp';
  try {
    const url = new URL(document.referrer);
    if (url.host === window.location.host) return 'Nội bộ';
    return url.host;
  } catch {
    return 'Khác';
  }
}

export function loadAnalyticsState(): AnalyticsState {
  const raw = localStorage.getItem(ANALYTICS_KEY);
  if (!raw) {
    return { events: [], uniqueSessionIds: [], adminPin: null };
  }
  try {
    const parsed = JSON.parse(raw) as Partial<AnalyticsState>;
    return {
      events: Array.isArray(parsed.events) ? parsed.events : [],
      uniqueSessionIds: Array.isArray(parsed.uniqueSessionIds)
        ? parsed.uniqueSessionIds
        : [],
      adminPin: typeof parsed.adminPin === 'string' ? parsed.adminPin : null,
    };
  } catch {
    return { events: [], uniqueSessionIds: [], adminPin: null };
  }
}

export function saveAnalyticsState(state: AnalyticsState): void {
  localStorage.setItem(ANALYTICS_KEY, JSON.stringify(state));
}

export function appendAnalyticsEvent(
  prev: AnalyticsState,
  payload: {
    type: AnalyticsEventType;
    sessionId: string;
    actorName: string;
    label: string;
    meta?: AnalyticsEvent['meta'];
  }
): AnalyticsState {
  const newEvent: AnalyticsEvent = {
    id: `evt-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    type: payload.type,
    timestamp: new Date().toISOString(),
    sessionId: payload.sessionId,
    actorName: payload.actorName,
    device: detectDevice(),
    referrer: detectReferrer(),
    label: payload.label,
    meta: payload.meta,
  };

  const sessionSet = new Set(prev.uniqueSessionIds);
  sessionSet.add(payload.sessionId);

  const nextEvents = [newEvent, ...prev.events].slice(0, MAX_STORED_EVENTS);
  return {
    ...prev,
    events: nextEvents,
    uniqueSessionIds: Array.from(sessionSet),
  };
}
