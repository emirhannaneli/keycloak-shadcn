import { useEffect } from "react";
import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
    type CardProps,
} from "@/components/ui/card";
import { type KcContext } from "../KcContext";
import { useI18n } from "../i18n";
import { cn } from "@/lib/utils";
import { kcSanitize } from "keycloakify/lib/kcSanitize";

interface KcCardProps extends CardProps {
    kcContext?: KcContext;
    title?: string;
    description?: string;
    children?: React.ReactNode;
}

/** The user this login attempt is for, with a link to start over as someone else. */
function AttemptedUser({ kcContext }: { kcContext: KcContext }) {
    const { i18n } = useI18n({ kcContext });
    const { auth, url } = kcContext;

    if (!auth?.showUsername || auth.showResetCredentials) return null;

    return (
        <div className="flex items-center gap-1 pt-1 text-sm">
            <span className="truncate font-medium">{auth.attemptedUsername}</span>
            <Button variant="ghost" size="icon" className="h-7 w-7 flex-shrink-0" asChild>
                <a href={url.loginRestartFlowUrl} title={i18n.msgStr("restartLoginTooltip")}>
                    <RotateCcw className="h-4 w-4" />
                    <span className="sr-only">{i18n.msgStr("restartLoginTooltip")}</span>
                </a>
            </Button>
        </div>
    );
}

function TryAnotherWay({ kcContext }: { kcContext: KcContext }) {
    const { i18n } = useI18n({ kcContext });

    if (!kcContext.auth?.showTryAnotherWayLink) return null;

    return (
        <form action={kcContext.url.loginAction} method="post" className="pt-2 text-center">
            <input type="hidden" name="tryAnotherWay" value="on" />
            <Button type="submit" variant="link">{i18n.msgStr("doTryAnotherWay")}</Button>
        </form>
    );
}

export function KcCard({
    kcContext,
    title,
    description,
    children,
    className,
    ...props
}: KcCardProps) {
    const realm = kcContext?.realm;
    const realmName = realm?.displayName || realm?.name;

    useEffect(() => {
        const text = title?.replace(/<[^>]*>/g, "").trim();
        if (text) document.title = text;
    }, [title]);

    // Check if title is HTML content
    const isHtmlTitle = typeof title === 'string' && (title.includes('<') || title.includes('&'));

    return (
        <Card className={cn("shadow-lg", className)} {...props}>
            {(title || description || realmName) && (
                <CardHeader className="space-y-0.5 pb-2">
                    {title && (
                        <CardTitle 
                            className="text-xl"
                            {...(isHtmlTitle ? { dangerouslySetInnerHTML: { __html: kcSanitize(title) } } : { children: title })}
                        />
                    )}
                    {description && <CardDescription className="text-sm">{description}</CardDescription>}
                    {realmName && realmName !== title && (
                        <CardDescription className="text-xs text-muted-foreground mt-1">
                            {realmName}
                        </CardDescription>
                    )}
                    {kcContext && <AttemptedUser kcContext={kcContext} />}
                </CardHeader>
            )}
            <CardContent className="space-y-2">
                {children}
                {kcContext && <TryAnotherWay kcContext={kcContext} />}
            </CardContent>
        </Card>
    );
}

export { CardContent, CardDescription, CardFooter, CardHeader, CardTitle };

