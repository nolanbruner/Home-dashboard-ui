import { morningBriefResponseSchema } from './morning-brief.schema';

describe('morningBriefResponseSchema', () => {
  it('accepts HomeApi payload shape (+00:00 offsets, optional warnings)', () => {
    const parsed = morningBriefResponseSchema.parse({
      generatedAt: '2026-12-06T01:04:28.8710652+00:00',
      favoritesUsed: ['AI', 'Iran', 'stocks', 'breaking news'],
      news: [
        {
          summary:
            'A fund manager is recommending the purchase of four chokepoint stocks as an alternative to volatile AI investments, according to MarketWatch.',
          link: 'https://www.marketwatch.com/story/tired-of-ai-whiplash-buy-these-4-chokepoint-stocks-instead-according-to-one-fund-manager-49d48298?mod=mw_rss_topstories',
          topic: 'AI',
          sources: ['MarketWatch'],
          articleCount: 2,
          publishedAt: '2026-12-05T13:31:00+00:00',
        },
      ],
    });

    expect(parsed.warnings).toEqual([]);
    expect(parsed.news).toHaveLength(1);
  });
});