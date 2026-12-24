import { type KcContext } from "../KcContext";
import { useI18n } from "../i18n";
import { KcCard, KcButton, KcForm, KcAlert } from "../components";
import { i18nToString } from "../utils/i18n";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useEffect } from "react";

export default function ApplicationsPage({
    kcContext,
}: {
    kcContext: Extract<KcContext, { pageId: "applications.ftl" }>;
}) {
    const { i18n } = useI18n({ kcContext });

    const { url, message, applications } = kcContext;

    const title = i18n.msgStr("applications");

    // Set document title
    useEffect(() => {
        document.title = title;
    }, [title]);

    // Like Keycloak's own advancedMsg, a ${key} without a translation is shown as key
    const advancedText = (text: string) => i18n.advancedMsgStr(text).replace(/^\$\{(.+)\}$/, "$1");

    return (
        <KcCard
                kcContext={kcContext}
                title={title}
                className="w-full max-w-4xl"
            >
                {message && <KcAlert kcContext={kcContext} message={message} className="mb-4" />}

                {applications?.applications && applications.applications.length > 0 ? (
                    <KcForm action={url.applicationsUrl} method="post" className="space-y-6">
                        <input type="hidden" name="stateChecker" value={kcContext.stateChecker} />
                        <input type="hidden" name="referrer" value={kcContext.stateChecker} />

                        {applications.applications.map((app, index) => (
                            <div key={index} className="space-y-4">
                                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                                    <div className="[overflow-wrap:anywhere]">
                                        <h3 className="text-lg font-semibold">
                                            {app.client.name ? advancedText(app.client.name) : app.client.clientId}
                                        </h3>
                                        <p className="text-sm text-muted-foreground">
                                            {app.client.clientId}
                                        </p>
                                    </div>
                                    <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
                                        {app.effectiveUrl && (
                                            <KcButton
                                                kcContext={kcContext}
                                                type="button"
                                                variant="outline"
                                                onClick={() => {
                                                    window.location.href = app.effectiveUrl!;
                                                }}
                                            >
                                                {i18n.msgStr("openApplication")}
                                            </KcButton>
                                        )}
                                        {((app.client.consentRequired && app.clientScopesGranted.length > 0) ||
                                            app.additionalGrants.length > 0) && (
                                            <KcButton
                                                kcContext={kcContext}
                                                type="submit"
                                                variant="destructive"
                                                name="clientId"
                                                value={app.client.id}
                                            >
                                                {i18n.msgStr("revoke")}
                                            </KcButton>
                                        )}
                                    </div>
                                </div>

                                {(!app.client.consentRequired ||
                                    app.realmRolesAvailable?.length > 0 ||
                                    Object.keys(app.resourceRolesAvailable || {}).length > 0 ||
                                    app.additionalGrants?.length > 0 ||
                                    app.clientScopesGranted?.length > 0) && (
                                    <div className="space-y-3">
                                        {app.realmRolesAvailable && app.realmRolesAvailable.length > 0 && (
                                            <div>
                                                <h4 className="text-sm font-medium mb-2">
                                                    {i18nToString(i18n, "realmRoles" as any) || "Realm Roles"}
                                                </h4>
                                                <div className="flex flex-wrap gap-2">
                                                    {app.realmRolesAvailable.map((role, roleIndex) => (
                                                        <Badge key={roleIndex} variant="secondary">
                                                            {advancedText(role.name)}
                                                            {role.description && (
                                                                <span className="ml-1 text-xs opacity-70">
                                                                    ({advancedText(role.description)})
                                                                </span>
                                                            )}
                                                        </Badge>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {app.resourceRolesAvailable &&
                                            Object.keys(app.resourceRolesAvailable).length > 0 && (
                                                <div>
                                                    <h4 className="text-sm font-medium mb-2">
                                                        {i18nToString(i18n, "resourceRoles" as any) || "Resource Roles"}
                                                    </h4>
                                                    {Object.entries(app.resourceRolesAvailable).map(
                                                        ([resource, roles]) => (
                                                            <div key={resource} className="mb-2">
                                                                <p className="text-xs text-muted-foreground mb-1">
                                                                    {roles[0]?.clientName ? advancedText(roles[0].clientName) : resource}:
                                                                </p>
                                                                <div className="flex flex-wrap gap-2">
                                                                    {roles.map((role, roleIndex) => (
                                                                        <Badge key={roleIndex} variant="outline">
                                                                            {advancedText(role.roleName)}
                                                                            {role.roleDescription && (
                                                                                <span className="ml-1 text-xs opacity-70">
                                                                                    ({advancedText(role.roleDescription)})
                                                                                </span>
                                                                            )}
                                                                        </Badge>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                        )
                                                    )}
                                                </div>
                                            )}

                                        {app.additionalGrants && app.additionalGrants.length > 0 && (
                                            <div>
                                                <h4 className="text-sm font-medium mb-2">
                                                    {i18nToString(i18n, "additionalGrants") || "Additional Grants"}
                                                </h4>
                                                <div className="flex flex-wrap gap-2">
                                                    {app.additionalGrants.map((grant, grantIndex) => (
                                                        <Badge key={grantIndex} variant="secondary">
                                                            {advancedText(grant)}
                                                        </Badge>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {(!app.client.consentRequired || app.clientScopesGranted.length > 0) && (
                                            <div>
                                                <h4 className="text-sm font-medium mb-2">
                                                    {i18n.msgStr("grantedPermissions")}
                                                </h4>
                                                <div className="flex flex-wrap gap-2">
                                                    {app.client.consentRequired ? (
                                                        app.clientScopesGranted.map((scope, scopeIndex) => (
                                                            <Badge key={scopeIndex} variant="outline">
                                                                {advancedText(scope)}
                                                            </Badge>
                                                        ))
                                                    ) : (
                                                        <Badge variant="outline">{i18n.msgStr("fullAccess")}</Badge>
                                                    )}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                )}

                                {index < (applications.applications?.length || 0) - 1 && (
                                    <Separator className="my-4" />
                                )}
                            </div>
                        ))}
                    </KcForm>
                ) : (
                    <p className="text-muted-foreground text-center py-8">
                        {i18nToString(i18n, "noApplications" as any) || "No applications"}
                    </p>
                )}
            </KcCard>
    );
}
