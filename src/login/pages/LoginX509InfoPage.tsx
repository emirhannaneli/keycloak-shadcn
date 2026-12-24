import { type KcContext } from "../KcContext";
import { useI18n } from "../i18n";
import { KcForm, KcButton, KcCard, KcAlert } from "../components";
import { FileText } from "lucide-react";

export default function LoginX509InfoPage({
    kcContext,
}: {
    kcContext: Extract<KcContext, { pageId: "login-x509-info.ftl" }>;
}) {
    const { i18n } = useI18n({ kcContext });

    const { url, message, x509 } = kcContext;
    const { subjectDN, username, isUserEnabled } = x509.formData;
    const enabled = String(isUserEnabled) === "true";

    return (
        <div className="flex min-h-screen items-center justify-center p-4">
            <KcCard
                kcContext={kcContext}
                title={i18n.msgStr("doLogIn")}
                className="w-full max-w-md [overflow-wrap:anywhere]"
            >
                {message && (message.type !== "warning" || !kcContext.isAppInitiatedAction) && <KcAlert kcContext={kcContext} message={message} className="mb-6" />}

                <div className="flex items-center justify-center mb-6">
                    <FileText className="h-12 w-12 text-primary" />
                </div>

                <dl className="space-y-2 pb-4 text-sm">
                    <dt className="font-medium">{i18n.msg("clientCertificate")}</dt>
                    <dd className="text-muted-foreground break-all">{subjectDN || i18n.msg("noCertificate")}</dd>
                    {enabled && (
                        <>
                            <dt className="font-medium">{i18n.msg("doX509Login")}</dt>
                            <dd className="text-muted-foreground">{username}</dd>
                        </>
                    )}
                </dl>

                <KcForm action={url.loginAction} id="kc-x509-login-info" className="space-y-3">
                    <KcButton type="submit" name="login" value={i18n.msgStr("doContinue")} className="w-full">
                        {i18n.msg("doContinue")}
                    </KcButton>
                    {enabled && (
                        <KcButton type="submit" name="cancel" value={i18n.msgStr("doIgnore")} variant="outline" className="w-full">
                            {i18n.msg("doIgnore")}
                        </KcButton>
                    )}
                </KcForm>
            </KcCard>
        </div>
    );
}


