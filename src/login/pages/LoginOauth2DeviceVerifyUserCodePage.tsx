import { type KcContext } from "../KcContext";
import { useI18n } from "../i18n";
import { KcForm, KcInput, KcButton, KcCard, KcAlert } from "../components";
import { Label } from "@/components/ui/label";
import { Smartphone } from "lucide-react";

export default function LoginOauth2DeviceVerifyUserCodePage({
    kcContext,
}: {
    kcContext: Extract<KcContext, { pageId: "login-oauth2-device-verify-user-code.ftl" }>;
}) {
    const { i18n } = useI18n({ kcContext });

    const { url, message } = kcContext;

    return (
        <div className="flex min-h-screen items-center justify-center p-4">
            <KcCard
                kcContext={kcContext}
                title={i18n.msgStr("oauth2DeviceVerificationTitle")}
                className="w-full max-w-md"
            >
                {message && (message.type !== "warning" || !kcContext.isAppInitiatedAction) && <KcAlert kcContext={kcContext} message={message} className="mb-4" />}

                <div className="flex items-center justify-center mb-6">
                    <Smartphone className="h-12 w-12 text-primary" />
                </div>

                <KcForm
                    action={url.oauth2DeviceVerificationAction}
                    method="post"
                    id="kc-user-verify-device-user-code-form"
                >
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="device-user-code">
                                {i18n.msgStr("verifyOAuth2DeviceUserCode")}
                            </Label>
                            <KcInput
                                kcContext={kcContext}
                                id="device-user-code"
                                name="device_user_code"
                                autoFocus
                                autoComplete="off"
                            />
                        </div>

                        <div className="space-y-2">
                            <KcButton
                                kcContext={kcContext}
                                type="submit"
                                className="w-full"
                            >
                                {i18n.msgStr("doSubmit")}
                            </KcButton>
                        </div>
                    </div>
                </KcForm>
            </KcCard>
        </div>
    );
}

