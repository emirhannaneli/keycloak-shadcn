import { type KcContext } from "../KcContext";
import { useI18n } from "../i18n";
import { KcForm, KcButton, KcCard, KcAlert, KcInput } from "../components";
import { Label } from "@/components/ui/label";
import { i18nToString } from "../utils/i18n";
import { Separator } from "@/components/ui/separator";
import { useEffect } from "react";
import { kcSanitize } from "keycloakify/lib/kcSanitize";

export default function TotpPage({
    kcContext,
}: {
    kcContext: Extract<KcContext, { pageId: "totp.ftl" }>;
}) {
    const { i18n } = useI18n({ kcContext });

    const { url, messagesPerField, message, totp, mode } = kcContext;

    const title = i18n.msgStr("authenticatorTitle");

    // Set document title
    useEffect(() => {
        document.title = title;
    }, [title]);

    // If Totp object doesn't exist, show info message but page should open
    // Form is not shown because form doesn't work without totp object

    // If Totp object doesn't exist, only show info message
    if (!totp) {
        return (
            <KcCard
                kcContext={kcContext}
                title={title}
                className="w-full max-w-3xl mx-auto"
            >
                <p className="text-muted-foreground text-center py-8">
                    {i18n.msgStr("totpNotAvailable")}
                </p>
            </KcCard>
        );
    }

    const isManualMode = mode === "manual";
    const isTotpEnabled = totp.enabled === true;
    const hasCredentials = totp.otpCredentials && Array.isArray(totp.otpCredentials) && totp.otpCredentials.length > 0;
    const supportedApplications = totp.supportedApplications || [];

    return (
        <KcCard
                kcContext={kcContext}
                title={title}
                className="w-full max-w-3xl mx-auto"
            >
                {message && <KcAlert kcContext={kcContext} message={message} className="mb-4" />}

                {/* Current TOTP Credentials List */}
                {isTotpEnabled && hasCredentials && (
                    <div className="mb-6 space-y-4">
                        <h3 className="text-lg font-semibold">
                            {i18nToString(i18n, "configuredAuthenticators" as any) || "Configured Authenticators"}
                        </h3>
                        {totp.otpCredentials?.map((credential) => (
                            <div
                                key={credential.id}
                                className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-3 border rounded-lg"
                            >
                                <div className="min-w-0 [overflow-wrap:anywhere]">
                                    <span>{credential.userLabel || i18nToString(i18n, "authenticator") || "Authenticator"}</span>
                                    {totp.otpCredentials.length > 1 && (
                                        <p className="text-xs text-muted-foreground">{credential.id}</p>
                                    )}
                                </div>
                                {url.totpUrl && (
                                <KcForm
                                    action={url.totpUrl}
                                    method="post"
                                >
                                    <input type="hidden" name="stateChecker" value={kcContext.stateChecker} />
                                    <input type="hidden" name="submitAction" value="Delete" />
                                    <input type="hidden" name="credentialId" value={credential.id} />
                                    <KcButton
                                        kcContext={kcContext}
                                        type="submit"
                                        variant="destructive"
                                        size="sm"
                                    >
                                        {i18nToString(i18n, "doDelete" as any) || "Delete"}
                                    </KcButton>
                                </KcForm>
                                )}
                            </div>
                        ))}
                        <Separator />
                    </div>
                )}

                {/* TOTP Configuration Section */}
                {!isTotpEnabled && (
                    <div className="space-y-6">
                        {/* Supported Applications List */}
                        {supportedApplications.length > 0 && (
                            <div className="space-y-2">
                                <Label className="text-base font-semibold">
                                    {i18n.msg("totpStep1")}
                                </Label>
                                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground ml-4">
                                    {supportedApplications.map((app, index) => (
                                        <li key={index}>
                                            {i18n.advancedMsgStr(app)}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {/* QR Code Mode */}
                        {!isManualMode && totp.totpSecretQrCode && (
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <Label className="text-base font-semibold">
                                        {i18nToString(i18n, "totpScanBarcode" as any) || "Scan QR Code"}
                                    </Label>
                                    <p className="text-sm text-muted-foreground">
                                        {i18n.msgStr("totpStep2")}
                                    </p>
                                </div>
                                <div className="flex justify-center">
                                    <img
                                        src={`data:image/png;base64,${totp.totpSecretQrCode}`}
                                        alt="TOTP QR Code"
                                        className="border rounded-lg p-2 bg-white"
                                    />
                                </div>
                                {totp.manualUrl && (
                                    <div className="text-center">
                                        <a
                                            href={totp.manualUrl}
                                            className="text-sm text-muted-foreground hover:underline"
                                        >
                                            {i18nToString(i18n, "totpManualEntry" as any) || "Manual Entry"}
                                        </a>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Manual Mode */}
                        {isManualMode && totp.totpSecretEncoded && (
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <Label className="text-base font-semibold">
                                        {i18nToString(i18n, "totpSecret" as any) || "TOTP Secret"}
                                    </Label>
                                    <p className="text-sm text-muted-foreground">
                                        {i18n.msgStr("totpManualStep2")}
                                    </p>
                                    <div className="p-4 bg-muted rounded-lg font-mono text-center text-lg break-all">
                                        {totp.totpSecretEncoded}
                                    </div>
                                </div>
                                <div className="space-y-1 text-sm text-muted-foreground">
                                    <p>{i18n.msgStr("totpManualStep3")}</p>
                                    <ul className="list-disc list-inside space-y-1 ml-4">
                                        <li>
                                            {i18n.msgStr("totpType")}: {i18n.msgStr(`totp.${totp.policy.type}`)}
                                        </li>
                                        <li>
                                            {i18n.msgStr("totpAlgorithm")}: {totp.policy.getAlgorithmKey()}
                                        </li>
                                        <li>
                                            {i18n.msgStr("totpDigits")}: {totp.policy.digits}
                                        </li>
                                        <li>
                                            {totp.policy.type === "totp"
                                                ? `${i18n.msgStr("totpInterval")}: ${totp.policy.period}`
                                                : `${i18n.msgStr("totpCounter")}: ${totp.policy.initialCounter}`}
                                        </li>
                                    </ul>
                                </div>
                                {totp.qrUrl && (
                                    <div className="text-center">
                                        <a
                                            href={totp.qrUrl}
                                            className="text-sm text-muted-foreground hover:underline"
                                        >
                                            {i18nToString(i18n, "totpScanBarcode") || "Scan Barcode"}
                                        </a>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* TOTP Form */}
                        {url.totpUrl && (
                        <KcForm
                            action={url.totpUrl}
                            method="post"
                            id="kc-totp-settings-form"
                        >
                            <input type="hidden" name="stateChecker" value={kcContext.stateChecker} />
                            {totp.totpSecret && (
                                <input type="hidden" name="totpSecret" value={totp.totpSecret} />
                            )}
                            <div className="mb-4 text-sm text-muted-foreground">
                                <span className="text-destructive">*</span> {i18n.msgStr("requiredFields")}
                            </div>
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="totp">
                                        {i18n.msgStr("authenticatorCode")} <span className="text-destructive">*</span>
                                    </Label>
                                    <p className="text-xs text-muted-foreground">
                                        {i18n.msgStr("totpStep3")}
                                    </p>
                                    <KcInput
                                        kcContext={kcContext}
                                        id="totp"
                                        name="totp"
                                        type="text"
                                        autoFocus={true}
                                        autoComplete="one-time-code"
                                        inputMode="numeric"
                                        pattern="[0-9]*"
                                        aria-invalid={messagesPerField.existsError("totp")}
                                        aria-describedby={
                                            messagesPerField.existsError("totp")
                                                ? "totp-error"
                                                : undefined
                                        }
                                        className={
                                            messagesPerField.existsError("totp")
                                                ? "border-destructive"
                                                : ""
                                        }
                                    />
                                    {messagesPerField.existsError("totp") && (
                                        <span
                                            id="totp-error"
                                            className="text-sm text-destructive"
                                            aria-live="polite"
                                            dangerouslySetInnerHTML={{ __html: kcSanitize(messagesPerField.get("totp")) }}
                                        />
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="userLabel">
                                        {i18nToString(i18n, "totpDeviceName") || "Device Name"}
                                        {hasCredentials && <span className="text-destructive"> *</span>}
                                    </Label>
                                    <p className="text-xs text-muted-foreground">
                                        {i18n.msgStr("totpStep3DeviceName")}
                                    </p>
                                    <KcInput
                                        kcContext={kcContext}
                                        id="userLabel"
                                        name="userLabel"
                                        type="text"
                                        autoComplete="off"
                                        aria-invalid={messagesPerField.existsError("userLabel")}
                                        aria-describedby={
                                            messagesPerField.existsError("userLabel")
                                                ? "userLabel-error"
                                                : undefined
                                        }
                                        className={
                                            messagesPerField.existsError("userLabel")
                                                ? "border-destructive"
                                                : ""
                                        }
                                    />
                                    {messagesPerField.existsError("userLabel") && (
                                        <span
                                            id="userLabel-error"
                                            className="text-sm text-destructive"
                                            aria-live="polite"
                                            dangerouslySetInnerHTML={{ __html: kcSanitize(messagesPerField.get("userLabel")) }}
                                        />
                                    )}
                                </div>

                                <div className="mt-6 flex gap-3">
                                    <KcButton
                                        kcContext={kcContext}
                                        type="submit"
                                        name="submitAction"
                                        value="Save"
                                        className="flex-1"
                                    >
                                        {i18n.msgStr("doSave")}
                                    </KcButton>
                                    <KcButton
                                        kcContext={kcContext}
                                        type="submit"
                                        name="submitAction"
                                        value="Cancel"
                                        variant="outline"
                                        formNoValidate
                                    >
                                        {i18n.msgStr("doCancel")}
                                    </KcButton>
                                </div>
                            </div>
                        </KcForm>
                        )}
                    </div>
                )}
            </KcCard>
    );
}
