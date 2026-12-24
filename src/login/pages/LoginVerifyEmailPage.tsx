import { type KcContext } from "../KcContext";
import { useI18n } from "../i18n";
import { KcCard, KcAlert } from "../components";
import { Mail, CheckCircle2 } from "lucide-react";

export default function LoginVerifyEmailPage({
    kcContext,
}: {
    kcContext: Extract<KcContext, { pageId: "login-verify-email.ftl" }>;
}) {
    const { i18n } = useI18n({ kcContext });

    const { message, user, url } = kcContext;

    return (
        <div className="flex min-h-screen items-center justify-center p-4">
            <KcCard
                kcContext={kcContext}
                title={i18n.msgStr("emailVerifyTitle")}
                className="w-full max-w-md [overflow-wrap:anywhere]"
            >
                {message && (message.type !== "warning" || !kcContext.isAppInitiatedAction) && <KcAlert kcContext={kcContext} message={message} className="mb-6" />}

                <div className="space-y-4">
                    <div className="flex items-center justify-center">
                        {message?.type === "success" ? (
                            <CheckCircle2 className="h-16 w-16 text-green-500" />
                        ) : (
                            <Mail className="h-16 w-16 text-primary" />
                        )}
                    </div>

                    <p className="text-sm">{i18n.msg("emailVerifyInstruction1", user?.email ?? "")}</p>
                    <p className="text-sm">
                        {i18n.msg("emailVerifyInstruction2")}<br />
                        <a href={url.loginAction} className="text-primary underline">{i18n.msg("doClickHere")}</a>{" "}
                        {i18n.msg("emailVerifyInstruction3")}
                    </p>
                </div>
            </KcCard>
        </div>
    );
}

