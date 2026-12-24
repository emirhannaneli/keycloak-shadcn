import { kcSanitize } from "keycloakify/lib/kcSanitize";
import { type KcContext } from "../KcContext";
import { useI18n } from "../i18n";
import { KcForm, KcButton, KcCard } from "../components";
import { Separator } from "@/components/ui/separator";

export default function TermsPage({
    kcContext,
}: {
    kcContext: Extract<KcContext, { pageId: "terms.ftl" }>;
}) {
    const { i18n } = useI18n({ kcContext });

    const { url } = kcContext;
    const termsText = i18n.msgStr("termsText") || i18n.msgStr("termsPlainText");

    return (
        <div className="flex min-h-screen items-center justify-center p-4">
            <KcCard
                kcContext={kcContext}
                title={i18n.msgStr("termsTitle")}
                className="w-full max-w-2xl"
            >
                <div
                    id="kc-terms-text"
                    className="space-y-2 text-sm [&_:is(h1,h2,h3)]:font-semibold [&_:is(ol,ul)]:ps-5 [&_a]:text-primary [&_a]:underline [&_ol]:list-decimal [&_ul]:list-disc"
                    dangerouslySetInnerHTML={{ __html: kcSanitize(termsText) }}
                />

                <Separator className="my-4" />

                <KcForm action={url.loginAction} id="kc-tos-form" className="space-y-4">
                    <KcButton type="submit" name="accept" value={i18n.msgStr("doAccept")} className="w-full">
                        {i18n.msg("doAccept")}
                    </KcButton>
                    <KcButton type="submit" name="cancel" value={i18n.msgStr("doDecline")} variant="outline" className="w-full" formNoValidate>
                        {i18n.msg("doDecline")}
                    </KcButton>
                </KcForm>
            </KcCard>
        </div>
    );
}

