import type { Meta, StoryObj } from "@storybook/react";
import { createKcPageStory } from "../KcPageStory";

const { KcPageStory } = createKcPageStory({ pageId: "account.ftl" });

const meta = {
    title: "account/account.ftl",
    component: KcPageStory
} satisfies Meta<typeof KcPageStory>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    render: () => <KcPageStory />
};

/**
 * UsernameNotEditable:
 * - Purpose: Test the scenario where the username field is not editable.
 * - Scenario: The component renders, but the username field is disabled.
 * - Key Aspect: Ensures that the `editUsernameAllowed` condition is respected and the username field is read-only.
 */
export const UsernameNotEditable: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                account: {
                    username: "john_doe",
                    email: "john.doe@gmail.com",
                    firstName: "John",
                    lastName: "Doe"
                },
                realm: {
                    registrationEmailAsUsername: false,
                    editUsernameAllowed: false
                },
                referrer: {
                    url: "/home"
                },
                url: {
                    accountUrl: "/account"
                },
                messagesPerField: {
                    printIfExists: () => ""
                },
                stateChecker: "state-checker"
            }}
        />
    )
};

/**
 * WithValidationErrors:
 * - Purpose: Test the form when there are validation errors.
 * - Scenario: The component renders with error messages for invalid input in the fields.
 * - Key Aspect: Ensures that error messages are properly displayed and the user can correct their inputs.
 */
export const WithValidationErrors: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                account: {
                    username: "john_doe",
                    email: "",
                    firstName: "",
                    lastName: "Doe"
                },
                realm: {
                    registrationEmailAsUsername: false,
                    editUsernameAllowed: true
                },
                referrer: {
                    url: "/home"
                },
                url: {
                    accountUrl: "/account"
                },
                messagesPerField: {
                    printIfExists: (field: string) => (field === "email" || field === "firstName" ? "has-error" : ""),
                    existsError: (field: string) => field === "email" || field === "firstName",
                    get: (field: string) => {
                        if (field === "email") return "Email is required.";
                        if (field === "firstName") return "First name is required.";
                        return "";
                    },
                    exists: () => false
                },
                stateChecker: "state-checker"
            }}
        />
    )
};
/**
 * EmailAsUsername:
 * - Purpose: Test the form where email is used as the username.
 * - Scenario: The component renders without a separate username field, and the email field is treated as the username.
 * - Key Aspect: Ensures the form functions correctly when `registrationEmailAsUsername` is enabled.
 */
export const EmailAsUsername: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                account: {
                    email: "john.doe@gmail.com",
                    firstName: "John",
                    lastName: "Doe"
                },
                realm: {
                    registrationEmailAsUsername: true
                },
                referrer: {
                    url: "/home"
                },
                url: {
                    accountUrl: "/account"
                },
                messagesPerField: {
                    printIfExists: () => ""
                },
                stateChecker: "state-checker"
            }}
        />
    )
};

/**
 * WithCustomAttributes:
 * - Purpose: Verify that custom User Profile attributes render in the account form.
 * - Scenario: The legacy account context exposes attribute *values* under
 *   `account.attributes` (Record<string, string>). Standard fields are filtered out.
 * - Note: Selects, textareas and required marks need the User Profile metadata, which
 *   AccountPage.tsx loads from a running Keycloak — there is none in this context.
 */
export const WithCustomAttributes: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                account: {
                    username: "john_doe",
                    email: "john.doe@gmail.com",
                    firstName: "John",
                    lastName: "Doe",
                    attributes: {
                        // standard fields are present here too but get filtered out
                        username: "john_doe",
                        email: "john.doe@gmail.com",
                        firstName: "John",
                        lastName: "Doe",
                        // custom attributes:
                        phoneNumber: "+90 555 123 45 67",
                        department: "engineering"
                    }
                },
                realm: {
                    registrationEmailAsUsername: false,
                    editUsernameAllowed: true
                },
                url: {
                    accountUrl: "/account"
                },
                messagesPerField: {
                    printIfExists: () => ""
                },
                stateChecker: "state-checker"
            } as any}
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
            } as any}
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
            } as any}
        />
    ),
};

export const WithLightLogoOnly: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                realm: {
                    displayNameHtml:
                        "<!--logo-light:https://placehold.co/200x80/0066cc/white?text=Light+Only-->",
                },
            } as any}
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
            } as any}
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
            } as any}
        />
    ),
};

function seedThemeCache(realm: string, data: Record<string, string>) {
    localStorage.setItem(
        "kc-theme-config",
        JSON.stringify({ realm, data })
    );
}

export const WithSPILogo: Story = {
    render: () => {
        seedThemeCache("master", {
            logoLight: "https://placehold.co/200x80/0066cc/white?text=SPI+Light",
            logoDark: "https://placehold.co/200x80/00ccff/black?text=SPI+Dark",
        });
        return (
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            <KcPageStory kcContext={{ realm: { name: "master" } } as any} />
        );
    },
};

export const WithSPIFavicon: Story = {
    render: () => {
        seedThemeCache("master", {
            faviconUrl: "https://placehold.co/32x32/ff00ff/white.png",
        });
        return (
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            <KcPageStory kcContext={{ realm: { name: "master" } } as any} />
        );
    },
};

export const WithCustomColors: Story = {
    render: () => {
        seedThemeCache("master", {
            colorPrimary: "#0066cc",
            colorAccent: "#28a745",
        });
        return (
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            <KcPageStory kcContext={{ realm: { name: "master" } } as any} />
        );
    },
};

export const WithCustomLogoSize: Story = {
    render: () => {
        seedThemeCache("master", {
            logoHeightAccount: "72",
        });
        return (
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            <KcPageStory kcContext={{ realm: { name: "master" } } as any} />
        );
    },
};

export const WithNavbarTopbar: Story = {
    render: () => {
        seedThemeCache("master", { accountNavbar: "topbar" });
        return (
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            <KcPageStory kcContext={{ realm: { name: "master" } } as any} />
        );
    },
};

export const WithNavbarSidebar: Story = {
    render: () => {
        seedThemeCache("master", { accountNavbar: "sidebar" });
        return (
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            <KcPageStory kcContext={{ realm: { name: "master" } } as any} />
        );
    },
};
