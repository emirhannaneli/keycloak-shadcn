import { useEffect, useState } from "react";
import { type KcContext } from "../KcContext";
import { useI18n } from "../i18n";
import { KcCard, KcButton, KcAlert } from "../components";
import { Loader2 } from "lucide-react";

export default function SamlPostFormPage({
    kcContext,
}: {
    kcContext: Extract<KcContext, { pageId: "saml-post-form.ftl" }>;
}) {
    const { i18n } = useI18n({ kcContext });

    const { samlPost, message } = kcContext;
    const [form, setForm] = useState<HTMLFormElement | null>(null);

    useEffect(() => {
        if (form && samlPost.url !== "#") form.requestSubmit();
    }, [form, samlPost.url]);

    return (
        <div className="flex min-h-screen items-center justify-center p-4">
            <KcCard
                kcContext={kcContext}
                title={i18n.msgStr("saml.post-form.title")}
                className="w-full max-w-md"
            >
                {message && (message.type !== "warning" || !kcContext.isAppInitiatedAction) && <KcAlert kcContext={kcContext} message={message} />}
                <div className="flex flex-col items-center justify-center py-8">
                    <Loader2 className="h-8 w-8 animate-spin text-primary mb-4" />
                    <p className="text-sm text-muted-foreground">
                        {i18n.msg("saml.post-form.message")}
                    </p>
                </div>

                {samlPost?.url && (
                    <form
                        id="saml-post-form"
                        method="post"
                        action={samlPost.url}
                        name="saml-post-binding"
                        ref={setForm}
                    >
                        {samlPost.SAMLRequest && (
                            <input type="hidden" name="SAMLRequest" value={samlPost.SAMLRequest} />
                        )}
                        {samlPost.SAMLResponse && (
                            <input type="hidden" name="SAMLResponse" value={samlPost.SAMLResponse} />
                        )}
                        {samlPost.relayState && (
                            <input type="hidden" name="RelayState" value={samlPost.relayState} />
                        )}
                        <noscript>
                            <p>{i18n.msg("saml.post-form.js-disabled")}</p>
                            <KcButton type="submit">{i18n.msg("doContinue")}</KcButton>
                        </noscript>
                    </form>
                )}
            </KcCard>
        </div>
    );
}


