import { useState } from "react";
import { type KcContext } from "../KcContext";
import { useI18n } from "../i18n";
import { KcForm, KcButton, KcCard, KcAlert } from "../components";
import { Building2 } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export default function SelectOrganizationPage({
    kcContext,
}: {
    kcContext: Extract<KcContext, { pageId: "select-organization.ftl" }>;
}) {
    const { i18n } = useI18n({ kcContext });

    const { url, message, user } = kcContext;
    const [isSubmitting, setIsSubmitting] = useState(false);

    return (
        <div className="flex min-h-screen items-center justify-center p-4">
            <KcCard
                kcContext={kcContext}
                title={i18n.msgStr("organization.select")}
                className="w-full max-w-md"
            >
                {message && (message.type !== "warning" || !kcContext.isAppInitiatedAction) && <KcAlert kcContext={kcContext} message={message} className="mb-6" />}

                <KcForm action={url.loginAction} id="kc-select-organization-form">
                    <div className="space-y-3">
                        {user.organizations?.map((org, index) => (
                            <div key={org.alias}>
                                {index > 0 && <Separator className="my-3" />}
                                <KcButton
                                    id={`organization-${org.alias}`}
                                    type="button"
                                    disabled={isSubmitting}
                                    onClick={event => {
                                        const form = event.currentTarget.form;
                                        const input = form?.elements.namedItem("kc.org");
                                        if (!form || !(input instanceof HTMLInputElement)) return;
                                        input.value = org.alias;
                                        setIsSubmitting(true);
                                        if (form.requestSubmit) form.requestSubmit();
                                        else form.submit();
                                    }}
                                    variant={index === 0 ? "default" : "outline"}
                                    className="h-auto w-full justify-start whitespace-normal text-start [overflow-wrap:anywhere]"
                                >
                                    <Building2 className="me-2 h-4 w-4 flex-shrink-0" />
                                    {org.name ?? org.alias}
                                </KcButton>
                            </div>
                        ))}
                    </div>
                    <input type="hidden" name="kc.org" />
                </KcForm>
            </KcCard>
        </div>
    );
}


