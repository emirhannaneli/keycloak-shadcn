import type { Meta, StoryObj } from "@storybook/react-vite";
import { createKcPageStory } from "../KcPageStory";

const { KcPageStory } = createKcPageStory({ pageId: "login-username.ftl" });

const meta = {
    title: "login/login-username.ftl",
    component: KcPageStory
} satisfies Meta<typeof KcPageStory>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    render: () => <KcPageStory />
};

export const WithEmailAsUsername: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                realm: {
                    loginWithEmailAllowed: true,
                    registrationEmailAsUsername: true
                }
            }}
        />
    )
};

export const WithAllOptions: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                realm: { password: true, registrationAllowed: true, rememberMe: true },
                login: { rememberMe: "on" },
                enableWebAuthnConditionalUI: true,
                challenge: "Y2hhbGxlbmdl",
                rpId: "localhost",
                social: {
                    displayInfo: true,
                    providers: [
                        { loginUrl: "google", alias: "google", providerId: "google", displayName: "Google" },
                        { loginUrl: "company", alias: "company-sso", providerId: "oidc", displayName: "Company SSO" }
                    ]
                }
            }}
        />
    )
};
