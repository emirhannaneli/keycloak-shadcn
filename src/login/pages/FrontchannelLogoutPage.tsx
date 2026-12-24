import { useEffect, useState } from "react";
import { type KcContext } from "../KcContext";
import { useI18n } from "../i18n";
import { KcCard, KcAlert, KcButton } from "../components";
import { LogOut } from "lucide-react";

export default function FrontchannelLogoutPage({
    kcContext,
}: {
    kcContext: Extract<KcContext, { pageId: "frontchannel-logout.ftl" }>;
}) {
    const { i18n } = useI18n({ kcContext });

    const { logout, message } = kcContext;
    const [loaded, setLoaded] = useState(0);

    useEffect(() => {
        if (logout.logoutRedirectUri && loaded === logout.clients.length) {
            window.location.replace(logout.logoutRedirectUri);
        }
    }, [loaded, logout]);

    return (
        <div className="flex min-h-screen items-center justify-center p-4">
            <KcCard
                kcContext={kcContext}
                title={i18n.msgStr("frontchannel-logout.title")}
                className="w-full max-w-md [overflow-wrap:anywhere]"
            >
                {message && (message.type !== "warning" || !kcContext.isAppInitiatedAction) && <KcAlert kcContext={kcContext} message={message} />}
                <div className="flex flex-col items-center justify-center py-8">
                    <LogOut className="h-12 w-12 text-primary mb-4" />
                    <p className="text-center text-sm">{i18n.msg("frontchannel-logout.message")}</p>
                    <ul className="text-sm text-muted-foreground">
                        {logout.clients.map(client => (
                            <li key={client.name}>
                                {client.name}
                                <iframe
                                    hidden
                                    title={client.name}
                                    src={client.frontChannelLogoutUrl}
                                    onLoad={() => setLoaded(count => count + 1)}
                                />
                            </li>
                        ))}
                    </ul>
                </div>
                {logout.logoutRedirectUri !== undefined && (
                    <KcButton className="w-full" asChild>
                        <a href={logout.logoutRedirectUri}>{i18n.msg("doContinue")}</a>
                    </KcButton>
                )}
            </KcCard>
        </div>
    );
}

