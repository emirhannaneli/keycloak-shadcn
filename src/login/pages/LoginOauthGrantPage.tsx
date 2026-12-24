import { type KcContext } from "../KcContext";
import { useI18n } from "../i18n";
import { KcForm, KcButton, KcCard, KcAlert } from "../components";
import { Shield, CheckCircle2, XCircle } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export default function LoginOauthGrantPage({
    kcContext,
}: {
    kcContext: Extract<KcContext, { pageId: "login-oauth-grant.ftl" }>;
}) {
    const { i18n } = useI18n({ kcContext });

    const { url, message, oauth, client } = kcContext;
    const clientName = client.name ? i18n.advancedMsgStr(client.name) : client.clientId;

    return (
        <div className="flex min-h-screen items-center justify-center p-4">
            <KcCard
                kcContext={kcContext}
                title={i18n.msgStr("oauthGrantTitle", clientName)}
                className="w-full max-w-md [overflow-wrap:anywhere]"
            >
                {message && (message.type !== "warning" || !kcContext.isAppInitiatedAction) && <KcAlert kcContext={kcContext} message={message} className="mb-6" />}

                {(client.name || client.attributes?.logoUri) && (
                    <div className="text-center mb-6">
                        {client.attributes?.logoUri ? (
                            <img src={client.attributes.logoUri} alt="" className="mx-auto h-12 mb-3" />
                        ) : (
                            <Shield className="mx-auto h-12 w-12 text-primary mb-3" />
                        )}
                        <h3 className="text-lg font-semibold">{clientName}</h3>
                        {client.name && client.clientId && (
                            <p className="text-xs text-muted-foreground mt-1">{client.clientId}</p>
                        )}
                    </div>
                )}

                <div className="mb-6">
                    <p className="text-sm font-medium mb-3">{i18n.msg("oauthGrantRequest")}</p>
                    <ul className="space-y-2">
                        {oauth.clientScopesRequested.map((scope, index) => (
                            <li key={index} className="flex items-start gap-2 text-sm">
                                <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                                <span>
                                    {i18n.advancedMsg(scope.consentScreenText)}
                                    {scope.dynamicScopeParameter && <>: <b>{scope.dynamicScopeParameter}</b></>}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>

                {(client?.attributes?.policyUri || client?.attributes?.tosUri) && (
                    <>
                        <Separator className="my-4" />
                        <div className="text-xs text-muted-foreground space-y-1">
                            <p>{i18n.msg("oauthGrantInformation", clientName)}</p>
                            {client.attributes.policyUri && (
                                <p>
                                    {i18n.msg("oauthGrantReview")}{" "}
                                    <a
                                        href={client.attributes.policyUri}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-primary underline-offset-4 hover:underline"
                                    >
                                        {i18n.msg("oauthGrantPolicy")}
                                    </a>
                                </p>
                            )}
                            {client.attributes.tosUri && (
                                <p>
                                    {i18n.msg("oauthGrantReview")}{" "}
                                    <a
                                        href={client.attributes.tosUri}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-primary underline-offset-4 hover:underline"
                                    >
                                        {i18n.msg("oauthGrantTos")}
                                    </a>
                                </p>
                            )}
                        </div>
                    </>
                )}

                <KcForm
                    action={url.oauthAction}
                    method="post"
                    id="kc-oauth-grant-form"
                >
                    <input type="hidden" name="code" value={oauth.code} />
                    <div className="mt-6 space-y-3">
                        <KcButton
                            kcContext={kcContext}
                            type="submit"
                            name="accept"
                            value={i18n.msgStr("doYes")}
                            className="w-full"
                        >
                            <CheckCircle2 className="me-2 h-4 w-4" />
                            {i18n.msgStr("doYes")}
                        </KcButton>
                        <KcButton
                            kcContext={kcContext}
                            type="submit"
                            name="cancel"
                            value={i18n.msgStr("doNo")}
                            variant="outline"
                            className="w-full"
                        >
                            <XCircle className="me-2 h-4 w-4" />
                            {i18n.msgStr("doNo")}
                        </KcButton>
                    </div>
                </KcForm>
            </KcCard>
        </div>
    );
}

