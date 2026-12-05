import type { NewsItem } from './news.schema';

export function createMockNewsItems(): NewsItem[] {
  return [
    {
      id: 'news-1',
      headline: 'Local transit expands weekend service',
      source: 'City Herald',
      publishedAt: new Date().toISOString(),
      articleUrl: 'https://example.com/news/1',
    },
    {
      id: 'news-2',
      headline: 'Tech sector outlook steady',
      source: 'Market Wire',
      publishedAt: new Date().toISOString(),
      articleUrl: 'https://example.com/news/2',
    },
  ];
}
