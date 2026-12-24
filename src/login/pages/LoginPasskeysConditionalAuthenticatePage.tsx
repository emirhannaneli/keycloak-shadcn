import { useScript } from "keycloakify/login/pages/LoginPasskeysConditionalAuthenticate.useScript";
import { Label } from "@/components/ui/label";
import { type KcContext } from "../KcContext";
import { useI18n } from "../i18n";
import { KcButton, KcInput } from "../components";
import { WebauthnForm } from "./WebauthnAuthenticatePage";

export default function LoginPasskeysConditionalAuthenticatePage({
    kcContext,
}: {
    kcContext: Extract<KcContext, { pageId: "login-passkeys-conditional-authenticate.ftl" }>;
}) {
    const { i18n } = useI18n({ kcContext });
    const { url, realm, login, usernameHidden, messagesPerField } = kcContext;
    const authButtonId = "authenticateWebAuthnButton";
    const invalid = messagesPerField.existsError("username");
    useScript({ authButtonId, kcContext, i18n });

    return (
        <WebauthnForm kcContext={kcContext} i18n={i18n}>
            {realm.password && (
                <form id="kc-form-login" action={url.loginAction} method="post" style={{ display: "none" }}>
                    {!usernameHidden && (
                        <div className="space-y-2">
                            <Label htmlFor="username">{i18n.msg("passkey-autofill-select")}</Label>
                            <KcInput
                                id="username"
                                name="username"
                                autoFocus
                                defaultValue={login.username ?? ""}
                                autoComplete="username webauthn"
                                aria-invalid={invalid}
                                aria-describedby={invalid ? "input-error-username" : undefined}
                            />
                            {invalid && (
                                <span id="input-error-username" className="text-sm text-destructive" aria-live="polite">
                                    {messagesPerField.get("username")}
                                </span>
                            )}
                        </div>
                    )}
                </form>
            )}
            <div id="kc-form-passkey-button" style={{ display: "none" }}>
                <KcButton id={authButtonId} type="button" autoFocus className="w-full">
                    {i18n.msg("passkey-doAuthenticate")}
                </KcButton>
            </div>
        </WebauthnForm>
    );
}
