import { HttpClient, HttpParams } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { AppSettingsStore } from '@core/settings/app-settings-store';
import { waitMockLoadDelay } from '@core/settings/mock-load-delay';
import {
  MOCK_SECTION_USER_MESSAGE,
  MockSectionLoadError,
  throwIfMockSectionFails,
} from '@core/settings/mock-section-failure';
import {
  buildMorningBriefCacheKey,
  readMorningBriefCache,
  writeMorningBriefCache,
} from './morning-brief-cache';
import {
  morningBriefResponseSchema,
  type MorningBriefResponse,
} from './morning-brief.schema';

export interface MorningBriefLoadOptions {
  /** When true, skip local cache and always call the API. */
  forceRefresh?: boolean;
}

@Service()
export class MorningBriefHttpApi {
  readonly #http = inject(HttpClient);
  readonly #settings = inject(AppSettingsStore);

  async loadMorningBrief(
    options: MorningBriefLoadOptions = {},
  ): Promise<MorningBriefResponse> {
    const base = this.#settings.settings().apiBaseUrl.replace(/\/$/, '');
    const favorites = this.#effectiveFavoriteTopics();
    const cacheKey = buildMorningBriefCacheKey(base, favorites);

    if (!options.forceRefresh) {
      const cached = readMorningBriefCache(cacheKey);
      if (cached) {
        return cached;
      }
    }

    await waitMockLoadDelay(this.#settings.settings().mock.loadDelayMs);
    throwIfMockSectionFails(
      'morningBrief',
      this.#settings.settings().mock.simulateSectionErrors,
    );

    let params = new HttpParams();
    for (const topic of favorites) {
      params = params.append('favorites', topic);
    }

    try {
      const body = await firstValueFrom(
        this.#http.get<unknown>(`${base}/api/brief/morning`, { params }),
      );
      const response = morningBriefResponseSchema.parse(body);
      writeMorningBriefCache(cacheKey, response);
      return response;
    } catch (error) {
      if (error instanceof MockSectionLoadError) {
        throw error;
      }
      throw new Error(MOCK_SECTION_USER_MESSAGE);
    }
  }

  #effectiveFavoriteTopics(): string[] {
    const raw = this.#settings.settings().morningBriefFavorites;
    if (!raw?.length) {
      return [];
    }
    return raw.map((topic) => topic.trim()).filter((topic) => topic.length > 0);
  }
}

export const MORNING_BRIEF_LOAD_FAILED = MOCK_SECTION_USER_MESSAGE;