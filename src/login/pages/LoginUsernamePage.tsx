import { type KcContext } from "../KcContext";
import { useI18n } from "../i18n";
import { KcInput, KcButton, KcCard, KcAlert, KcCheckbox } from "../components";
import { Label } from "@/components/ui/label";
import { i18nToString } from "../utils/i18n";
import { useEffect, useState } from "react";
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import { PasskeySignIn, SocialProviders } from "./LoginPage";

export default function LoginUsernamePage({
    kcContext,
}: {
    kcContext: Extract<KcContext, { pageId: "login-username.ftl" }>;
}) {
    const { i18n } = useI18n({ kcContext });

    const {
        url,
        realm,
        messagesPerField,
        message,
        login,
        social,
        usernameHidden,
        registrationDisabled,
        enableWebAuthnConditionalUI,
    } = kcContext;

    const [isSubmitting, setIsSubmitting] = useState(false);
    const hasError = messagesPerField.existsError("username");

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

                {realm.password && (
                    <form
                        action={url.loginAction}
                        method="post"
                        id="kc-form-login"
                        onSubmit={() => setIsSubmitting(true)}
                    >
                        <div className="space-y-4">
                            {!usernameHidden && (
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
                                        defaultValue={login?.username ?? ""}
                                        autoFocus={true}
                                        autoComplete={enableWebAuthnConditionalUI ? "username webauthn" : "username"}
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
                            )}

                            {realm.rememberMe && !usernameHidden && (
                                <KcCheckbox
                                    kcContext={kcContext}
                                    id="rememberMe"
                                    name="rememberMe"
                                    defaultChecked={!!login?.rememberMe}
                                    label={i18nToString(i18n, "rememberMe")}
                                />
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
                                    {i18nToString(i18n, "doContinue")}
                                </KcButton>
                            </div>
                        </div>
                    </form>
                )}

                <PasskeySignIn kcContext={kcContext} i18n={i18n} />

                {realm.password && <SocialProviders i18n={i18n} social={social} />}

                {realm.password && realm.registrationAllowed && !registrationDisabled && (
                    <div className="mt-6 text-center text-sm">
                        <span className="text-muted-foreground">
                            {i18nToString(i18n, "noAccount")}{" "}
                        </span>
                        <a
                            href={url.registrationUrl}
                            className="text-primary underline-offset-4 hover:underline"
                        >
                            {i18nToString(i18n, "doRegister")}
                        </a>
                    </div>
                )}
            </KcCard>
        </div>
    );
}
