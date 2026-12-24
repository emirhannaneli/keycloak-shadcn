import { type KcContext } from "../KcContext";
import { useI18n } from "../i18n";
import { KcCard, KcAlert } from "../components";
import { Clock } from "lucide-react";

export default function LoginPageExpiredPage({
    kcContext,
}: {
    kcContext: Extract<KcContext, { pageId: "login-page-expired.ftl" }>;
}) {
    const { i18n } = useI18n({ kcContext });

    const { url, message } = kcContext;

    return (
        <div className="flex min-h-screen items-center justify-center p-4">
            <KcCard
                kcContext={kcContext}
                title={i18n.msgStr("pageExpiredTitle")}
                className="w-full max-w-md"
            >
                {message && (message.type !== "warning" || !kcContext.isAppInitiatedAction) && <KcAlert kcContext={kcContext} message={message} className="mb-6" />}

                <div className="flex items-center justify-center mb-6">
                    <Clock className="h-16 w-16 text-muted-foreground" />
                </div>

                <p className="text-sm">
                    {i18n.msg("pageExpiredMsg1")}{" "}
                    <a id="loginRestartLink" href={url.loginRestartFlowUrl} className="text-primary underline">
                        {i18n.msg("doClickHere")}
                    </a>
                </p>
                <p className="text-sm">
                    {i18n.msg("pageExpiredMsg2")}{" "}
                    <a id="loginContinueLink" href={url.loginAction} className="text-primary underline">
                        {i18n.msg("doClickHere")}
                    </a>
                </p>
            </KcCard>
        </div>
    );
}


