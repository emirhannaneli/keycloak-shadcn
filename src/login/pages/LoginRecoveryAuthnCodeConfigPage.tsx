import { useState } from "react";
import { useScript } from "keycloakify/login/pages/LoginRecoveryAuthnCodeConfig.useScript";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { type KcContext } from "../KcContext";
import { useI18n } from "../i18n";
import { KcForm, KcButton, KcCard, KcAlert, KcCheckbox } from "../components";

export default function LoginRecoveryAuthnCodeConfigPage({
    kcContext,
}: {
    kcContext: Extract<KcContext, { pageId: "login-recovery-authn-code-config.ftl" }>;
}) {
    const { i18n } = useI18n({ kcContext });
    const { url, message, isAppInitiatedAction, recoveryAuthnCodesConfigBean: codes } = kcContext;
    const [confirmed, setConfirmed] = useState(false);
    const olRecoveryCodesListId = "kc-recovery-codes-list";
    useScript({ olRecoveryCodesListId, i18n });

    return (
        <div className="flex min-h-screen items-center justify-center p-4">
            <KcCard
                kcContext={kcContext}
                title={i18n.msgStr("recovery-code-config-header")}
                className="w-full max-w-md"
            >
                {message && (message.type !== "warning" || !isAppInitiatedAction) && (
                    <KcAlert kcContext={kcContext} message={message} className="mb-4" />
                )}
                <Alert>
                    <AlertTitle>{i18n.msg("recovery-code-config-warning-title")}</AlertTitle>
                    <AlertDescription>{i18n.msg("recovery-code-config-warning-message")}</AlertDescription>
                </Alert>
                <ol id={olRecoveryCodesListId} className="mt-4 rounded-md bg-muted p-3 font-mono text-sm sm:columns-2">
                    {codes.generatedRecoveryAuthnCodesList.map((code, index) => (
                        <li key={index}>
                            <span>{index + 1}:</span> {code.slice(0, 4)}-{code.slice(4, 8)}-{code.slice(8)}
                        </li>
                    ))}
                </ol>
                <div className="my-3 flex flex-wrap justify-center">
                    <KcButton id="printRecoveryCodes" type="button" variant="link" size="sm">
                        {i18n.msg("recovery-codes-print")}
                    </KcButton>
                    <KcButton id="downloadRecoveryCodes" type="button" variant="link" size="sm">
                        {i18n.msg("recovery-codes-download")}
                    </KcButton>
                    <KcButton id="copyRecoveryCodes" type="button" variant="link" size="sm">
                        {i18n.msg("recovery-codes-copy")}
                    </KcButton>
                </div>
                <div className="mb-4 flex items-center gap-2">
                    <Checkbox
                        id="kcRecoveryCodesConfirmationCheck"
                        name="kcRecoveryCodesConfirmationCheck"
                        checked={confirmed}
                        onCheckedChange={checked => setConfirmed(checked === true)}
                    />
                    <Label htmlFor="kcRecoveryCodesConfirmationCheck">{i18n.msg("recovery-codes-confirmation-message")}</Label>
                </div>
                <KcForm action={url.loginAction} method="post" id="kc-recovery-codes-settings-form" className="space-y-4">
                    <input type="hidden" name="generatedRecoveryAuthnCodes" value={codes.generatedRecoveryAuthnCodesAsString} />
                    <input type="hidden" name="generatedAt" value={codes.generatedAt} />
                    <input type="hidden" id="userLabel" name="userLabel" value={i18n.msgStr("recovery-codes-label-default")} />
                    <KcCheckbox name="logout-sessions" label={i18n.msgStr("logoutOtherSessions")} />
                    <KcButton id="saveRecoveryAuthnCodesBtn" type="submit" disabled={!confirmed} className="w-full">
                        {i18n.msg("recovery-codes-action-complete")}
                    </KcButton>
                    {isAppInitiatedAction && (
                        <KcButton id="cancelRecoveryAuthnCodesBtn" type="submit" name="cancel-aia" value="true" formNoValidate variant="outline" className="w-full">
                            {i18n.msg("recovery-codes-action-cancel")}
                        </KcButton>
                    )}
                </KcForm>
            </KcCard>
        </div>
    );
}
