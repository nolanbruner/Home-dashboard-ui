import {
  morningBriefResponseSchema,
  type MorningBriefResponse,
} from './morning-brief.schema';

export const MORNING_BRIEF_CACHE_TTL_MS = 12 * 60 * 60 * 1000;

const STORAGE_PREFIX = 'speckit.morningBrief.v1:';

interface MorningBriefCacheRecord {
  storedAt: number;
  response: MorningBriefResponse;
}

export function buildMorningBriefCacheKey(
  apiBaseUrl: string,
  favorites: readonly string[],
): string {
  const base = apiBaseUrl.replace(/\/$/, '').toLowerCase();
  const topics =
    favorites.length > 0
      ? [...favorites].map((t) => t.trim().toLowerCase()).filter(Boolean).sort().join('|')
      : '__defaults__';
  return `${STORAGE_PREFIX}${base}::${topics}`;
}

export function readMorningBriefCache(
  cacheKey: string,
  nowMs: number = Date.now(),
  ttlMs: number = MORNING_BRIEF_CACHE_TTL_MS,
): MorningBriefResponse | null {
  const raw = safeGetItem(cacheKey);
  if (!raw) {
    return null;
  }

  let record: MorningBriefCacheRecord;
  try {
    record = JSON.parse(raw) as MorningBriefCacheRecord;
  } catch {
    safeRemoveItem(cacheKey);
    return null;
  }

  if (typeof record.storedAt !== 'number' || nowMs - record.storedAt > ttlMs) {
    safeRemoveItem(cacheKey);
    return null;
  }

  const parsed = morningBriefResponseSchema.safeParse(record.response);
  if (!parsed.success) {
    safeRemoveItem(cacheKey);
    return null;
  }

  return parsed.data;
}

export function writeMorningBriefCache(
  cacheKey: string,
  response: MorningBriefResponse,
  nowMs: number = Date.now(),
): void {
  const record: MorningBriefCacheRecord = { storedAt: nowMs, response };
  safeSetItem(cacheKey, JSON.stringify(record));
}

function safeGetItem(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSetItem(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* private mode / quota — ignore */
  }
}

function safeRemoveItem(key: string): void {
  try {
    localStorage.removeItem(key);
  } catch {
    /* ignore */
  }
}