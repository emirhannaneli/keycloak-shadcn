import { useScript } from "keycloakify/login/pages/WebauthnAuthenticate.useScript";
import { type KcContext } from "../KcContext";
import { useI18n, type I18n } from "../i18n";
import { KcForm, KcButton, KcCard, KcAlert } from "../components";
import { Fingerprint } from "lucide-react";

export default function WebauthnAuthenticatePage({
    kcContext,
}: {
    kcContext: Extract<KcContext, { pageId: "webauthn-authenticate.ftl" }>;
}) {
    const { i18n } = useI18n({ kcContext });
    const authButtonId = "authenticateWebAuthnButton";
    useScript({ authButtonId, kcContext, i18n });

    return (
        <WebauthnForm kcContext={kcContext} i18n={i18n}>
            <KcButton id={authButtonId} type="button" autoFocus className="w-full">
                {i18n.msg("webauthn-doAuthenticate")}
            </KcButton>
        </WebauthnForm>
    );
}

export function WebauthnForm({ kcContext, i18n, children }: {
    kcContext: Extract<KcContext, { pageId: "webauthn-authenticate.ftl" | "login-passkeys-conditional-authenticate.ftl" }>;
    i18n: I18n;
    children: React.ReactNode;
}) {
    const { url, message, realm, registrationDisabled, shouldDisplayAuthenticators } = kcContext;
    const authenticators = kcContext.authenticators?.authenticators;
    const passkey = kcContext.pageId === "login-passkeys-conditional-authenticate.ftl";

    return (
        <div className="flex min-h-screen items-center justify-center p-4">
            <KcCard
                kcContext={kcContext}
                title={i18n.msgStr(passkey ? "passkey-login-title" : "webauthn-login-title")}
                className="w-full max-w-md"
            >
                {message && (message.type !== "warning" || !kcContext.isAppInitiatedAction) && (
                    <KcAlert kcContext={kcContext} message={message} className="mb-6" />
                )}
                <div className="flex items-center justify-center mb-6">
                    <Fingerprint className="h-12 w-12 text-primary" />
                </div>

                <KcForm id="webauth" action={url.loginAction} method="post">
                    {["clientDataJSON", "authenticatorData", "signature", "credentialId", "userHandle", "error"].map(name => (
                        <input key={name} type="hidden" id={name} name={name} />
                    ))}
                </KcForm>
                {authenticators && (
                    <form id="authn_select">
                        {authenticators.map(({ credentialId }) => (
                            <input key={credentialId} type="hidden" name="authn_use_chk" value={credentialId} />
                        ))}
                    </form>
                )}
                {shouldDisplayAuthenticators && authenticators && (
                    <div className="space-y-3 pb-4 text-sm">
                        {authenticators.length > 1 && (
                            <p>{i18n.msg(passkey ? "passkey-available-authenticators" : "webauthn-available-authenticators")}</p>
                        )}
                        {authenticators.map(({ credentialId, label, transports, createdAt }, index) => (
                            <div key={credentialId} id={`kc-webauthn-authenticator-item-${index}`} className="break-words text-muted-foreground">
                                <p className="font-medium text-foreground">{i18n.advancedMsgStr(label)}</p>
                                {transports?.displayNameProperties?.map(key => i18n.advancedMsgStr(key)).join(", ")}
                                <p>{i18n.msg(passkey ? "passkey-createdAt-label" : "webauthn-createdAt-label")} {createdAt}</p>
                            </div>
                        ))}
                    </div>
                )}
                {children}
                {realm.registrationAllowed && !registrationDisabled && (
                    <div id="kc-registration" className="mt-4 text-center text-sm">
                        {i18n.msg("noAccount")}{" "}
                        <a className="underline" href={url.registrationUrl}>{i18n.msg("doRegister")}</a>
                    </div>
                )}
            </KcCard>
        </div>
    );
}
