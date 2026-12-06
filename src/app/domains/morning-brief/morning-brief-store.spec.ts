import { TestBed } from '@angular/core/testing';
import { MORNING_BRIEF_LOAD_FAILED, MorningBriefHttpApi } from './morning-brief-http-api';
import type { MorningBriefResponse } from './morning-brief.schema';
import { MorningBriefStore } from './morning-brief-store';

const sampleResponse: MorningBriefResponse = {
  generatedAt: '2026-12-05T12:00:00.000Z',
  favoritesUsed: ['AI', 'breaking news'],
  warnings: [],
  news: [
    {
      summary: 'Neutral summary.',
      link: 'https://example.com/story',
      topic: 'AI',
      sources: ['Reuters'],
      articleCount: 2,
      publishedAt: '2026-12-05T11:00:00.000Z',
    },
  ],
};

describe('MorningBriefStore', () => {
  it('loads brief data on success', async () => {
    const api = { loadMorningBrief: vi.fn().mockResolvedValue(sampleResponse) };
    TestBed.configureTestingModule({
      providers: [MorningBriefStore, { provide: MorningBriefHttpApi, useValue: api }],
    });
    const store = TestBed.inject(MorningBriefStore);
    await store.load();
    expect(store.items()).toHaveLength(1);
    expect(store.generatedAt()).toBe(sampleResponse.generatedAt);
    expect(store.error()).toBeUndefined();
  });

  it('sets error on failure', async () => {
    const api = { loadMorningBrief: vi.fn().mockRejectedValue(new Error('fail')) };
    TestBed.configureTestingModule({
      providers: [MorningBriefStore, { provide: MorningBriefHttpApi, useValue: api }],
    });
    const store = TestBed.inject(MorningBriefStore);
    await store.load();
    expect(store.error()).toBe(MORNING_BRIEF_LOAD_FAILED);
  });

  it('handles empty news as success', async () => {
    const api = {
      loadMorningBrief: vi.fn().mockResolvedValue({ ...sampleResponse, news: [] }),
    };
    TestBed.configureTestingModule({
      providers: [MorningBriefStore, { provide: MorningBriefHttpApi, useValue: api }],
    });
    const store = TestBed.inject(MorningBriefStore);
    await store.load();
    expect(store.items()).toHaveLength(0);
    expect(store.error()).toBeUndefined();
  });

  it('retains warnings on success', async () => {
    const api = {
      loadMorningBrief: vi.fn().mockResolvedValue({
        ...sampleResponse,
        warnings: ['Reuters feed timed out'],
      }),
    };
    TestBed.configureTestingModule({
      providers: [MorningBriefStore, { provide: MorningBriefHttpApi, useValue: api }],
    });
    const store = TestBed.inject(MorningBriefStore);
    await store.load();
    expect(store.warnings()).toEqual(['Reuters feed timed out']);
  });
});