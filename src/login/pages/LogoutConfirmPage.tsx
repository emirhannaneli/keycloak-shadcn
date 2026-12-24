import { type KcContext } from "../KcContext";
import { useI18n } from "../i18n";
import { KcForm, KcButton, KcCard, KcAlert } from "../components";
import { LogOut } from "lucide-react";

export default function LogoutConfirmPage({
    kcContext,
}: {
    kcContext: Extract<KcContext, { pageId: "logout-confirm.ftl" }>;
}) {
    const { i18n } = useI18n({ kcContext });

    const { url, message, logoutConfirm, client } = kcContext;

    return (
        <div className="flex min-h-screen items-center justify-center p-4">
            <KcCard
                kcContext={kcContext}
                title={i18n.msgStr("logoutConfirmTitle")}
                className="w-full max-w-md"
            >
                {message && (message.type !== "warning" || !kcContext.isAppInitiatedAction) && <KcAlert kcContext={kcContext} message={message} className="mb-6" />}

                <div className="flex items-center justify-center mb-6">
                    <LogOut className="h-16 w-16 text-primary" />
                </div>

                <p className="pb-4 text-center text-sm">{i18n.msg("logoutConfirmHeader")}</p>

                <KcForm action={url.logoutConfirmAction} id="kc-logout-confirm-form">
                    <input type="hidden" name="session_code" value={logoutConfirm.code} />
                    <KcButton type="submit" name="confirmLogout" value={i18n.msgStr("doLogout")} className="w-full">
                        {i18n.msg("doLogout")}
                    </KcButton>
                </KcForm>
                {!logoutConfirm.skipLink && client?.baseUrl && (
                    <KcButton variant="outline" className="w-full" asChild>
                        <a href={client.baseUrl}>{i18n.msg("backToApplication")}</a>
                    </KcButton>
                )}
            </KcCard>
        </div>
    );
}

