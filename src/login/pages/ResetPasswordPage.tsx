import { type KcContext } from "../KcContext";
import { useI18n } from "../i18n";
import { KcForm, KcInput, KcButton, KcCard, KcAlert } from "../components";
import { Label } from "@/components/ui/label";
import { i18nToString } from "../utils/i18n";
import { useEffect } from "react";
import { kcSanitize } from "keycloakify/lib/kcSanitize";

export default function ResetPasswordPage({ kcContext }: { kcContext: Extract<KcContext, { pageId: "login-reset-password.ftl" }> }) {
    const { i18n } = useI18n({ kcContext });

    const {
        url,
        messagesPerField,
        message,
        realm,
        auth,
    } = kcContext;

    const hasError = messagesPerField.existsError("username");

    const title = i18nToString(i18n, "doForgotPassword");

    // Set document title
    useEffect(() => {
        const titleText = typeof title === "string" ? title.replace(/<[^>]*>/g, "") : title;
        document.title = titleText || "Forgot Password";
    }, [title]);

    return (
        <div className="flex min-h-screen items-center justify-center p-4">
            <KcCard kcContext={kcContext} title={title} className="w-full max-w-md">
                    {message && !hasError && <KcAlert kcContext={kcContext} message={message} className="mb-4" />}

                    <p className="mb-4 text-sm text-muted-foreground">
                        {i18n.msg(realm.duplicateEmailsAllowed ? "emailInstructionUsername" : "emailInstruction")}
                    </p>

                    <KcForm
                        action={url.loginAction}
                        method="post"
                        id="kc-reset-password-form"
                    >
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="username">
                                    {!realm.loginWithEmailAllowed
                                        ? i18nToString(i18n, "username")
                                        : !realm.registrationEmailAsUsername
                                          ? i18nToString(i18n, "usernameOrEmail")
                                          : i18nToString(i18n, "email")}
                                </Label>
                                <KcInput
                                    kcContext={kcContext}
                                    id="username"
                                    name="username"
                                    defaultValue={auth?.attemptedUsername ?? ""}
                                    autoFocus={true}
                                    autoComplete="username"
                                    aria-invalid={hasError}
                                    aria-describedby={hasError ? "input-error" : undefined}
                                    className={hasError ? "border-destructive" : ""}
                                />
                                {hasError && (
                                    <span
                                        id="input-error"
                                        className="text-sm text-destructive"
                                        aria-live="polite"
                                        dangerouslySetInnerHTML={{ __html: kcSanitize(messagesPerField.getFirstError("username")) }}
                                    />
                                )}
                            </div>

                            <div className="space-y-2">
                                <KcButton
                                    kcContext={kcContext}
                                    type="submit"
                                    className="w-full"
                                >
                                    {i18nToString(i18n, "doSubmit")}
                                </KcButton>
                            </div>
                        </div>
                    </KcForm>

                    <div className="mt-6 text-center text-sm">
                        <a
                            href={url.loginUrl}
                            className="text-primary underline-offset-4 hover:underline"
                        >
                            {i18n.msg("backToLogin")}
                        </a>
                    </div>
            </KcCard>
        </div>
    );
}
