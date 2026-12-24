import { type KcContext } from "../KcContext";
import { PageHeader } from "./PageHeader";
import { useEffect } from "react";
import { useFavicon } from "@/lib/useFavicon";
import { useThemeColors } from "@/lib/useThemeColors";
import { useThemeConfig } from "@/lib/useThemeConfig";
import { ThemeConfigProvider } from "@/lib/themeConfigContext";
import { useInsertScriptTags } from "keycloakify/tools/useInsertScriptTags";
import { loginThemeAuthCheckerPath } from "keycloakify/bin/shared/loginTheme";

interface PageWrapperProps {
    kcContext: KcContext;
    children: React.ReactNode;
}

type Theme = "light" | "dark" | "system";

export function PageWrapper({ kcContext, children }: PageWrapperProps) {
    const themeConfigState = useThemeConfig(kcContext.realm.name, kcContext.url.resourcesPath);
    const themeConfig = themeConfigState.config;
    useFavicon(themeConfig, kcContext);
    useThemeColors(themeConfig);

    // Same scripts as Keycloakify's Template.useInitialize: page scripts (e.g. reCAPTCHA) and
    // the check that continues this login when it was completed in another tab
    const { url, scripts = [], authenticationSession } = kcContext;
    const { insertScriptTags } = useInsertScriptTags({
        componentOrHookName: "PageWrapper",
        scriptTags: [
            ...scripts.map(src => ({ type: "text/javascript" as const, src })),
            {
                type: "module",
                textContent: [
                    `import { startSessionPolling, checkAuthSession } from "${url.resourcesPath}/${loginThemeAuthCheckerPath}";`,
                    `startSessionPolling("${url.ssoLoginInOtherTabsUrl}");`,
                    authenticationSession && `checkAuthSession("${authenticationSession.authSessionIdHash}");`,
                ].filter(Boolean).join("\n"),
            },
        ],
    });
    useEffect(() => insertScriptTags(), []);

    // Preserve theme state during page transitions
    useEffect(() => {
        const applyTheme = () => {
            const stored = localStorage.getItem("theme") as Theme | null;
            const root = document.documentElement;
            
            if (stored === "dark") {
                root.classList.add("dark");
            } else if (stored === "light") {
                root.classList.remove("dark");
            } else {
                // System theme
                const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
                if (prefersDark) {
                    root.classList.add("dark");
                } else {
                    root.classList.remove("dark");
                }
            }
        };

        applyTheme();

        // Listen to system theme changes
        const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
        const handleChange = () => {
            const stored = localStorage.getItem("theme") as Theme | null;
            if (stored === "system" || !stored) {
                applyTheme();
            }
        };

        mediaQuery.addEventListener("change", handleChange);
        return () => mediaQuery.removeEventListener("change", handleChange);
    }, [kcContext.pageId]); // Check theme state when page changes

    return (
        <ThemeConfigProvider value={themeConfigState}>
            <div className="pb-20 [&>div]:min-h-[calc(100vh-5rem)]">{children}</div>
            <PageHeader kcContext={kcContext} />
        </ThemeConfigProvider>
    );
}

