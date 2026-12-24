import { Label } from "@/components/ui/label";
import { type KcContext } from "../KcContext";
import { useI18n } from "../i18n";
import { KcInput, KcCard, KcAlert } from "../components";
import { Key } from "lucide-react";

export default function CodePage({
    kcContext,
}: {
    kcContext: Extract<KcContext, { pageId: "code.ftl" }>;
}) {
    const { i18n } = useI18n({ kcContext });

    const { code, message } = kcContext;

    return (
        <div className="flex min-h-screen items-center justify-center p-4">
            <KcCard
                kcContext={kcContext}
                title={code.success ? i18n.msgStr("codeSuccessTitle") : i18n.msgStr("codeErrorTitle", code.error ?? "")}
                className="w-full max-w-md"
            >
                {message && (message.type !== "warning" || !kcContext.isAppInitiatedAction) && <KcAlert kcContext={kcContext} message={message} />}
                {code.success ? (
                    <div className="rounded-lg bg-muted p-4 text-center space-y-2">
                        <Key className="mx-auto mb-2 h-8 w-8 text-primary" />
                        <Label htmlFor="code">{i18n.msg("copyCodeInstruction")}</Label>
                        <KcInput id="code" value={code.code} readOnly />
                    </div>
                ) : code.error && (
                    <KcAlert kcContext={kcContext} message={{ type: "error", summary: code.error }} />
                )}
            </KcCard>
        </div>
    );
}

