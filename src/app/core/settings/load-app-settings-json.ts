import {
  appSettingsSchema,
  DEFAULT_APP_SETTINGS,
  type AppSettings,
} from '@core/settings/app-settings';

function deepMerge<T extends Record<string, unknown>>(base: T, patch: Partial<T>): T {
  const result = { ...base };
  for (const key of Object.keys(patch) as (keyof T)[]) {
    const value = patch[key];
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      result[key] = deepMerge(
        (base[key] ?? {}) as Record<string, unknown>,
        value as Record<string, unknown>,
      ) as T[keyof T];
    } else if (value !== undefined) {
      result[key] = value as T[keyof T];
    }
  }
  return result;
}

/** Resolve a file under `public/` (served at site root), independent of the current route. */
function publicAssetUrl(fileName: string): string {
  const base =
    typeof document !== 'undefined' && document.baseURI
      ? document.baseURI
      : `${globalThis.location?.origin ?? ''}/`;
  return new URL(fileName, base).toString();
}

async function fetchJsonIfOk(url: string): Promise<unknown | undefined> {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      return undefined;
    }
    return await response.json();
  } catch {
    return undefined;
  }
}

/** Loads `appSettings.json` and optional local override; used at bootstrap and in AppSettingsStore. */
export async function loadAppSettingsJson(): Promise<AppSettings> {
  const baseJson = await fetchJsonIfOk(publicAssetUrl('appSettings.json'));
  if (baseJson === undefined) {
    console.error(
      'Could not load appSettings.json from',
      publicAssetUrl('appSettings.json'),
      '— using defaults',
    );
    return DEFAULT_APP_SETTINGS;
  }

  let merged: unknown = baseJson;

  const baseRecord = baseJson as Record<string, unknown>;
  const shouldLoadLocal =
    typeof ngDevMode !== 'undefined' &&
    ngDevMode &&
    baseRecord['loadLocalAppSettings'] === true;

  if (shouldLoadLocal) {
    const localJson = await fetchJsonIfOk(publicAssetUrl('appSettings.local.json'));
    if (localJson !== undefined) {
      merged = deepMerge(baseRecord, localJson as Record<string, unknown>);
    } else if (typeof ngDevMode !== 'undefined' && ngDevMode) {
      console.warn(
        'loadLocalAppSettings is true but appSettings.local.json was not found — copy from appSettings.local.example.json',
      );
    }
  }

  const parsed = appSettingsSchema.safeParse(merged);
  if (!parsed.success) {
    console.error('Invalid app settings; using defaults', parsed.error);
    return DEFAULT_APP_SETTINGS;
  }
  return parsed.data;
}