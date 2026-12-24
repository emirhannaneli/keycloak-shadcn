import { type KcContext } from "../KcContext";
import { useI18n } from "../i18n";
import { KcCard, KcButton, KcAlert } from "../components";
import { Home } from "lucide-react";

export default function ErrorPage({ kcContext }: { kcContext: Extract<KcContext, { pageId: "error.ftl" }> }) {
    const { i18n } = useI18n({ kcContext });

    const { message, client, skipLink } = kcContext;

    return (
        <div className="flex min-h-screen items-center justify-center p-4">
            <KcCard
                kcContext={kcContext}
                title={i18n.msgStr("errorTitle")}
                className="w-full max-w-md"
            >
                {message && (
                    <KcAlert
                        kcContext={kcContext}
                        message={{
                            type: "error",
                            summary: message.summary,
                        }}
                        className="mb-6"
                    />
                )}

                {!skipLink && client?.baseUrl && (
                    <KcButton variant="outline" className="w-full" asChild>
                        <a id="backToApplication" href={client.baseUrl}>
                            <Home className="me-2 h-4 w-4" />
                            {i18n.msg("backToApplication")}
                        </a>
                    </KcButton>
                )}
            </KcCard>
        </div>
    );
}

