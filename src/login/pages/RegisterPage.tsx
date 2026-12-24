import { type KcContext } from "../KcContext";
import { type I18n, useI18n } from "../i18n";
import { KcForm, KcButton, KcCard, KcAlert } from "../components";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { i18nToString } from "../utils/i18n";
import { Logo } from "@/components/Logo";
import { Suspense, lazy, useEffect, useLayoutEffect, useState } from "react";
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import { getKcClsx } from "keycloakify/login/lib/kcClsx";
import type { UserProfileFormFieldsProps } from "keycloakify/login/UserProfileFormFieldsProps";
import { SocialProviders } from "./LoginPage";
import { keycloakThemeConfig } from "config";
import { useThemeConfigContext } from "@/lib/themeConfigContext";

const UserProfileFormFields = lazy(
    () => import("keycloakify/login/UserProfileFormFields")
);

const { kcClsx } = getKcClsx({
    doUseDefaultCss: false,
    classes: {
        kcInputErrorMessageClass: "text-sm text-destructive",
        kcInputGroup: "relative [&_input[type]]:!pe-9",
        kcFormPasswordVisibilityButtonClass:
            "absolute end-0 top-0 flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:text-accent-foreground",
        // UserProfileFormFields renders an empty <i>, so lucide's eye and eye-off have to be CSS masks
        kcFormPasswordVisibilityIconShow: `h-4 w-4 bg-current [mask-image:url("data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3E%3Cpath%20d='M2.062%2012.348a1%201%200%200%201%200-.696%2010.75%2010.75%200%200%201%2019.876%200%201%201%200%200%201%200%20.696%2010.75%2010.75%200%200%201-19.876%200'/%3E%3Ccircle%20cx='12'%20cy='12'%20r='3'/%3E%3C/svg%3E")]`,
        kcFormPasswordVisibilityIconHide: `h-4 w-4 bg-current [mask-image:url("data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3E%3Cpath%20d='M10.733%205.076a10.744%2010.744%200%200%201%2011.205%206.575%201%201%200%200%201%200%20.696%2010.747%2010.747%200%200%201-1.444%202.49M14.084%2014.158a3%203%200%200%201-4.242-4.242M17.479%2017.499a10.75%2010.75%200%200%201-15.417-5.151%201%201%200%200%201%200-.696%2010.75%2010.75%200%200%201%204.446-5.143M2%202l20%2020'/%3E%3C/svg%3E")]`,
    },
});

/** User profile fields in this theme's look, also used by the profile update and review pages. */
export function ProfileFields(
    props: Pick<UserProfileFormFieldsProps<KcContext, I18n>, "kcContext" | "i18n" | "onIsFormSubmittableValueChange">
) {
    return (
        <Suspense>
            <p className="mb-4 text-xs text-muted-foreground">* {props.i18n.msgStr("requiredFields")}</p>
            <div className="space-y-4">
                <UserProfileFormFields {...props} kcClsx={kcClsx} doMakeUserConfirmPassword={true} />
            </div>
        </Suspense>
    );
}

export default function RegisterPage({ kcContext }: { kcContext: Extract<KcContext, { pageId: "register.ftl" }> }) {
    const { i18n } = useI18n({ kcContext });
    const themeConfig = useThemeConfigContext();
    const heightPx = parseInt(themeConfig.logoHeightLogin ?? "0", 10) || undefined;

    const {
        url,
        messagesPerField,
        message,
        messageHeader,
        social,
        themeName,
        recaptchaRequired,
        recaptchaVisible,
        recaptchaSiteKey,
        recaptchaAction,
        termsAcceptanceRequired,
        // Keycloakify's type for this page leaves out `social`
    } = kcContext as typeof kcContext & Pick<Extract<KcContext, { pageId: "login.ftl" }>, "social">;

    const [isFormSubmittable, setIsFormSubmittable] = useState(false);
    const [areTermsAccepted, setAreTermsAccepted] = useState(false);
    const hasTermsError = messagesPerField.existsError("termsAccepted");
    const isRecaptchaInvisible = recaptchaRequired && !recaptchaVisible && recaptchaAction !== undefined;

    // reCAPTCHA finds this callback by its name in data-callback
    useLayoutEffect(() => {
        Object.assign(window, {
            onSubmitRecaptcha: () =>
                document.querySelector<HTMLFormElement>("#kc-register-form")?.requestSubmit(),
        });
    }, []);

    const title = messageHeader !== undefined ? i18n.advancedMsgStr(messageHeader) : i18nToString(i18n, "registerTitle");

    // Set document title
    useEffect(() => {
        const titleText = typeof title === "string" ? title.replace(/<[^>]*>/g, "") : title;
        document.title = titleText || "Register";
    }, [title]);

    // Path for static files in production build with Keycloakify
    const getResourcePath = (path: string) => {
        // In development, public/ is served from the root
        if (import.meta.env.DEV) {
            return `/${path}`;
        }
        // In production, Keycloak's resources path
        // Based on favicon path: /resources/6k3sb/login/keycloak-shadcn/dist/favicon-32x32.png
        // So path structure: /resources/{realm-id}/login/{theme-name}/dist/...
        // url.resourcesPath is probably in format: /resources/{realm-id}/login/{theme-name}
        // Files should be under dist/ folder
        let resourcesPath = (url as any).resourcesPath;
        const defaultThemeName = themeName || keycloakThemeConfig.themeName;
        if (!resourcesPath) {
            // If url.resourcesPath doesn't exist, create it based on favicon path
            // However, we don't know realm-id, so create temporarily with theme name
            resourcesPath = `/resources/${defaultThemeName}`;
        }
        // Path structure: /resources/{realm-id}/login/{theme-name}/dist/img/...
        // If resourcesPath already contains /login/{theme-name}, just add /dist
        // If it doesn't, add /login/{theme-name}/dist
        if (resourcesPath.includes('/login/')) {
            return `${resourcesPath}/dist/${path}`;
        }
        return `${resourcesPath}/login/${defaultThemeName}/dist/${path}`;
    };

    return (
        <div className="flex min-h-screen items-center justify-center p-4">
            <div className="w-full max-w-md space-y-6">
                {/* System Logo */}
                <div className="flex justify-center">
                    <Logo
                        kcContext={kcContext}
                        defaultLight="img/keycloak-logo-text.png"
                        getResourcePath={getResourcePath}
                        alt="Logo"
                        className="h-20"
                        heightPx={heightPx}
                    />
                </div>
                
                <KcCard kcContext={kcContext} title={title} className="w-full">
                    {message && messagesPerField.exists("global") && <KcAlert kcContext={kcContext} message={message} className="mb-4" />}

                    <KcForm
                        action={url.registrationAction}
                        method="post"
                        id="kc-register-form"
                    >
                        <ProfileFields
                            kcContext={kcContext}
                            i18n={i18n}
                            onIsFormSubmittableValueChange={setIsFormSubmittable}
                        />

                        {termsAcceptanceRequired && (
                            <div className="mt-6 space-y-2 text-sm">
                                <p className="font-medium">{i18n.msg("termsTitle")}</p>
                                <div id="kc-registration-terms-text" className="[&_a]:text-primary [&_a]:underline">
                                    {i18n.msg("termsText")}
                                </div>
                                <div className="flex items-center gap-2">
                                    <Checkbox
                                        id="termsAccepted"
                                        name="termsAccepted"
                                        checked={areTermsAccepted}
                                        onCheckedChange={(checked) => setAreTermsAccepted(checked === true)}
                                        aria-invalid={hasTermsError}
                                        aria-describedby={hasTermsError ? "input-error-terms-accepted" : undefined}
                                    />
                                    <Label htmlFor="termsAccepted">{i18n.msg("acceptTerms")}</Label>
                                </div>
                                {hasTermsError && (
                                    <span
                                        id="input-error-terms-accepted"
                                        className="text-destructive"
                                        aria-live="polite"
                                        dangerouslySetInnerHTML={{ __html: kcSanitize(messagesPerField.get("termsAccepted")) }}
                                    />
                                )}
                            </div>
                        )}

                        {recaptchaRequired && !isRecaptchaInvisible && (
                            <div
                                className="g-recaptcha mt-6"
                                data-size="compact"
                                data-sitekey={recaptchaSiteKey}
                                data-action={recaptchaAction}
                            />
                        )}

                        <div className="mt-6 space-y-4">
                            {isRecaptchaInvisible ? (
                                <KcButton
                                    kcContext={kcContext}
                                    type="submit"
                                    className="g-recaptcha w-full"
                                    data-sitekey={recaptchaSiteKey}
                                    data-callback="onSubmitRecaptcha"
                                    data-action={recaptchaAction}
                                >
                                    {i18nToString(i18n, "doRegister")}
                                </KcButton>
                            ) : (
                                <KcButton
                                    kcContext={kcContext}
                                    type="submit"
                                    className="w-full"
                                    disabled={!isFormSubmittable || (termsAcceptanceRequired && !areTermsAccepted)}
                                >
                                    {i18nToString(i18n, "doRegister")}
                                </KcButton>
                            )}
                        </div>
                    </KcForm>

                    <SocialProviders i18n={i18n} social={social} />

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
        </div>
    );
}
