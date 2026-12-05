import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { NewsMockApi } from '@domains/news/news-mock-api';
import { createMockNewsItems } from '@domains/news/news.factory';
import { NewsPage } from './news-page';

describe('NewsPage', () => {
  it('renders headlines', async () => {
    await TestBed.configureTestingModule({
      imports: [NewsPage],
      providers: [
        provideRouter([]),
        {
          provide: NewsMockApi,
          useValue: { loadItems: vi.fn().mockResolvedValue(createMockNewsItems()) },
        },
      ],
    }).compileComponents();
    const fixture = TestBed.createComponent(NewsPage);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Local transit');
  });
});
