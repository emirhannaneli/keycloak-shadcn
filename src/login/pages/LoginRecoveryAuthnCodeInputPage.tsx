import { type KcContext } from "../KcContext";
import { useI18n } from "../i18n";
import { KcForm, KcInput, KcButton, KcCard, KcAlert } from "../components";
import { Label } from "@/components/ui/label";
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import { KeyRound } from "lucide-react";

export default function LoginRecoveryAuthnCodeInputPage({
    kcContext,
}: {
    kcContext: Extract<KcContext, { pageId: "login-recovery-authn-code-input.ftl" }>;
}) {
    const { i18n } = useI18n({ kcContext });

    const { url, messagesPerField, message, recoveryAuthnCodesInputBean } = kcContext;
    const invalid = messagesPerField.existsError("recoveryCodeInput");

    return (
        <div className="flex min-h-screen items-center justify-center p-4">
            <KcCard
                kcContext={kcContext}
                title={i18n.msgStr("auth-recovery-code-header")}
                className="w-full max-w-md"
            >
                {!invalid && message && (message.type !== "warning" || !kcContext.isAppInitiatedAction) && (
                    <KcAlert kcContext={kcContext} message={message} className="mb-4" />
                )}

                <div className="flex items-center justify-center mb-6">
                    <KeyRound className="h-12 w-12 text-primary" />
                </div>

                <KcForm action={url.loginAction} method="post" id="kc-recovery-code-login-form" className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="recoveryCodeInput">
                            {i18n.msg("auth-recovery-code-prompt", String(recoveryAuthnCodesInputBean.codeNumber))}
                        </Label>
                        <KcInput
                            id="recoveryCodeInput"
                            name="recoveryCodeInput"
                            autoComplete="off"
                            autoFocus
                            aria-invalid={invalid}
                            aria-describedby={invalid ? "input-error" : undefined}
                        />
                        {invalid && (
                            <span
                                id="input-error"
                                className="text-sm text-destructive"
                                aria-live="polite"
                                dangerouslySetInnerHTML={{ __html: kcSanitize(messagesPerField.get("recoveryCodeInput")) }}
                            />
                        )}
                    </div>
                    <KcButton type="submit" id="kc-login" name="login" value={i18n.msgStr("doLogIn")} className="w-full">
                        {i18n.msg("doLogIn")}
                    </KcButton>
                </KcForm>
            </KcCard>
        </div>
    );
}


