import { Languages } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { type KcContext } from "../KcContext";
import { useI18n } from "../i18n";

interface LanguageSwitcherProps {
    kcContext: KcContext;
}

const flags: Record<string, string> = {
    en: "🇬🇧",
    tr: "🇹🇷",
    fr: "🇫🇷",
    de: "🇩🇪",
    es: "🇪🇸",
    it: "🇮🇹",
    pt: "🇵🇹",
    ru: "🇷🇺",
    ja: "🇯🇵",
    "zh-CN": "🇨🇳",
};

export function LanguageSwitcher({ kcContext }: LanguageSwitcherProps) {
    const { i18n } = useI18n({ kcContext });
    // The locales enabled on the realm, with the URLs Keycloak generated for them
    const { currentLanguage, enabledLanguages } = i18n;

    if (enabledLanguages.length < 2) return null;

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-9 w-9">
                    <Languages className="h-4 w-4" />
                    <span className="sr-only">{i18n.msgStr("languageSwitch")}</span>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent side="top" align="center" className="max-h-[300px] overflow-y-auto">
                {enabledLanguages.map(({ languageTag, label, href }) => (
                    <DropdownMenuItem key={languageTag} asChild className="cursor-pointer">
                        <a href={href} lang={languageTag}>
                            <span className="me-2 w-6 text-lg">{flags[languageTag]}</span>
                            <span>{label}</span>
                            {languageTag === currentLanguage.languageTag && <span className="ms-auto ps-2">✓</span>}
                        </a>
                    </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
