import { type KcContext } from "../KcContext";
import { useI18n } from "../i18n";
import { KcForm, KcInput, KcButton, KcCard, KcAlert, KcCheckbox } from "../components";
import { Label } from "@/components/ui/label";
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import { Separator } from "@/components/ui/separator";

export default function LoginConfigTotpPage({
    kcContext,
}: {
    kcContext: Extract<KcContext, { pageId: "login-config-totp.ftl" }>;
}) {
    const { i18n } = useI18n({ kcContext });
    const { url, messagesPerField, message, totp, mode, isAppInitiatedAction } = kcContext;
    const { policy } = totp;
    const invalidCode = messagesPerField.existsError("totp");
    const invalidLabel = messagesPerField.existsError("userLabel");
    const needsLabel = totp.otpCredentials.length > 0;

    return (
        <div className="flex min-h-screen items-center justify-center p-4">
            <KcCard
                kcContext={kcContext}
                title={i18n.msgStr("loginTotpTitle")}
                className="w-full max-w-md"
            >
                {!invalidCode && !invalidLabel && message && (message.type !== "warning" || !isAppInitiatedAction) && (
                    <KcAlert kcContext={kcContext} message={message} className="mb-4" />
                )}
                <ol id="kc-totp-settings" className="list-decimal space-y-4 ps-5 text-sm">
                    <li>
                        <p>{i18n.msg("loginTotpStep1")}</p>
                        <ul id="kc-totp-supported-apps" className="list-disc ps-5 text-muted-foreground">
                            {totp.supportedApplications.map(app => <li key={app}>{i18n.advancedMsgStr(app)}</li>)}
                        </ul>
                    </li>
                    {mode === "manual" ? (
                        <>
                            <li className="space-y-2">
                                <p>{i18n.msg("loginTotpManualStep2")}</p>
                                <p id="kc-totp-secret-key" className="break-all rounded-md bg-muted p-3 font-mono">
                                    {totp.totpSecretEncoded}
                                </p>
                                <a href={totp.qrUrl} id="mode-barcode" className="underline">{i18n.msg("loginTotpScanBarcode")}</a>
                            </li>
                            <li>
                                <p>{i18n.msg("loginTotpManualStep3")}</p>
                                <ul className="text-muted-foreground">
                                    <li id="kc-totp-type">{i18n.msg("loginTotpType")}: {i18n.msg(`loginTotp.${policy.type}`)}</li>
                                    <li id="kc-totp-algorithm">{i18n.msg("loginTotpAlgorithm")}: {policy.getAlgorithmKey()}</li>
                                    <li id="kc-totp-digits">{i18n.msg("loginTotpDigits")}: {policy.digits}</li>
                                    {policy.type === "totp" ? (
                                        <li id="kc-totp-period">{i18n.msg("loginTotpInterval")}: {policy.period}</li>
                                    ) : (
                                        <li id="kc-totp-counter">{i18n.msg("loginTotpCounter")}: {policy.initialCounter}</li>
                                    )}
                                </ul>
                            </li>
                        </>
                    ) : (
                        <li>
                            <p>{i18n.msg("loginTotpStep2")}</p>
                            <img
                                id="kc-totp-secret-qr-code"
                                src={`data:image/png;base64,${totp.totpSecretQrCode}`}
                                alt={i18n.msgStr("loginTotpStep2")}
                                className="mx-auto my-2 max-w-full"
                            />
                            <a href={totp.manualUrl} id="mode-manual" className="underline">{i18n.msg("loginTotpUnableToScan")}</a>
                        </li>
                    )}
                    <li>
                        <p>{i18n.msg("loginTotpStep3")}</p>
                        <p>{i18n.msg("loginTotpStep3DeviceName")}</p>
                    </li>
                </ol>
                <Separator className="my-4" />

                <KcForm action={url.loginAction} method="post" id="kc-totp-settings-form" className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="totp">{i18n.msg("authenticatorCode")} *</Label>
                        <KcInput
                            id="totp"
                            name="totp"
                            autoComplete="off"
                            inputMode="numeric"
                            aria-required
                            aria-invalid={invalidCode}
                            aria-describedby={invalidCode ? "input-error-otp-code" : undefined}
                        />
                        {invalidCode && (
                            <span
                                id="input-error-otp-code"
                                className="text-sm text-destructive"
                                aria-live="polite"
                                dangerouslySetInnerHTML={{ __html: kcSanitize(messagesPerField.get("totp")) }}
                            />
                        )}
                    </div>
                    <input type="hidden" id="totpSecret" name="totpSecret" value={totp.totpSecret} />
                    {mode && <input type="hidden" id="mode" name="mode" value={mode} />}
                    <div className="space-y-2">
                        <Label htmlFor="userLabel">{i18n.msg("loginTotpDeviceName")}{needsLabel && " *"}</Label>
                        <KcInput
                            id="userLabel"
                            name="userLabel"
                            autoComplete="off"
                            aria-required={needsLabel}
                            aria-invalid={invalidLabel}
                            aria-describedby={invalidLabel ? "input-error-otp-label" : undefined}
                        />
                        {invalidLabel && (
                            <span
                                id="input-error-otp-label"
                                className="text-sm text-destructive"
                                aria-live="polite"
                                dangerouslySetInnerHTML={{ __html: kcSanitize(messagesPerField.get("userLabel")) }}
                            />
                        )}
                    </div>
                    <KcCheckbox name="logout-sessions" label={i18n.msgStr("logoutOtherSessions")} />
                    <div className="flex gap-3">
                        <KcButton id="saveTOTPBtn" type="submit" className="flex-1">
                            {i18n.msg("doSubmit")}
                        </KcButton>
                        {isAppInitiatedAction && (
                            <KcButton id="cancelTOTPBtn" type="submit" name="cancel-aia" value="true" formNoValidate variant="outline">
                                {i18n.msg("doCancel")}
                            </KcButton>
                        )}
                    </div>
                </KcForm>
            </KcCard>
        </div>
    );
}
