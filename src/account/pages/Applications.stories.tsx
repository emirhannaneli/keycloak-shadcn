import type { Meta, StoryObj } from "@storybook/react";
import { createKcPageStory } from "../KcPageStory";

const { KcPageStory } = createKcPageStory({ pageId: "applications.ftl" });

const meta = {
    title: "account/applications.ftl",
    component: KcPageStory
} satisfies Meta<typeof KcPageStory>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                pageId: "applications.ftl",
                applications: {
                    applications: [
                        {
                            realmRolesAvailable: [
                                {
                                    name: "realmRoleName1",
                                    description: "realm role description 1"
                                },
                                {
                                    name: "offline_access",
                                    description: "${role_offline-access}"
                                }
                            ],
                            resourceRolesAvailable: {
                                resource1: [
                                    {
                                        roleName: "Resource Role Name 1",
                                        roleDescription: "Resource role 1 description",
                                        clientName: "Client Name 1",
                                        clientId: "client1"
                                    }
                                ],
                                resource2: [
                                    {
                                        roleName: "Resource Role Name 2",
                                        clientName: "Client Name 1",
                                        clientId: "client1"
                                    }
                                ]
                            },
                            additionalGrants: ["${offlineToken}"],
                            clientScopesGranted: ["${profileScopeConsentText}", "scope2"],
                            effectiveUrl: "#",
                            client: {
                                id: "7afaaf7d-f2d5-44f5-a966-e5297f0b2b7a",
                                clientId: "application1",
                                name: "Application 1",
                                consentRequired: true
                            }
                        },
                        {
                            realmRolesAvailable: [
                                {
                                    name: "Realm Role Name 1"
                                }
                            ],
                            resourceRolesAvailable: {},
                            additionalGrants: [],
                            clientScopesGranted: [],
                            effectiveUrl: "#",
                            client: {
                                clientId: "application2",
                                name: "Application 2"
                            }
                        }
                    ]
                }
            }}
        />
    )
};

export const WithError: Story = {
    render: () => <KcPageStory kcContext={{ message: { type: "error", summary: "Client not found." } }} />
};

// No Available Roles or Grants Scenario
export const NoAvailableRolesOrGrants: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                pageId: "applications.ftl",
                applications: {
                    applications: [
                        {
                            realmRolesAvailable: [],
                            resourceRolesAvailable: {},
                            additionalGrants: [],
                            clientScopesGranted: [],
                            effectiveUrl: "#",
                            client: {
                                clientId: "application1",
                                name: "Application 1",
                                consentRequired: true
                            }
                        }
                    ]
                }
            }}
        />
    )
};

// Consent Not Required Scenario
export const ConsentNotRequired: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                pageId: "applications.ftl",
                applications: {
                    applications: [
                        {
                            realmRolesAvailable: [],
                            resourceRolesAvailable: {},
                            additionalGrants: [],
                            clientScopesGranted: [],
                            effectiveUrl: "#",
                            client: {
                                clientId: "application1",
                                name: "Application 1",
                                consentRequired: false // No consent required
                            }
                        }
                    ]
                }
            }}
        />
    )
};

// No Roles Available but Consent Required Scenario
export const NoRolesButConsentRequired: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                pageId: "applications.ftl",
                applications: {
                    applications: [
                        {
                            realmRolesAvailable: [],
                            resourceRolesAvailable: {},
                            additionalGrants: [],
                            clientScopesGranted: ["scope1", "scope2"], // Consent required but no roles
                            effectiveUrl: "#",
                            client: {
                                clientId: "application1",
                                name: "Application 1",
                                consentRequired: true
                            }
                        }
                    ]
                }
            }}
        />
    )
};

// Only Resource Roles Available Scenario
export const OnlyResourceRolesAvailable: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                pageId: "applications.ftl",
                applications: {
                    applications: [
                        {
                            realmRolesAvailable: [], // No realm roles
                            resourceRolesAvailable: {
                                resource1: [
                                    {
                                        roleName: "Resource Role Name 1",
                                        roleDescription: "Resource role 1 description",
                                        clientName: "Client Name 1",
                                        clientId: "client1"
                                    }
                                ]
                            },
                            additionalGrants: [],
                            clientScopesGranted: [],
                            effectiveUrl: "#",
                            client: {
                                clientId: "application1",
                                name: "Application 1",
                                consentRequired: true
                            }
                        }
                    ]
                }
            }}
        />
    )
};

// No Additional Grants Scenario
export const NoAdditionalGrants: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                pageId: "applications.ftl",
                applications: {
                    applications: [
                        {
                            realmRolesAvailable: [
                                {
                                    name: "Realm Role Name 1"
                                }
                            ],
                            resourceRolesAvailable: {},
                            additionalGrants: [], // No additional grants
                            clientScopesGranted: [],
                            effectiveUrl: "#",
                            client: {
                                clientId: "application1",
                                name: "Application 1",
                                consentRequired: true
                            }
                        }
                    ]
                }
            }}
        />
    )
};
