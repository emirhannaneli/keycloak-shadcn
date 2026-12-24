import { createContext, useContext, type ReactNode } from "react";
import type { ThemeConfig } from "./themeConfig";
import type { ThemeConfigState } from "./useThemeConfig";

const ThemeConfigContext = createContext<ThemeConfigState>({ config: {}, ready: true });

export function ThemeConfigProvider({
    value,
    children,
}: {
    value: ThemeConfigState;
    children: ReactNode;
}) {
    return (
        <ThemeConfigContext.Provider value={value}>
            {children}
        </ThemeConfigContext.Provider>
    );
}

/**
 * Consumes the ThemeConfig provided by the nearest PageWrapper. Returns an
 * empty object when no provider is present (e.g., in isolated unit tests).
 */
export function useThemeConfigContext(): ThemeConfig {
    return useContext(ThemeConfigContext).config;
}

/** False while the realm's config is still unknown: do not paint default branding yet. */
export function useThemeConfigReady(): boolean {
    return useContext(ThemeConfigContext).ready;
}
