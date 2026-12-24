import { type KcContext } from "../KcContext";
import { Logo } from "@/components/Logo";
import { keycloakThemeConfig } from "config";
import { useThemeConfigContext, useThemeConfigReady } from "@/lib/themeConfigContext";
import { cn } from "@/lib/utils";
import { resolveAccountNavbar } from "../utils/accountNavbar";
import { PageHeader } from "./PageHeader";

interface AccountLayoutProps {
    kcContext: KcContext;
    children: React.ReactNode;
}

export function AccountLayout({ kcContext, children }: AccountLayoutProps) {
    const { url, themeName } = kcContext as KcContext & { themeName?: string };
    const themeConfig = useThemeConfigContext();
    const ready = useThemeConfigReady();
    const navbar = resolveAccountNavbar(themeConfig.accountNavbar);
    const heightPx = parseInt(themeConfig.logoHeightAccount ?? "0", 10) || undefined;

    const getResourcePath = (path: string) => {
        if (import.meta.env.DEV) {
            return `/${path}`; // served from public/
        }
        let resourcesPath = (url as unknown as { resourcesPath?: string }).resourcesPath;
        const defaultThemeName = themeName || keycloakThemeConfig.themeName;
        if (!resourcesPath) {
            resourcesPath = `/resources/${defaultThemeName}`;
        }
        if (resourcesPath.includes("/account/")) {
            return `${resourcesPath}/dist/${path}`;
        }
        return `${resourcesPath}/account/${defaultThemeName}/dist/${path}`;
    };

    const logo = (
        <Logo
            kcContext={kcContext as unknown as { realm?: { displayNameHtml?: string } }}
            defaultLight="img/keycloak-logo-text.png"
            getResourcePath={getResourcePath}
            alt="Logo"
            className={cn("max-w-full", navbar === "floating" ? "h-12" : "h-8")}
            heightPx={heightPx}
        />
    );

    return (
        // Hidden until the realm's config is known: the navbar must not jump from one layout to another
        <div className={cn("flex min-h-screen flex-col", navbar === "sidebar" && "lg:flex-row", !ready && "opacity-0")}>
            <PageHeader kcContext={kcContext} navbar={navbar} logo={logo} />
            {navbar === "floating" && <div className="flex justify-center px-4 pt-28">{logo}</div>}
            <main className="flex w-full min-w-0 flex-1 items-center justify-center px-4 pb-6 pt-4 md:px-6">
                <div className="w-full max-w-4xl">
                    {children}
                </div>
            </main>
        </div>
    );
}
