import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { NewsHttpApi } from '@domains/news/news-http-api';
import { createMockNewsItems } from '@domains/news/news.factory';
import { NewsPage } from './news-page';

describe('NewsPage', () => {
  it('renders headlines', async () => {
    await TestBed.configureTestingModule({
      imports: [NewsPage],
      providers: [
        provideRouter([]),
        {
          provide: NewsHttpApi,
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
