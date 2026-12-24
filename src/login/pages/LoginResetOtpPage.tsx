import { type KcContext } from "../KcContext";
import { useI18n } from "../i18n";
import { KcForm, KcButton, KcCard, KcAlert } from "../components";
import { i18nToString } from "../utils/i18n";
import { Smartphone } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { kcSanitize } from "keycloakify/lib/kcSanitize";

export default function LoginResetOtpPage({
    kcContext,
}: {
    kcContext: Extract<KcContext, { pageId: "login-reset-otp.ftl" }>;
}) {
    const { i18n } = useI18n({ kcContext });

    const { url, messagesPerField, message, configuredOtpCredentials, realm } = kcContext;

    const userOtpCredentials = configuredOtpCredentials?.userOtpCredentials ?? [];
    const selectedCredentialId = configuredOtpCredentials?.selectedCredentialId;
    const hasError = messagesPerField.existsError("totp");

    return (
        <div className="flex min-h-screen items-center justify-center p-4">
            <KcCard
                kcContext={kcContext}
                title={i18nToString(i18n, "loginTitle", undefined, realm?.displayName || realm?.name || "")}
                className="w-full max-w-md"
            >
                {message && !hasError && <KcAlert kcContext={kcContext} message={message} className="mb-4" />}

                <div className="flex items-center justify-center mb-6">
                    <Smartphone className="h-12 w-12 text-primary" />
                </div>

                <KcForm
                    action={url.loginAction}
                    method="post"
                    id="kc-reset-otp-form"
                >
                    <div className="space-y-4">
                        <p id="kc-otp-reset-form-description" className="text-sm text-muted-foreground">
                            {i18n.msg("otp-reset-description")}
                        </p>

                        {userOtpCredentials.length > 0 && (
                            <div className="space-y-2">
                                <Select
                                    name="selectedCredentialId"
                                    defaultValue={selectedCredentialId}
                                >
                                    <SelectTrigger
                                        aria-label={i18n.msgStr("loginTotpDeviceName")}
                                        aria-describedby="kc-otp-reset-form-description"
                                    >
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {userOtpCredentials.map((credential) => (
                                            <SelectItem key={credential.id} value={credential.id}>
                                                {credential.userLabel || credential.id}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        )}

                        {hasError && (
                            <span
                                className="text-sm text-destructive"
                                aria-live="polite"
                                dangerouslySetInnerHTML={{ __html: kcSanitize(messagesPerField.getFirstError("totp")) }}
                            />
                        )}

                        <Separator />

                        <div className="space-y-2">
                            <KcButton
                                kcContext={kcContext}
                                type="submit"
                                variant="destructive"
                                className="w-full"
                            >
                                <Smartphone className="mr-2 h-4 w-4" />
                                {i18nToString(i18n, "doSubmit")}
                            </KcButton>
                        </div>
                    </div>
                </KcForm>
            </KcCard>
        </div>
    );
}
