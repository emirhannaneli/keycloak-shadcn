import { type KcContext } from "../KcContext";
import { useI18n } from "../i18n";
import { KcForm, KcButton, KcCard, KcAlert } from "../components";
import { Link2 } from "lucide-react";

export default function LoginIdpLinkConfirmOverridePage({
    kcContext,
}: {
    kcContext: Extract<KcContext, { pageId: "login-idp-link-confirm-override.ftl" }>;
}) {
    const { i18n } = useI18n({ kcContext });

    const { url, message, idpDisplayName } = kcContext;

    return (
        <div className="flex min-h-screen items-center justify-center p-4">
            <KcCard
                kcContext={kcContext}
                title={i18n.msgStr("confirmOverrideIdpTitle")}
                className="w-full max-w-md"
            >
                {message && (message.type !== "warning" || !kcContext.isAppInitiatedAction) && <KcAlert kcContext={kcContext} message={message} className="mb-6" />}

                <div className="flex items-center justify-center mb-6">
                    <Link2 className="h-16 w-16 text-primary" />
                </div>

                <p className="pb-4 text-sm">
                    {i18n.msg("pageExpiredMsg1")}{" "}
                    <a id="loginRestartLink" href={url.loginRestartFlowUrl} className="text-primary underline">
                        {i18n.msg("doClickHere")}
                    </a>
                </p>

                <KcForm
                    action={url.loginAction}
                    method="post"
                    id="kc-idp-link-confirm-override-form"
                >
                    <div className="space-y-3">
                        <KcButton
                            kcContext={kcContext}
                            type="submit"
                            name="submitAction"
                            value="confirmOverride"
                            className="w-full h-auto whitespace-normal"
                        >
                            {i18n.msg("confirmOverrideIdpContinue", idpDisplayName)}
                        </KcButton>
                    </div>
                </KcForm>
            </KcCard>
        </div>
    );
}

