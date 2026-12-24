import { type KcContext } from "../KcContext";
import { useI18n } from "../i18n";
import { KcButton, KcCard, KcAlert } from "../components";
import { Label } from "@/components/ui/label";
import { i18nToString } from "../utils/i18n";
import { useEffect, useState } from "react";
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import { PasskeySignIn, PasswordInput } from "./LoginPage";

export default function LoginPasswordPage({
    kcContext,
}: {
    kcContext: Extract<KcContext, { pageId: "login-password.ftl" }>;
}) {
    const { i18n } = useI18n({ kcContext });

    const { url, realm, messagesPerField, message } = kcContext;

    const [isSubmitting, setIsSubmitting] = useState(false);
    const hasError = messagesPerField.existsError("password");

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
                    id="kc-form-login"
                    onSubmit={() => setIsSubmitting(true)}
                >
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="password">
                                {i18nToString(i18n, "password")}
                            </Label>
                            <PasswordInput
                                kcContext={kcContext}
                                i18n={i18n}
                                autoFocus={true}
                                aria-invalid={hasError}
                                aria-describedby={hasError ? "input-error" : undefined}
                                className={hasError ? "border-destructive" : ""}
                            />
                            {hasError && (
                                <span
                                    id="input-error"
                                    className="text-sm text-destructive"
                                    aria-live="polite"
                                    dangerouslySetInnerHTML={{ __html: kcSanitize(messagesPerField.getFirstError("password")) }}
                                />
                            )}
                        </div>

                        {realm.resetPasswordAllowed && (
                            <div className="text-right">
                                <a
                                    href={url.loginResetCredentialsUrl}
                                    className="text-sm text-primary underline-offset-4 hover:underline"
                                >
                                    {i18nToString(i18n, "doForgotPassword")}
                                </a>
                            </div>
                        )}

                        <div className="space-y-2">
                            <KcButton
                                kcContext={kcContext}
                                name="login"
                                id="kc-login"
                                type="submit"
                                className="w-full"
                                disabled={isSubmitting}
                            >
                                {i18nToString(i18n, "doLogIn")}
                            </KcButton>
                        </div>
                    </div>
                </form>

                <PasskeySignIn kcContext={kcContext} i18n={i18n} />
            </KcCard>
        </div>
    );
}
