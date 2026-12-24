import { type KcContext } from "../KcContext";
import { type I18n, useI18n } from "../i18n";
import { KcInput, KcButton, KcCard, KcAlert, KcCheckbox } from "../components";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { i18nToString } from "../utils/i18n";
import { Logo } from "@/components/Logo";
import { type ComponentProps, useEffect, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import { useScript } from "keycloakify/login/pages/Login.useScript";
import { useIsPasswordRevealed } from "keycloakify/tools/useIsPasswordRevealed";
import { keycloakThemeConfig } from "config";
import { useThemeConfigContext } from "@/lib/themeConfigContext";

/** Keycloak provider id -> file name in public/img/social */
const socialIcons: Record<string, string> = {
    google: "google",
    facebook: "facebook",
    instagram: "instagram",
    twitter: "x",
    linkedin: "linkedin",
    "linkedin-openid-connect": "linkedin",
    github: "github",
    gitlab: "gitlab",
    bitbucket: "bitbucket",
    microsoft: "microsoft",
    openshift: "openshift",
    "openshift-v3": "openshift",
    "openshift-v4": "openshift",
    paypal: "paypal",
    stackoverflow: "stackoverflow",
};

type LoginContext = Extract<KcContext, { pageId: "login.ftl" }>;

/** Identity provider links, also used by the username and register pages. */
export function SocialProviders({ i18n, social }: { i18n: I18n; social: LoginContext["social"] }) {
    if (!social?.providers?.length) return null;

    return (
        <div className="mt-6">
            <div className="relative">
                <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-card px-2 text-muted-foreground">
                        {i18nToString(i18n, "identity-provider-login-label")}
                    </span>
                </div>
            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-3">
                {social.providers.map((p) => {
                    const icon = socialIcons[p.providerId?.toLowerCase()];

                    return icon ? (
                        <Button key={p.alias} variant="outline" className="h-12 w-12 p-0" asChild>
                            <a
                                id={`social-${p.alias}`}
                                href={p.loginUrl}
                                title={p.displayName}
                                aria-label={p.displayName}
                            >
                                <img
                                    src={`${import.meta.env.BASE_URL}img/social/${icon}.svg`}
                                    alt=""
                                    className={cn("h-6 w-6", ["x", "github"].includes(icon) && "dark:invert")}
                                />
                            </a>
                        </Button>
                    ) : (
                        <Button
                            key={p.alias}
                            variant="outline"
                            className="h-auto min-h-10 w-full whitespace-normal text-center"
                            asChild
                        >
                            <a id={`social-${p.alias}`} href={p.loginUrl}>
                                <span dangerouslySetInnerHTML={{ __html: kcSanitize(p.displayName) }} />
                            </a>
                        </Button>
                    );
                })}
            </div>
        </div>
    );
}

const webAuthnButtonId = "authenticateWebAuthnButton";

/** Passkey sign-in, also used by the username and password pages. */
export function PasskeySignIn({
    kcContext,
    i18n,
}: {
    kcContext: Extract<KcContext, { pageId: "login.ftl" | "login-username.ftl" | "login-password.ftl" }>;
    i18n: I18n;
}) {
    const { url, enableWebAuthnConditionalUI, authenticators } = kcContext;

    useScript({ webAuthnButtonId, kcContext, i18n });

    if (!enableWebAuthnConditionalUI) return null;

    return (
        <div className="pt-2">
            <form id="webauth" action={url.loginAction} method="post">
                <input type="hidden" id="clientDataJSON" name="clientDataJSON" />
                <input type="hidden" id="authenticatorData" name="authenticatorData" />
                <input type="hidden" id="signature" name="signature" />
                <input type="hidden" id="credentialId" name="credentialId" />
                <input type="hidden" id="userHandle" name="userHandle" />
                <input type="hidden" id="error" name="error" />
            </form>

            {authenticators !== undefined && authenticators.authenticators.length !== 0 && (
                <form id="authn_select">
                    {authenticators.authenticators.map((authenticator) => (
                        <input
                            key={authenticator.credentialId}
                            type="hidden"
                            name="authn_use_chk"
                            readOnly
                            value={authenticator.credentialId}
                        />
                    ))}
                </form>
            )}

            <KcButton id={webAuthnButtonId} type="button" variant="outline" className="w-full">
                {i18n.msgStr("passkey-doAuthenticate")}
            </KcButton>
        </div>
    );
}

/** Current-password input with a show/hide button, also used by the password page. */
export function PasswordInput({ i18n, ...props }: { i18n: I18n } & ComponentProps<typeof KcInput>) {
    const { isPasswordRevealed, toggleIsPasswordRevealed } = useIsPasswordRevealed({
        passwordInputId: "password",
    });

    return (
        <div className="relative [&_input[type]]:!pe-9">
            <KcInput
                {...props}
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
            />
            <KcButton
                type="button"
                variant="ghost"
                size="icon"
                className="absolute end-0 top-0 text-muted-foreground"
                aria-label={i18n.msgStr(isPasswordRevealed ? "hidePassword" : "showPassword")}
                aria-controls="password"
                onClick={toggleIsPasswordRevealed}
            >
                {isPasswordRevealed ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </KcButton>
        </div>
    );
}

export default function LoginPage({ kcContext }: { kcContext: LoginContext }) {
    const { i18n } = useI18n({ kcContext });
    const themeConfig = useThemeConfigContext();
    const heightPx = parseInt(themeConfig.logoHeightLogin ?? "0", 10) || undefined;

    const {
        url,
        realm,
        login,
        social,
        messagesPerField,
        message,
        usernameHidden,
        auth,
        themeName,
        registrationDisabled,
        enableWebAuthnConditionalUI,
    } = kcContext;

    const [isSubmitting, setIsSubmitting] = useState(false);
    const hasError = messagesPerField.existsError("username", "password");
    const errorNode = hasError && (
        <span
            id="input-error"
            className="text-sm text-destructive"
            aria-live="polite"
            dangerouslySetInnerHTML={{ __html: kcSanitize(messagesPerField.getFirstError("username", "password")) }}
        />
    );

    // Calculate title
    const realmName = realm.displayName || realm.name || "";
    const title = i18nToString(i18n, "loginTitle", undefined, realmName);

    // Set document title
    useEffect(() => {
        const titleText = typeof title === "string" ? title.replace(/<[^>]*>/g, "") : title;
        document.title = titleText || "Sign In";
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
                
                <KcCard 
                    kcContext={kcContext} 
                    title={title}
                    className="w-full"
                >
                    {message && !hasError && <KcAlert kcContext={kcContext} message={message} className="mb-4" />}

                    {realm.password && (
                        <form
                            action={url.loginAction}
                            method="post"
                            id="kc-form-login"
                            onSubmit={() => setIsSubmitting(true)}
                        >
                            {!usernameHidden && (
                                <div className="space-y-4 mb-4">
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
                                            defaultValue={login.username ?? ""}
                                            autoFocus={true}
                                            autoComplete={enableWebAuthnConditionalUI ? "username webauthn" : "username"}
                                            aria-invalid={hasError}
                                            aria-describedby={hasError ? "input-error" : undefined}
                                            className={hasError ? "border-destructive" : ""}
                                        />
                                        {errorNode}
                                    </div>
                                </div>
                            )}

                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="password">{i18nToString(i18n, "password")}</Label>
                                    <PasswordInput
                                        kcContext={kcContext}
                                        i18n={i18n}
                                        autoFocus={usernameHidden}
                                        aria-invalid={hasError}
                                        aria-describedby={hasError ? "input-error" : undefined}
                                        className={hasError ? "border-destructive" : ""}
                                    />
                                    {usernameHidden && errorNode}
                                </div>

                                <div className="flex items-center justify-between">
                                    {realm.rememberMe && !usernameHidden ? (
                                        <KcCheckbox
                                            kcContext={kcContext}
                                            id="rememberMe"
                                            name="rememberMe"
                                            defaultChecked={!!login.rememberMe}
                                            label={i18nToString(i18n, "rememberMe")}
                                        />
                                    ) : null}

                                    {realm.resetPasswordAllowed && (
                                        <a
                                            href={url.loginResetCredentialsUrl}
                                            className="text-sm text-primary underline-offset-4 hover:underline"
                                        >
                                            {i18nToString(i18n, "doForgotPassword")}
                                        </a>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <input
                                        type="hidden"
                                        id="id-hidden-input"
                                        name="credentialId"
                                        value={auth?.selectedCredential}
                                    />
                                    <KcButton
                                        kcContext={kcContext}
                                        name="login"
                                        id="kc-login"
                                        className="w-full"
                                        disabled={isSubmitting}
                                    >
                                        {i18nToString(i18n, "doLogIn")}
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
        </div>
    );
}
