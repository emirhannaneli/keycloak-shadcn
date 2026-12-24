import { type KcContext } from "../KcContext";
import { useI18n } from "../i18n";
import { cn } from "@/lib/utils";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import { User, Lock, Shield, Link2, Monitor, Grid, FileText } from "lucide-react";

interface AccountNavProps {
    kcContext: KcContext;
    /** icons: icon row. bar: labels on wide screens, icons below. list: vertical icons with labels. */
    variant: "icons" | "bar" | "list";
}

export function AccountNav({ kcContext, variant }: AccountNavProps) {
    const { i18n } = useI18n({ kcContext });
    const { url, features } = kcContext;

    // Same visibility rules as Keycloak's own account template
    const items = [
        { pageId: "account.ftl", label: i18n.msgStr("account"), icon: User, href: url.accountUrl },
        features.passwordUpdateSupported && { pageId: "password.ftl", label: i18n.msgStr("password"), icon: Lock, href: url.passwordUrl },
        { pageId: "totp.ftl", label: i18n.msgStr("authenticator"), icon: Shield, href: url.totpUrl },
        features.identityFederation && { pageId: "federatedIdentity.ftl", label: i18n.msgStr("federatedIdentity"), icon: Link2, href: url.socialUrl },
        { pageId: "sessions.ftl", label: i18n.msgStr("sessions"), icon: Monitor, href: url.sessionsUrl },
        { pageId: "applications.ftl", label: i18n.msgStr("applications"), icon: Grid, href: url.applicationsUrl },
        features.log && { pageId: "log.ftl", label: i18n.msgStr("log"), icon: FileText, href: url.logUrl },
    ].filter(item => item !== false);

    return (
        <TooltipProvider>
            <nav className={cn("flex gap-1", variant === "list" ? "flex-col" : "items-center", variant === "icons" && "gap-2")}>
                {items.map(({ pageId, label, icon: Icon, href }) => {
                    const isActive = kcContext.pageId === pageId;

                    const link = (
                        <a
                            key={pageId}
                            href={href}
                            aria-current={isActive ? "page" : undefined}
                            className={cn(
                                "flex items-center gap-2 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-all",
                                variant === "icons" && "border backdrop-blur-md",
                                isActive
                                    ? "border-transparent bg-primary text-primary-foreground"
                                    : variant === "icons"
                                      ? "border-white/20 bg-white/10 text-foreground hover:bg-white/20 hover:shadow-lg dark:border-white/10 dark:bg-black/10 dark:hover:bg-black/20"
                                      : "text-foreground hover:bg-accent hover:text-accent-foreground",
                                isActive && variant === "icons" && "scale-105 shadow-xl ring-2 ring-primary/50 brightness-110 dark:ring-primary/40"
                            )}
                        >
                            <Icon className={cn("h-5 w-5 flex-shrink-0", variant === "bar" && "xl:hidden")} />
                            <span className={cn(variant === "icons" && "sr-only", variant === "bar" && "sr-only xl:not-sr-only")}>
                                {label}
                            </span>
                        </a>
                    );

                    if (variant === "list") return link;

                    return (
                        <Tooltip key={pageId}>
                            <TooltipTrigger asChild>{link}</TooltipTrigger>
                            <TooltipContent className={cn(variant === "bar" && "xl:hidden")}>
                                <p>{label}</p>
                            </TooltipContent>
                        </Tooltip>
                    );
                })}
            </nav>
        </TooltipProvider>
    );
}
