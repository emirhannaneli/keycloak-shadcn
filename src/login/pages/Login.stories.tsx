import type { Meta, StoryObj } from "@storybook/react-vite";
import { createKcPageStory } from "../KcPageStory";

const { KcPageStory } = createKcPageStory({ pageId: "login.ftl" });

const meta = {
    title: "login/login.ftl",
    component: KcPageStory
} satisfies Meta<typeof KcPageStory>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    render: () => <KcPageStory />
};

export const WithInvalidCredential: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                login: {
                    username: "johndoe"
                },
                messagesPerField: {
                    // NOTE: The other functions of messagesPerField are derived from get() and
                    // existsError() so they are the only ones that need to mock.
                    existsError: (fieldName: string, ...otherFieldNames: string[]) => {
                        const fieldNames = [fieldName, ...otherFieldNames];
                        return fieldNames.includes("username") || fieldNames.includes("password");
                    },
                    get: (fieldName: string) => {
                        if (fieldName === "username" || fieldName === "password") {
                            return "Invalid username or password.";
                        }
                        return "";
                    }
                }
            }}
        />
    )
};

export const WithoutRegistration: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                realm: { registrationAllowed: false }
            }}
        />
    )
};

export const WithoutRememberMe: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                realm: { rememberMe: false }
            }}
        />
    )
};

export const WithoutPasswordReset: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                realm: { resetPasswordAllowed: false }
            }}
        />
    )
};

export const WithEmailAsUsername: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                realm: { loginWithEmailAllowed: false }
            }}
        />
    )
};

export const WithPresetUsername: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                login: { username: "max.mustermann@mail.com" }
            }}
        />
    )
};

export const WithImmutablePresetUsername: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                auth: {
                    attemptedUsername: "max.mustermann@mail.com",
                    showUsername: true
                },
                usernameHidden: true,
                message: {
                    type: "info",
                    summary: "Please re-authenticate to continue"
                }
            }}
        />
    )
};

export const WithSocialProviders: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                social: {
                    displayInfo: true,
                    providers: [
                        {
                            loginUrl: "google",
                            alias: "google",
                            providerId: "google",
                            displayName: "Google",
                            iconClasses: "fa fa-google"
                        },
                        {
                            loginUrl: "microsoft",
                            alias: "microsoft",
                            providerId: "microsoft",
                            displayName: "Microsoft",
                            iconClasses: "fa fa-windows"
                        },
                        {
                            loginUrl: "facebook",
                            alias: "facebook",
                            providerId: "facebook",
                            displayName: "Facebook",
                            iconClasses: "fa fa-facebook"
                        },
                        {
                            loginUrl: "instagram",
                            alias: "instagram",
                            providerId: "instagram",
                            displayName: "Instagram",
                            iconClasses: "fa fa-instagram"
                        },
                        {
                            loginUrl: "twitter",
                            alias: "twitter",
                            providerId: "twitter",
                            displayName: "Twitter",
                            iconClasses: "fa fa-twitter"
                        },
                        {
                            loginUrl: "linkedin",
                            alias: "linkedin",
                            providerId: "linkedin",
                            displayName: "LinkedIn",
                            iconClasses: "fa fa-linkedin"
                        },
                        {
                            loginUrl: "stackoverflow",
                            alias: "stackoverflow",
                            providerId: "stackoverflow",
                            displayName: "Stackoverflow",
                            iconClasses: "fa fa-stack-overflow"
                        },
                        {
                            loginUrl: "github",
                            alias: "github",
                            providerId: "github",
                            displayName: "Github",
                            iconClasses: "fa fa-github"
                        },
                        {
                            loginUrl: "gitlab",
                            alias: "gitlab",
                            providerId: "gitlab",
                            displayName: "Gitlab",
                            iconClasses: "fa fa-gitlab"
                        },
                        {
                            loginUrl: "bitbucket",
                            alias: "bitbucket",
                            providerId: "bitbucket",
                            displayName: "Bitbucket",
                            iconClasses: "fa fa-bitbucket"
                        },
                        {
                            loginUrl: "paypal",
                            alias: "paypal",
                            providerId: "paypal",
                            displayName: "PayPal",
                            iconClasses: "fa fa-paypal"
                        },
                        {
                            loginUrl: "openshift",
                            alias: "openshift",
                            providerId: "openshift",
                            displayName: "OpenShift",
                            iconClasses: "fa fa-cloud"
                        }
                    ]
                }
            }}
        />
    )
};

export const WithoutPasswordField: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                realm: { password: false }
            }}
        />
    )
};

export const WithErrorMessage: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                message: {
                    summary: "The time allotted for the connection has elapsed.<br/>The login process will restart from the beginning.",
                    type: "error"
                }
            }}
        />
    )
};

export const WithOneSocialProvider: Story = {
    render: args => (
        <KcPageStory
            {...args}
            kcContext={{
                social: {
                    displayInfo: true,
                    providers: [
                        {
                            loginUrl: "google",
                            alias: "google",
                            providerId: "google",
                            displayName: "Google",
                            iconClasses: "fa fa-google"
                        }
                    ]
                }
            }}
        />
    )
};

export const WithTwoSocialProviders: Story = {
    render: args => (
        <KcPageStory
            {...args}
            kcContext={{
                social: {
                    displayInfo: true,
                    providers: [
                        {
                            loginUrl: "google",
                            alias: "google",
                            providerId: "google",
                            displayName: "Google",
                            iconClasses: "fa fa-google"
                        },
                        {
                            loginUrl: "microsoft",
                            alias: "microsoft",
                            providerId: "microsoft",
                            displayName: "Microsoft",
                            iconClasses: "fa fa-windows"
                        }
                    ]
                }
            }}
        />
    )
};
export const WithNoSocialProviders: Story = {
    render: args => (
        <KcPageStory
            {...args}
            kcContext={{
                social: {
                    displayInfo: true,
                    providers: []
                }
            }}
        />
    )
};
export const WithMoreThanTwoSocialProviders: Story = {
    render: args => (
        <KcPageStory
            {...args}
            kcContext={{
                social: {
                    displayInfo: true,
                    providers: [
                        {
                            loginUrl: "google",
                            alias: "google",
                            providerId: "google",
                            displayName: "Google",
                            iconClasses: "fa fa-google"
                        },
                        {
                            loginUrl: "microsoft",
                            alias: "microsoft",
                            providerId: "microsoft",
                            displayName: "Microsoft",
                            iconClasses: "fa fa-windows"
                        },
                        {
                            loginUrl: "facebook",
                            alias: "facebook",
                            providerId: "facebook",
                            displayName: "Facebook",
                            iconClasses: "fa fa-facebook"
                        },
                        {
                            loginUrl: "twitter",
                            alias: "twitter",
                            providerId: "twitter",
                            displayName: "Twitter",
                            iconClasses: "fa fa-twitter"
                        }
                    ]
                }
            }}
        />
    )
};
export const WithSocialProvidersAndWithoutRememberMe: Story = {
    render: args => (
        <KcPageStory
            {...args}
            kcContext={{
                social: {
                    displayInfo: true,
                    providers: [
                        {
                            loginUrl: "google",
                            alias: "google",
                            providerId: "google",
                            displayName: "Google",
                            iconClasses: "fa fa-google"
                        }
                    ]
                },
                realm: { rememberMe: false }
            }}
        />
    )
};

export const WithCustomLogo: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                realm: {
                    displayNameHtml:
                        "<!--logo-light:https://placehold.co/200x80/0066cc/white?text=Light+Logo-->" +
                        "<!--logo-dark:https://placehold.co/200x80/00ccff/black?text=Dark+Logo-->",
                },
            }}
        />
    ),
};

export const WithLightLogoOnly: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                realm: {
                    displayNameHtml:
                        "<!--logo-light:https://placehold.co/200x80/0066cc/white?text=Logo-->",
                },
            }}
        />
    ),
};

export const WithBrokenLogoUrl: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                realm: {
                    displayNameHtml:
                        "<!--logo-light:https://example.invalid/missing.png-->",
                },
            }}
        />
    ),
};

export const WithFavicon: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                realm: {
                    displayNameHtml:
                        "<!--favicon:https://placehold.co/32x32/ff00ff/white.png-->",
                },
            }}
        />
    ),
};

export const WithDarkLogoOnly: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                realm: {
                    displayNameHtml:
                        "<!--logo-dark:https://placehold.co/200x80/00ccff/black?text=Dark+Only-->",
                },
            }}
        />
    ),
};

// SPI-driven logo / favicon: seed localStorage cache before render. fetch will
// fail in Storybook (no Keycloak) but the seeded cache renders correctly.
function seedThemeCache(realm: string, data: Record<string, string>) {
    localStorage.setItem(
        "kc-theme-config",
        JSON.stringify({ realm, data, ts: Date.now() })
    );
}

export const WithSPILogo: Story = {
    render: () => {
        seedThemeCache("master", {
            logoLight: "https://placehold.co/200x80/0066cc/white?text=SPI+Light",
            logoDark: "https://placehold.co/200x80/00ccff/black?text=SPI+Dark",
        });
        return (
            <KcPageStory
                kcContext={{
                    realm: { name: "master" },
                }}
            />
        );
    },
};

export const WithSPIFavicon: Story = {
    render: () => {
        seedThemeCache("master", {
            faviconUrl: "https://placehold.co/32x32/ff00ff/white.png",
        });
        return (
            <KcPageStory
                kcContext={{
                    realm: { name: "master" },
                }}
            />
        );
    },
};

export const WithCustomColors: Story = {
    render: () => {
        seedThemeCache("master", {
            colorPrimary: "#0066cc",
            colorSecondary: "#6c757d",
            colorAccent: "#28a745",
        });
        return (
            <KcPageStory
                kcContext={{ realm: { name: "master" } }}
            />
        );
    },
};

export const WithCustomLogoSize: Story = {
    render: () => {
        seedThemeCache("master", {
            logoHeightLogin: "120",
        });
        return (
            <KcPageStory
                kcContext={{ realm: { name: "master" } }}
            />
        );
    },
};

export const WithAllCustomizations: Story = {
    render: () => {
        seedThemeCache("master", {
            logoLight: "https://placehold.co/200x80/0066cc/white?text=Brand",
            logoDark: "https://placehold.co/200x80/00ccff/black?text=Brand",
            colorPrimary: "#0066cc",
            colorBackgroundLight: "#f5f7fa",
            colorForegroundLight: "#1a1a2e",
            logoHeightLogin: "100",
        });
        return (
            <KcPageStory
                kcContext={{ realm: { name: "master" } }}
            />
        );
    },
};

export const WithPasskeys: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                enableWebAuthnConditionalUI: true,
                challenge: "Y2hhbGxlbmdl",
                rpId: "localhost",
                authenticators: { authenticators: [{ credentialId: "Y3JlZGVudGlhbA" }] }
            }}
        />
    )
};

export const WithCustomIdentityProviders: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                login: { username: "johndoe", rememberMe: "on" },
                registrationDisabled: true,
                social: {
                    displayInfo: true,
                    providers: [
                        {
                            loginUrl: "linkedin",
                            alias: "linkedin-openid-connect",
                            providerId: "linkedin-openid-connect",
                            displayName: "LinkedIn"
                        },
                        {
                            loginUrl: "openshift",
                            alias: "openshift-v4",
                            providerId: "openshift-v4",
                            displayName: "Openshift v4"
                        },
                        {
                            loginUrl: "company",
                            alias: "company-sso",
                            providerId: "oidc",
                            displayName: "Company SSO"
                        },
                        {
                            loginUrl: "contractors",
                            alias: "contractors",
                            providerId: "saml",
                            displayName: "Contractors &amp; partners of the whole company group"
                        }
                    ]
                }
            }}
        />
    )
};
