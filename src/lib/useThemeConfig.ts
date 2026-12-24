import { useEffect, useState } from "react";
import {
    fetchThemeConfig,
    readCache,
    writeCache,
    type ThemeConfig,
} from "./themeConfig";

export type ThemeConfigState = {
    config: ThemeConfig;
    /** False until the realm's config is known, so nothing default-branded is painted first. */
    ready: boolean;
};

/** Longest time a first-time visitor waits for a slow SPI before the defaults are shown. */
const READY_TIMEOUT_MS = 1500;

/**
 * React hook that returns the realm's theme config. Initialises from the
 * localStorage cache synchronously on first render, then triggers a fetch and
 * updates state when the fresh data lands. On fetch failure the previous
 * cached value is kept (no flicker to defaults on a transient outage).
 *
 * Intended to be called from each theme's PageWrapper exactly once; the result
 * is then exposed to descendants via ThemeConfigContext.
 */
export function useThemeConfig(
    realmName: string,
    resourcesPath: string | undefined
): ThemeConfigState {
    const [state, setState] = useState<ThemeConfigState>(() => {
        const cached = readCache(realmName);
        return { config: cached ?? {}, ready: cached !== null };
    });

    useEffect(() => {
        let cancelled = false;
        const markReady = () => {
            if (!cancelled) setState(s => (s.ready ? s : { ...s, ready: true }));
        };
        const timeout = setTimeout(markReady, READY_TIMEOUT_MS);

        fetchThemeConfig(realmName, resourcesPath)
            .then(config => {
                if (cancelled) return;
                setState({ config, ready: true });
                writeCache(realmName, config);
            })
            .catch(() => {
                // Network outage, server error, etc. — keep the previous state, and
                // remember "no config" so the next page does not wait for the SPI again
                if (readCache(realmName) === null) writeCache(realmName, {});
                markReady();
            });
        return () => {
            cancelled = true;
            clearTimeout(timeout);
        };
    }, [realmName, resourcesPath]);

    return state;
}
