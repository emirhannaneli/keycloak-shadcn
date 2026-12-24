import { type KcContext } from "../KcContext";
import { useI18n } from "../i18n";
import { KcCard, KcAlert } from "../components";
import { Mail, Link2 } from "lucide-react";

export default function LoginIdpLinkEmailPage({
    kcContext,
}: {
    kcContext: Extract<KcContext, { pageId: "login-idp-link-email.ftl" }>;
}) {
    const { i18n } = useI18n({ kcContext });

    const { url, message, idpAlias, brokerContext, realm } = kcContext;

    return (
        <div className="flex min-h-screen items-center justify-center p-4">
            <KcCard
                kcContext={kcContext}
                title={i18n.msgStr("emailLinkIdpTitle", idpAlias)}
                className="w-full max-w-md [overflow-wrap:anywhere]"
            >
                {message && (message.type !== "warning" || !kcContext.isAppInitiatedAction) && <KcAlert kcContext={kcContext} message={message} className="mb-4" />}

                <div className="flex items-center justify-center mb-6">
                    <div className="relative">
                        <Link2 className="h-12 w-12 text-primary" />
                        <Mail className="absolute -bottom-1 -right-1 h-6 w-6 text-primary" />
                    </div>
                </div>

                <p className="text-sm">{i18n.msg("emailLinkIdp1", idpAlias, brokerContext.username, realm.displayName)}</p>
                <p className="text-sm">
                    {i18n.msg("emailLinkIdp2")}{" "}
                    <a href={url.loginAction} className="text-primary underline">{i18n.msg("doClickHere")}</a>{" "}
                    {i18n.msg("emailLinkIdp3")}
                </p>
                <p className="text-sm">
                    {i18n.msg("emailLinkIdp4")}{" "}
                    <a href={url.loginAction} className="text-primary underline">{i18n.msg("doClickHere")}</a>{" "}
                    {i18n.msg("emailLinkIdp5")}
                </p>
            </KcCard>
        </div>
    );
}

