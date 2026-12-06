import {
  buildMorningBriefCacheKey,
  MORNING_BRIEF_CACHE_TTL_MS,
  readMorningBriefCache,
  writeMorningBriefCache,
} from './morning-brief-cache';
import type { MorningBriefResponse } from './morning-brief.schema';

const sample: MorningBriefResponse = {
  generatedAt: '2026-12-06T01:00:00+00:00',
  favoritesUsed: ['AI'],
  warnings: [],
  news: [
    {
      summary: 'Cached story.',
      link: 'https://example.com/a',
      topic: 'AI',
      sources: ['Example'],
      articleCount: 1,
      publishedAt: '2026-12-05T12:00:00+00:00',
    },
  ],
};

describe('morning-brief-cache', () => {
  const key = buildMorningBriefCacheKey('http://localhost:5187', ['AI', 'stocks']);

  beforeEach(() => {
    localStorage.clear();
  });

  it('returns cached response within TTL', () => {
    const now = 1_700_000_000_000;
    writeMorningBriefCache(key, sample, now);
    expect(readMorningBriefCache(key, now + 1000)).toEqual(sample);
  });

  it('expires after 12 hours', () => {
    const now = 1_700_000_000_000;
    writeMorningBriefCache(key, sample, now);
    expect(readMorningBriefCache(key, now + MORNING_BRIEF_CACHE_TTL_MS + 1)).toBeNull();
    expect(localStorage.getItem(key)).toBeNull();
  });

  it('keys differ when favorites differ', () => {
    const a = buildMorningBriefCacheKey('http://localhost:5187', ['AI']);
    const b = buildMorningBriefCacheKey('http://localhost:5187', ['stocks']);
    expect(a).not.toBe(b);
  });
});