import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { MarketMockApi } from '@domains/market/market-mock-api';
import { StocksPage } from './stocks-page';

describe('StocksPage', () => {
  it('shows empty watchlist guidance', async () => {
    await TestBed.configureTestingModule({
      imports: [StocksPage],
      providers: [
        provideRouter([]),
        {
          provide: MarketMockApi,
          useValue: { loadQuotes: vi.fn().mockResolvedValue([]) },
        },
      ],
    }).compileComponents();
    const fixture = TestBed.createComponent(StocksPage);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('watchlist is empty');
  });
});
