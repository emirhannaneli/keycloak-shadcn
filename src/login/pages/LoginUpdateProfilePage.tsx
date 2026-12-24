import { type KcContext } from "../KcContext";
import { useI18n } from "../i18n";
import { KcForm, KcButton, KcCard, KcAlert } from "../components";
import { i18nToString } from "../utils/i18n";
import { useEffect, useState } from "react";
import { ProfileFields } from "./RegisterPage";

export default function LoginUpdateProfilePage({
    kcContext,
}: {
    kcContext: Extract<KcContext, { pageId: "login-update-profile.ftl" }>;
}) {
    const { i18n } = useI18n({ kcContext });

    const { url, messagesPerField, message, isAppInitiatedAction, realm } = kcContext;

    const [isFormSubmittable, setIsFormSubmittable] = useState(false);

    const realmName = realm?.displayName || realm?.name || "";
    const title = i18nToString(i18n, "loginProfileTitle") || i18nToString(i18n, "loginTitle", undefined, realmName);

    // Set document title
    useEffect(() => {
        const titleText = typeof title === "string" ? title.replace(/<[^>]*>/g, "") : title;
        document.title = titleText || "Update Account Information";
    }, [title]);

    return (
        <div className="flex min-h-screen items-center justify-center p-4">
            <KcCard
                kcContext={kcContext}
                title={title}
                className="w-full max-w-md"
            >
                {/* Keycloak's "you need to update your profile" warning is noise when the user asked for this page */}
                {message && messagesPerField.exists("global") && (message.type !== "warning" || !isAppInitiatedAction) && (
                    <KcAlert kcContext={kcContext} message={message} className="mb-4" />
                )}

                <KcForm
                    action={url.loginAction}
                    method="post"
                    id="kc-update-profile-form"
                >
                    <ProfileFields
                        kcContext={kcContext}
                        i18n={i18n}
                        onIsFormSubmittableValueChange={setIsFormSubmittable}
                    />

                    <div className="mt-6 flex gap-3">
                        <KcButton
                            kcContext={kcContext}
                            type="submit"
                            className="flex-1"
                            disabled={!isFormSubmittable}
                        >
                            {i18nToString(i18n, "doSubmit")}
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
                                {i18nToString(i18n, "doCancel")}
                            </KcButton>
                        )}
                    </div>
                </KcForm>
            </KcCard>
        </div>
    );
}
