import type { MockSectionKey } from '@core/settings/mock-section-keys';

export class MockSectionLoadError extends Error {
  readonly sectionKey: MockSectionKey;

  constructor(sectionKey: MockSectionKey) {
    super(`Mock load failed for section: ${sectionKey}`);
    this.name = 'MockSectionLoadError';
    this.sectionKey = sectionKey;
  }
}

export function throwIfMockSectionFails(
  sectionKey: MockSectionKey,
  simulateSectionErrors: readonly string[],
): void {
  if (simulateSectionErrors.includes(sectionKey)) {
    throw new MockSectionLoadError(sectionKey);
  }
}

export const MOCK_SECTION_USER_MESSAGE =
  'This section could not be loaded. Try again in a moment.';
