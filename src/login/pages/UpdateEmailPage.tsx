import { useState } from "react";
import { type KcContext } from "../KcContext";
import { useI18n } from "../i18n";
import { KcForm, KcCheckbox, KcButton, KcCard, KcAlert } from "../components";
import { Mail } from "lucide-react";
import { ProfileFields } from "./RegisterPage";

export default function UpdateEmailPage({
    kcContext,
}: {
    kcContext: Extract<KcContext, { pageId: "update-email.ftl" }>;
}) {
    const { i18n } = useI18n({ kcContext });

    const { url, messagesPerField, message, isAppInitiatedAction } = kcContext;
    const [isFormSubmittable, setIsFormSubmittable] = useState(false);

    return (
        <div className="flex min-h-screen items-center justify-center p-4">
            <KcCard
                kcContext={kcContext}
                title={i18n.msgStr("updateEmailTitle")}
                className="w-full max-w-md"
            >
                {messagesPerField.exists("global") && message && (message.type !== "warning" || !isAppInitiatedAction) && (
                    <KcAlert kcContext={kcContext} message={message} className="mb-4" />
                )}

                <div className="flex items-center justify-center mb-6">
                    <Mail className="h-12 w-12 text-primary" />
                </div>

                <KcForm
                    action={url.loginAction}
                    method="post"
                    id="kc-update-email-form"
                >
                    <ProfileFields
                        kcContext={kcContext}
                        i18n={i18n}
                        onIsFormSubmittableValueChange={setIsFormSubmittable}
                    />

                    <div className="mt-6 space-y-4">
                        <KcCheckbox name="logout-sessions" label={i18n.msgStr("logoutOtherSessions")} />

                        <div className="flex gap-3">
                            <KcButton
                                kcContext={kcContext}
                                type="submit"
                                disabled={!isFormSubmittable}
                                className="flex-1"
                            >
                                {i18n.msgStr("doSubmit")}
                            </KcButton>
                            {isAppInitiatedAction && (
                                <KcButton
                                    kcContext={kcContext}
                                    type="submit"
                                    name="cancel-aia"
                                    value="true"
                                    formNoValidate
                                    variant="outline"
                                >
                                    {i18n.msgStr("doCancel")}
                                </KcButton>
                            )}
                        </div>
                    </div>
                </KcForm>
            </KcCard>
        </div>
    );
}


