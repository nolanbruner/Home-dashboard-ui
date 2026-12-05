import { TestBed } from '@angular/core/testing';
import { createMockAutomationRuns } from './automation.factory';
import { AutomationMockApi } from './automation-mock-api';
import { AutomationStore } from './automation-store';

describe('AutomationStore', () => {
  let api: { loadRuns: ReturnType<typeof vi.fn> };

  beforeEach(() => {
    api = { loadRuns: vi.fn() };
    TestBed.configureTestingModule({
      providers: [AutomationStore, { provide: AutomationMockApi, useValue: api }],
    });
  });

  it('loads runs', async () => {
    api.loadRuns.mockResolvedValue(createMockAutomationRuns());
    const store = TestBed.inject(AutomationStore);
    await store.load();
    expect(store.runs().length).toBe(3);
    expect(store.lastUpdatedAt()).toBeTruthy();
  });
});
