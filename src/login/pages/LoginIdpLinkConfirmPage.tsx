import { type KcContext } from "../KcContext";
import { useI18n } from "../i18n";
import { KcForm, KcButton, KcCard, KcAlert } from "../components";
import { Link2 } from "lucide-react";

export default function LoginIdpLinkConfirmPage({
    kcContext,
}: {
    kcContext: Extract<KcContext, { pageId: "login-idp-link-confirm.ftl" }>;
}) {
    const { i18n } = useI18n({ kcContext });

    const { url, message, idpAlias } = kcContext;

    return (
        <div className="flex min-h-screen items-center justify-center p-4">
            <KcCard
                kcContext={kcContext}
                title={i18n.msgStr("confirmLinkIdpTitle")}
                className="w-full max-w-md"
            >
                {message && (message.type !== "warning" || !kcContext.isAppInitiatedAction) && <KcAlert kcContext={kcContext} message={message} className="mb-6" />}

                <div className="flex items-center justify-center mb-6">
                    <Link2 className="h-16 w-16 text-primary" />
                </div>

                <KcForm
                    action={url.loginAction}
                    method="post"
                    id="kc-idp-link-confirm-form"
                >
                    <div className="space-y-3">
                        <KcButton
                            kcContext={kcContext}
                            type="submit"
                            name="submitAction"
                            value="updateProfile"
                            className="w-full h-auto whitespace-normal"
                        >
                            {i18n.msgStr("confirmLinkIdpReviewProfile")}
                        </KcButton>
                        <KcButton
                            kcContext={kcContext}
                            type="submit"
                            name="submitAction"
                            value="linkAccount"
                            variant="outline"
                            className="w-full h-auto whitespace-normal"
                        >
                            {i18n.msg("confirmLinkIdpContinue", idpAlias)}
                        </KcButton>
                    </div>
                </KcForm>
            </KcCard>
        </div>
    );
}

