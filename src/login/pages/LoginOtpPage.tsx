import { type KcContext } from "../KcContext";
import { useI18n } from "../i18n";
import { KcInput, KcButton, KcCard, KcAlert } from "../components";
import { Label } from "@/components/ui/label";
import { i18nToString } from "../utils/i18n";
import { useEffect, useState } from "react";
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

export default function LoginOtpPage({
    kcContext,
}: {
    kcContext: Extract<KcContext, { pageId: "login-otp.ftl" }>;
}) {
    const { i18n } = useI18n({ kcContext });

    const { url, messagesPerField, message, otpLogin, realm } = kcContext;

    const [isSubmitting, setIsSubmitting] = useState(false);
    const hasError = messagesPerField.existsError("totp");

    const realmName = realm?.displayName || realm?.name || "";
    const title = i18nToString(i18n, "loginTitle", undefined, realmName);

    // Set document title
    useEffect(() => {
        const titleText = typeof title === "string" ? title.replace(/<[^>]*>/g, "") : title;
        document.title = titleText || "Sign In";
    }, [title]);

    return (
        <div className="flex min-h-screen items-center justify-center p-4">
            <KcCard
                kcContext={kcContext}
                title={title}
                className="w-full max-w-md"
            >
                {message && !hasError && <KcAlert kcContext={kcContext} message={message} className="mb-4" />}

                <form
                    action={url.loginAction}
                    method="post"
                    id="kc-otp-login-form"
                    onSubmit={() => setIsSubmitting(true)}
                >
                    <div className="space-y-4">
                        {otpLogin?.userOtpCredentials &&
                            otpLogin.userOtpCredentials.length > 1 && (
                                <div className="space-y-2">
                                    <Select
                                        name="selectedCredentialId"
                                        defaultValue={otpLogin.selectedCredentialId}
                                    >
                                        <SelectTrigger
                                            id="otpCredentialId"
                                            aria-label={i18n.msgStr("loginTotpDeviceName")}
                                        >
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {otpLogin.userOtpCredentials.map((credential) => (
                                                <SelectItem
                                                    key={credential.id}
                                                    value={credential.id}
                                                >
                                                    {credential.userLabel}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                            )}

                        <div className="space-y-2">
                            <Label htmlFor="otp">
                                {i18nToString(i18n, "authenticatorCode")}
                            </Label>
                            <KcInput
                                kcContext={kcContext}
                                id="otp"
                                name="otp"
                                type="text"
                                autoFocus={true}
                                autoComplete="one-time-code"
                                inputMode="numeric"
                                pattern="[0-9]*"
                                aria-invalid={hasError}
                                aria-describedby={hasError ? "input-error" : undefined}
                                className={hasError ? "border-destructive" : ""}
                            />
                            {hasError && (
                                <span
                                    id="input-error"
                                    className="text-sm text-destructive"
                                    aria-live="polite"
                                    dangerouslySetInnerHTML={{ __html: kcSanitize(messagesPerField.getFirstError("totp")) }}
                                />
                            )}
                        </div>

                        <div className="space-y-2">
                            <KcButton
                                kcContext={kcContext}
                                name="login"
                                id="kc-login"
                                type="submit"
                                className="w-full"
                                disabled={isSubmitting}
                            >
                                {i18nToString(i18n, "doSubmit")}
                            </KcButton>
                        </div>
                    </div>
                </form>
            </KcCard>
        </div>
    );
}
