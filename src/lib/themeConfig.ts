/**
 * Realm theme config loaded from the Theme Config SPI
 * (`/realms/{realm}/theme-config`). Keys are the well-known names with the
 * `theme.` prefix stripped — e.g. `logoLight`, `logoDark`, `faviconUrl`, plus
 * any other `theme.*` attribute the admin sets on the realm.
 */
export type ThemeConfig = Record<string, string>;

const CACHE_KEY = "kc-theme-config";

type CacheEntry = { realm: string; data: ThemeConfig };

/**
 * Reads the last known config of the given realm. Returns null if the cache is
 * absent, belongs to a different realm, or is unparseable. There is no expiry:
 * the value only covers the first paint, useThemeConfig refetches on every page
 * load. All errors (Safari private mode, JSON parse failures) are swallowed.
 */
export function readCache(realm: string): ThemeConfig | null {
    try {
        const raw = localStorage.getItem(CACHE_KEY);
        if (!raw) return null;
        const entry = JSON.parse(raw) as CacheEntry;
        if (entry.realm !== realm) return null;
        return entry.data;
    } catch {
        return null;
    }
}

export function writeCache(realm: string, data: ThemeConfig): void {
    try {
        const entry: CacheEntry = { realm, data };
        localStorage.setItem(CACHE_KEY, JSON.stringify(entry));
    } catch {
        // QuotaExceeded, private mode, etc. — silent
    }
}

/**
 * Fetches the realm theme config from the SPI. The URL is relative to the
 * Keycloak origin; a context path such as `/auth` is taken from
 * `url.resourcesPath` (`/auth/resources/...`). A 404 means the SPI is not deployed
 * (any more): no config. Throws on any other non-2xx or malformed JSON.
 */
export async function fetchThemeConfig(
    realmName: string,
    resourcesPath: string | undefined
): Promise<ThemeConfig> {
    const base = resourcesPath?.match(/^(.*?)\/resources\//)?.[1] ?? "";
    const url = `${base}/realms/${encodeURIComponent(realmName)}/theme-config`;
    const res = await fetch(url, { credentials: "omit" });
    if (res.status === 404) return {};
    if (!res.ok) throw new Error(`theme-config ${res.status}`);
    return res.json();
}
