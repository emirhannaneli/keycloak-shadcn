import { type KcContext } from "../KcContext";
import { useI18n } from "../i18n";
import { KcForm, KcButton, KcCard, KcAlert } from "../components";
import { AlertCircle } from "lucide-react";

export default function WebauthnErrorPage({
    kcContext,
}: {
    kcContext: Extract<KcContext, { pageId: "webauthn-error.ftl" }>;
}) {
    const { i18n } = useI18n({ kcContext });

    const { url, message, isAppInitiatedAction, execution } = kcContext;

    return (
        <div className="flex min-h-screen items-center justify-center p-4">
            <KcCard
                kcContext={kcContext}
                title={i18n.msgStr("webauthn-error-title")}
                className="w-full max-w-md"
            >
                {message && (message.type !== "warning" || !isAppInitiatedAction) && (
                    <KcAlert kcContext={kcContext} message={message} className="mb-6" />
                )}

                <div className="flex items-center justify-center mb-6">
                    <AlertCircle className="h-16 w-16 text-destructive" />
                </div>

                <KcForm id="kc-error-credential-form" action={url.loginAction} method="post">
                    <input type="hidden" id="executionValue" name="authenticationExecution" value={execution} />
                    <input type="hidden" id="isSetRetry" name="isSetRetry" value="retry" />
                    <KcButton id="kc-try-again" type="submit" className="w-full">
                        {i18n.msg("doTryAgain")}
                    </KcButton>
                </KcForm>
                {isAppInitiatedAction && (
                    <KcForm id="kc-webauthn-settings-form" action={url.loginAction} method="post">
                        <KcButton id="cancelWebAuthnAIA" type="submit" name="cancel-aia" value="true" formNoValidate variant="outline" className="mt-3 w-full">
                            {i18n.msg("doCancel")}
                        </KcButton>
                    </KcForm>
                )}
            </KcCard>
        </div>
    );
}


