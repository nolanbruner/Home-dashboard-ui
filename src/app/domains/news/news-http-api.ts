import { Service, inject } from '@angular/core';
import {
  MORNING_BRIEF_LOAD_FAILED,
  MorningBriefHttpApi,
} from '@domains/morning-brief/morning-brief-http-api';
import type { MorningBriefItem } from '@domains/morning-brief/morning-brief.schema';
import type { NewsItem } from './news.schema';

export function mapMorningBriefItemsToNews(items: MorningBriefItem[]): NewsItem[] {
  return items.map((item, index) => ({
    id: `morning-brief-${index}-${item.publishedAt}`,
    headline: item.summary,
    source: item.sources.join(' · '),
    publishedAt: item.publishedAt,
    articleUrl: item.link,
  }));
}

@Service()
export class NewsHttpApi {
  readonly #brief = inject(MorningBriefHttpApi);

  async loadItems(options?: { forceRefresh?: boolean }): Promise<NewsItem[]> {
    const response = await this.#brief.loadMorningBrief({
      forceRefresh: options?.forceRefresh,
    });
    return mapMorningBriefItemsToNews(response.news);
  }
}

export const NEWS_LOAD_FAILED = MORNING_BRIEF_LOAD_FAILED;