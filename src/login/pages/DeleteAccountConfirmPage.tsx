import { type KcContext } from "../KcContext";
import { useI18n } from "../i18n";
import { KcForm, KcButton, KcCard, KcAlert } from "../components";
import { Trash2, AlertTriangle } from "lucide-react";

export default function DeleteAccountConfirmPage({
    kcContext,
}: {
    kcContext: Extract<KcContext, { pageId: "delete-account-confirm.ftl" }>;
}) {
    const { i18n } = useI18n({ kcContext });

    const { url, message, triggered_from_aia } = kcContext;

    return (
        <div className="flex min-h-screen items-center justify-center p-4">
            <KcCard
                kcContext={kcContext}
                title={i18n.msgStr("deleteAccountConfirm")}
                className="w-full max-w-md"
            >
                {message && (message.type !== "warning" || !kcContext.isAppInitiatedAction) && <KcAlert kcContext={kcContext} message={message} className="mb-6" />}

                <div className="flex items-center justify-center mb-6">
                    <div className="relative">
                        <Trash2 className="h-16 w-16 text-destructive" />
                        <AlertTriangle className="absolute -top-1 -right-1 h-6 w-6 text-destructive fill-destructive" />
                    </div>
                </div>

                <div className="space-y-2 pb-4 text-sm">
                    <p className="font-semibold text-destructive">{i18n.msg("irreversibleAction")}</p>
                    <p>{i18n.msg("deletingImplies")}</p>
                    <ul className="list-disc ps-5">
                        <li>{i18n.msg("loggingOutImmediately")}</li>
                        <li>{i18n.msg("errasingData")}</li>
                    </ul>
                    <p>{i18n.msg("finalDeletionConfirmation")}</p>
                </div>

                <KcForm
                    action={url.loginAction}
                    method="post"
                    id="kc-delete-account-confirm-form"
                >
                    <div className="space-y-3">
                        <KcButton
                            kcContext={kcContext}
                            type="submit"
                            variant="destructive"
                            className="w-full"
                        >
                            <Trash2 className="me-2 h-4 w-4" />
                            {i18n.msgStr("doConfirmDelete")}
                        </KcButton>
                        {triggered_from_aia && (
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
                        )}
                    </div>
                </KcForm>
            </KcCard>
        </div>
    );
}

