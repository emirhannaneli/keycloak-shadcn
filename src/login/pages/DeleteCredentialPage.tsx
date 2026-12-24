import { type KcContext } from "../KcContext";
import { useI18n } from "../i18n";
import { KcForm, KcButton, KcCard } from "../components";
import { Key, AlertTriangle } from "lucide-react";

export default function DeleteCredentialPage({
    kcContext,
}: {
    kcContext: Extract<KcContext, { pageId: "delete-credential.ftl" }>;
}) {
    const { i18n } = useI18n({ kcContext });

    const { url, credentialLabel } = kcContext;

    return (
        <div className="flex min-h-screen items-center justify-center p-4">
            <KcCard
                kcContext={kcContext}
                title={i18n.msgStr("deleteCredentialTitle", credentialLabel)}
                className="w-full max-w-md [overflow-wrap:anywhere]"
            >
                <div className="flex items-center justify-center mb-6">
                    <div className="relative">
                        <Key className="h-16 w-16 text-destructive" />
                        <AlertTriangle className="absolute -top-1 -right-1 h-6 w-6 text-destructive fill-destructive" />
                    </div>
                </div>

                <p className="pb-4 text-center text-sm">{i18n.msg("deleteCredentialMessage", credentialLabel)}</p>

                <KcForm
                    action={url.loginAction}
                    method="post"
                    id="kc-delete-credential-form"
                >
                    <div className="space-y-3">
                        <KcButton
                            kcContext={kcContext}
                            type="submit"
                            name="accept"
                            value={i18n.msgStr("doConfirmDelete")}
                            variant="destructive"
                            className="w-full"
                        >
                            <Key className="me-2 h-4 w-4" />
                            {i18n.msgStr("doConfirmDelete")}
                        </KcButton>
                        <KcButton
                            kcContext={kcContext}
                            type="submit"
                            name="cancel-aia"
                            value="true"
                            formNoValidate
                            variant="outline"
                            className="w-full"
                        >
                            {i18n.msgStr("doCancel")}
                        </KcButton>
                    </div>
                </KcForm>
            </KcCard>
        </div>
    );
}

