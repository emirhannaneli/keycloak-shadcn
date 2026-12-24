import { useScript } from "keycloakify/login/pages/WebauthnRegister.useScript";
import { type KcContext } from "../KcContext";
import { useI18n } from "../i18n";
import { KcForm, KcButton, KcCard, KcAlert, KcCheckbox } from "../components";
import { Fingerprint } from "lucide-react";

export default function WebauthnRegisterPage({
    kcContext,
}: {
    kcContext: Extract<KcContext, { pageId: "webauthn-register.ftl" }>;
}) {
    const { i18n } = useI18n({ kcContext });

    const { url, message, isAppInitiatedAction, isSetRetry } = kcContext;
    const authButtonId = "authenticateWebAuthnButton";
    useScript({ authButtonId, kcContext, i18n });

    return (
        <div className="flex min-h-screen items-center justify-center p-4">
            <KcCard
                kcContext={kcContext}
                title={i18n.msgStr("webauthn-registration-title")}
                className="w-full max-w-md"
            >
                {message && (message.type !== "warning" || !isAppInitiatedAction) && (
                    <KcAlert kcContext={kcContext} message={message} className="mb-6" />
                )}

                <div className="flex items-center justify-center mb-6">
                    <Fingerprint className="h-12 w-12 text-primary" />
                </div>

                <KcForm id="register" action={url.loginAction} method="post" className="pb-2">
                    {["clientDataJSON", "attestationObject", "publicKeyCredentialId", "authenticatorLabel", "transports", "authenticatorAttachment", "error"].map(name => (
                        <input key={name} type="hidden" id={name} name={name} />
                    ))}
                    <KcCheckbox name="logout-sessions" label={i18n.msgStr("logoutOtherSessions")} />
                </KcForm>
                <KcButton id={authButtonId} type="submit" className="w-full">
                    <Fingerprint className="mr-2 h-4 w-4" />
                    {i18n.msg("doRegisterSecurityKey")}
                </KcButton>
                {!isSetRetry && isAppInitiatedAction && (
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


