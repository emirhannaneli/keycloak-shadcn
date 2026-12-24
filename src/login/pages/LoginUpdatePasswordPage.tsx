import { Eye, EyeOff } from "lucide-react";
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import { useState } from "react";
import { type KcContext } from "../KcContext";
import { useI18n } from "../i18n";
import { KcForm, KcCheckbox, KcInput, KcButton, KcCard, KcAlert } from "../components";
import { Label } from "@/components/ui/label";

export default function LoginUpdatePasswordPage({
    kcContext,
}: {
    kcContext: Extract<KcContext, { pageId: "login-update-password.ftl" }>;
}) {
    const { i18n } = useI18n({ kcContext });

    const { url, messagesPerField, message, isAppInitiatedAction } = kcContext;
    const [revealed, setRevealed] = useState<Record<string, boolean>>({});
    const hasError = messagesPerField.existsError("password", "password-confirm");

    return (
        <div className="flex min-h-screen items-center justify-center p-4">
            <KcCard
                kcContext={kcContext}
                title={i18n.msgStr("updatePasswordTitle")}
                className="w-full max-w-md"
            >
                {!hasError && message && (message.type !== "warning" || !isAppInitiatedAction) && (
                    <KcAlert kcContext={kcContext} message={message} className="mb-4" />
                )}

                <KcForm
                    action={url.loginAction}
                    method="post"
                    id="kc-passwd-update-form"
                >
                    <div className="space-y-4">
                        {["password-new", "password-confirm"].map(name => {
                            const isNew = name === "password-new";
                            const field = isNew ? "password" : name;
                            const invalid = messagesPerField.existsError(field);
                            return (
                                <div key={name} className="space-y-2">
                                    <Label htmlFor={name}>{i18n.msg(isNew ? "passwordNew" : "passwordConfirm")}</Label>
                                    <div className="relative [&_input[type]]:!pe-9">
                                        <KcInput
                                            name={name}
                                            type={revealed[name] ? "text" : "password"}
                                            autoFocus={isNew}
                                            autoComplete="new-password"
                                            aria-invalid={hasError}
                                            aria-describedby={invalid ? `input-error-${field}` : undefined}
                                        />
                                        <KcButton
                                            type="button"
                                            variant="ghost"
                                            size="icon"
                                            className="absolute end-0 top-0 text-muted-foreground"
                                            aria-label={i18n.msgStr(revealed[name] ? "hidePassword" : "showPassword")}
                                            aria-controls={name}
                                            onClick={() => setRevealed(prev => ({ ...prev, [name]: !prev[name] }))}
                                        >
                                            {revealed[name] ? <EyeOff size={16} /> : <Eye size={16} />}
                                        </KcButton>
                                    </div>
                                    {invalid && (
                                        <span
                                            id={`input-error-${field}`}
                                            className="text-sm text-destructive"
                                            aria-live="polite"
                                            dangerouslySetInnerHTML={{ __html: kcSanitize(messagesPerField.get(field)) }}
                                        />
                                    )}
                                </div>
                            );
                        })}

                        <KcCheckbox name="logout-sessions" label={i18n.msgStr("logoutOtherSessions")} />

                        <div className="flex gap-3">
                            <KcButton
                                kcContext={kcContext}
                                type="submit"
                                className="flex-1"
                            >
                                {i18n.msgStr("doSubmit")}
                            </KcButton>
                            {isAppInitiatedAction && (
                                <KcButton
                                    kcContext={kcContext}
                                    type="submit"
                                    name="cancel-aia"
                                    value="true"
                                    formNoValidate
                                    variant="outline"
                                >
                                    {i18n.msgStr("doCancel")}
                                </KcButton>
                            )}
                        </div>
                    </div>
                </KcForm>
            </KcCard>
        </div>
    );
}

