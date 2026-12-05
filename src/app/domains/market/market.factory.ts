import type { StockQuote } from './market.schema';

export function createMockStockQuotes(): StockQuote[] {
  return [
    {
      symbol: 'AAPL',
      price: 198.5,
      changePercent: 0.42,
      quotedAt: new Date().toISOString(),
    },
    {
      symbol: 'MSFT',
      price: 415.2,
      changePercent: -0.18,
      quotedAt: new Date().toISOString(),
    },
  ];
}

export function createEmptyWatchlist(): StockQuote[] {
  return [];
}
