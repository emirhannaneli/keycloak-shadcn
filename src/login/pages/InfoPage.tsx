import { type KcContext } from "../KcContext";
import { useI18n } from "../i18n";
import { KcCard, KcButton, KcAlert } from "../components";

export default function InfoPage({ kcContext }: { kcContext: Extract<KcContext, { pageId: "info.ftl" }> }) {
    const { i18n } = useI18n({ kcContext });

    const { message, messageHeader, actionUri, requiredActions, skipLink, pageRedirectUri, client } = kcContext;
    const href = pageRedirectUri || actionUri || client?.baseUrl;

    return (
        <div className="flex min-h-screen items-center justify-center p-4">
            <KcCard
                kcContext={kcContext}
                title={messageHeader ? i18n.advancedMsgStr(messageHeader) : message.summary}
                className="w-full max-w-md"
            >
                <KcAlert kcContext={kcContext} message={message} className="mb-6" />
                {requiredActions && requiredActions.length > 0 && (
                    <ul className="list-disc space-y-1 pb-4 ps-5 text-sm text-muted-foreground">
                        {requiredActions.map(action => (
                            <li key={action}>{i18n.advancedMsgStr(`requiredAction.${action}`)}</li>
                        ))}
                    </ul>
                )}
                {!skipLink && href && (
                    <KcButton className="w-full" asChild>
                        <a href={href}>
                            {i18n.msg(!pageRedirectUri && actionUri ? "proceedWithAction" : "backToApplication")}
                        </a>
                    </KcButton>
                )}
            </KcCard>
        </div>
    );
}

