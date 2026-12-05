import { TestBed } from '@angular/core/testing';
import { createMockNewsItems } from './news.factory';
import { NewsMockApi } from './news-mock-api';
import { NewsStore } from './news-store';

describe('NewsStore', () => {
  it('loads items', async () => {
    const api = { loadItems: vi.fn().mockResolvedValue(createMockNewsItems()) };
    TestBed.configureTestingModule({
      providers: [NewsStore, { provide: NewsMockApi, useValue: api }],
    });
    const store = TestBed.inject(NewsStore);
    await store.load();
    expect(store.items().length).toBe(2);
  });
});
