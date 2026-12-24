import { type KcContext } from "../KcContext";
import { useI18n } from "../i18n";
import { KcForm, KcButton, KcCard, KcAlert } from "../components";
import { useState } from "react";
import { i18nToString } from "../utils/i18n";
import { User } from "lucide-react";
import { ProfileFields } from "./RegisterPage";

export default function IdpReviewUserProfilePage({
    kcContext,
}: {
    kcContext: Extract<KcContext, { pageId: "idp-review-user-profile.ftl" }>;
}) {
    const { i18n } = useI18n({ kcContext });

    const { url, messagesPerField, message, realm } = kcContext;

    const [isFormSubmittable, setIsFormSubmittable] = useState(false);

    const realmName = realm?.displayName || realm?.name || "";
    const title = i18nToString(i18n, "loginIdpReviewProfileTitle") || i18nToString(i18n, "loginTitle", undefined, realmName);

    return (
        <div className="flex min-h-screen items-center justify-center p-4">
            <KcCard
                kcContext={kcContext}
                title={title}
                className="w-full max-w-md"
            >
                {message && messagesPerField.exists("global") && <KcAlert kcContext={kcContext} message={message} className="mb-4" />}

                <div className="flex items-center justify-center mb-6">
                    <User className="h-12 w-12 text-primary" />
                </div>

                <KcForm
                    action={url.loginAction}
                    method="post"
                    id="kc-idp-review-user-profile-form"
                >
                    <ProfileFields
                        kcContext={kcContext}
                        i18n={i18n}
                        onIsFormSubmittableValueChange={setIsFormSubmittable}
                    />

                    <div className="mt-6 space-y-4">
                        <KcButton
                            kcContext={kcContext}
                            type="submit"
                            className="w-full"
                            disabled={!isFormSubmittable}
                        >
                            {i18nToString(i18n, "doSubmit")}
                        </KcButton>
                    </div>
                </KcForm>
            </KcCard>
        </div>
    );
}
