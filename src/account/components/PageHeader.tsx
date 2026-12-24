import { type ReactNode } from "react";
import { ThemeSwitcher } from "./ThemeSwitcher";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { type KcContext } from "../KcContext";
import { useI18n } from "../i18n";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { ArrowLeft, LogOut, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { type AccountNavbar } from "../utils/accountNavbar";
import { AccountNav } from "./AccountNav";

interface PageHeaderProps {
    kcContext: KcContext;
    navbar: AccountNavbar;
    /** Rendered inside the bar by `topbar` and `sidebar`; `floating` leaves it to the layout. */
    logo: ReactNode;
}

export function PageHeader({ kcContext, navbar, logo }: PageHeaderProps) {
    const { i18n } = useI18n({ kcContext });
    const { url, referrer } = kcContext;

    const controls = (
        <div className="flex flex-shrink-0 items-center gap-1">
            {referrer?.url && (
                <Button variant="ghost" size="icon" className="h-9 w-9" asChild>
                    <a href={referrer.url} title={i18n.msgStr("backTo", referrer.name)}>
                        <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
                        <span className="sr-only">{i18n.msgStr("backTo", referrer.name)}</span>
                    </a>
                </Button>
            )}
            <ThemeSwitcher kcContext={kcContext} />
            <LanguageSwitcher kcContext={kcContext} />
            <Button variant="ghost" size="icon" className="h-9 w-9" asChild>
                <a href={url.getLogoutUrl()} title={i18n.msgStr("doSignOut")}>
                    <LogOut className="h-4 w-4 rtl:rotate-180" />
                    <span className="sr-only">{i18n.msgStr("doSignOut")}</span>
                </a>
            </Button>
        </div>
    );

    const mobileMenu = (
        <Sheet>
            <SheetTrigger asChild>
                <Button
                    variant="ghost"
                    size="icon"
                    className={cn("h-9 w-9 flex-shrink-0", navbar === "sidebar" ? "lg:hidden" : "md:hidden")}
                >
                    <Menu className="h-5 w-5" />
                    <span className="sr-only">{i18n.msgStr("navMenu")}</span>
                </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-72 overflow-y-auto px-4 pb-6 pt-16" aria-describedby={undefined} closeLabel={i18n.msgStr("doClose")}>
                <SheetTitle className="sr-only">{i18n.msgStr("navMenu")}</SheetTitle>
                <AccountNav kcContext={kcContext} variant="list" />
            </SheetContent>
        </Sheet>
    );

    if (navbar === "floating") {
        return (
            <header className="pointer-events-none fixed inset-x-4 top-4 z-50 flex justify-center">
                <div className="pointer-events-auto flex min-h-14 items-center gap-4 rounded-2xl border border-white/20 bg-white/10 px-2 py-2 shadow-2xl backdrop-blur-xl dark:border-white/10 dark:bg-black/10 md:px-3">
                    <div className="hidden md:block">
                        <AccountNav kcContext={kcContext} variant="icons" />
                    </div>
                    {mobileMenu}
                    {controls}
                </div>
            </header>
        );
    }

    return (
        <>
            {navbar === "sidebar" && (
                <aside className="sticky top-0 hidden h-screen w-64 flex-shrink-0 flex-col gap-6 border-e bg-background p-4 lg:flex">
                    {logo}
                    <div className="flex-1 overflow-y-auto">
                        <AccountNav kcContext={kcContext} variant="list" />
                    </div>
                    {controls}
                </aside>
            )}
            <header
                className={cn(
                    "sticky top-0 z-40 flex min-h-14 items-center gap-4 border-b bg-background/80 px-4 py-2 backdrop-blur md:px-6",
                    navbar === "sidebar" && "lg:hidden"
                )}
            >
                {mobileMenu}
                <div className="min-w-0 max-w-48">{logo}</div>
                {navbar === "topbar" && (
                    <div className="hidden flex-1 justify-center md:flex">
                        <AccountNav kcContext={kcContext} variant="bar" />
                    </div>
                )}
                <div className="ms-auto">{controls}</div>
            </header>
        </>
    );
}
