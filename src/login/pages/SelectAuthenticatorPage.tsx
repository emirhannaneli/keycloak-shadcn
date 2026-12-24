import { type KcContext } from "../KcContext";
import { useI18n } from "../i18n";
import { KcForm, KcButton, KcCard, KcAlert } from "../components";
import { Shield } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export default function SelectAuthenticatorPage({
    kcContext,
}: {
    kcContext: Extract<KcContext, { pageId: "select-authenticator.ftl" }>;
}) {
    const { i18n } = useI18n({ kcContext });

    const { url, auth, message } = kcContext;

    const authenticationSelections = auth.authenticationSelections;

    return (
        <div className="flex min-h-screen items-center justify-center p-4">
            <KcCard
                kcContext={kcContext}
                title={i18n.msgStr("loginChooseAuthenticator")}
                className="w-full max-w-md"
            >
                {message && (message.type !== "warning" || !kcContext.isAppInitiatedAction) && (
                    <KcAlert kcContext={kcContext} message={message} className="mb-6" />
                )}
                <KcForm action={url.loginAction} method="post" id="kc-select-credential-form" className="space-y-3">
                    {authenticationSelections.map((selection, index) => (
                        <div key={selection.authExecId}>
                            <KcButton
                                kcContext={kcContext}
                                type="submit"
                                name="authenticationExecution"
                                value={selection.authExecId}
                                variant={index === 0 ? "default" : "outline"}
                                className="h-auto w-full justify-start whitespace-normal text-start"
                            >
                                <Shield className="mr-2 h-4 w-4 shrink-0" />
                                <span>
                                    {i18n.advancedMsgStr(selection.displayName)}
                                    <span className="mt-1 block text-xs font-normal">
                                        {i18n.advancedMsgStr(selection.helpText)}
                                    </span>
                                </span>
                            </KcButton>
                            {index < authenticationSelections.length - 1 && <Separator className="my-3" />}
                        </div>
                    ))}
                </KcForm>
            </KcCard>
        </div>
    );
}


