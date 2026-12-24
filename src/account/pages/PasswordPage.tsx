import { type KcContext } from "../KcContext";
import { useI18n } from "../i18n";
import { KcForm, KcButton, KcCard, KcAlert, KcInput } from "../components";
import { Label } from "@/components/ui/label";
import { i18nToString } from "../utils/i18n";
import { useEffect, useState } from "react";

export default function PasswordPage({
    kcContext,
}: {
    kcContext: Extract<KcContext, { pageId: "password.ftl" }>;
}) {
    const { i18n } = useI18n({ kcContext });

    const { url, messagesPerField, message, password } = kcContext;

    const title = i18n.msgStr("changePasswordHtmlTitle");

    // Set document title
    useEffect(() => {
        document.title = title;
    }, [title]);

    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [passwordConfirm, setPasswordConfirm] = useState("");
    const [hasNewPasswordBlurred, setHasNewPasswordBlurred] = useState(false);
    const [hasPasswordConfirmBlurred, setHasPasswordConfirmBlurred] = useState(false);

    const isNewPasswordSameAsOld =
        hasNewPasswordBlurred && password?.passwordSet && newPassword !== "" && newPassword === currentPassword;
    const isPasswordConfirmMismatch =
        hasPasswordConfirmBlurred && passwordConfirm !== "" && newPassword !== passwordConfirm;

    const newPasswordError = isNewPasswordSameAsOld
        ? i18n.msgStr("newPasswordSameAsOld")
        : messagesPerField.existsError("password-new") && messagesPerField.get("password-new");
    const passwordConfirmError = isPasswordConfirmMismatch
        ? i18n.msgStr("passwordConfirmNotMatch")
        : messagesPerField.existsError("password-confirm") && messagesPerField.get("password-confirm");

    return (
        <KcCard
                kcContext={kcContext}
                title={title}
                description={i18n.msgStr("allFieldsRequired")}
                className="w-full max-w-lg mx-auto"
            >
                {message && <KcAlert kcContext={kcContext} message={message} className="mb-4" />}

                <KcForm
                    action={url.passwordUrl}
                    method="post"
                    id="kc-password-form"
                >
                    <input type="hidden" name="stateChecker" value={kcContext.stateChecker} />
                    {/* For password managers. Hidden through the parent: index.css forces display on text inputs */}
                    <div hidden>
                        <input
                            type="text"
                            id="username"
                            name="username"
                            value={kcContext.account?.username ?? ""}
                            autoComplete="username"
                            readOnly
                        />
                    </div>

                    <div className="space-y-4">
                        {password?.passwordSet && (
                            <div className="space-y-2">
                                <Label htmlFor="password">
                                    {i18nToString(i18n, "password")}
                                </Label>
                                <KcInput
                                    kcContext={kcContext}
                                    id="password"
                                    name="password"
                                    type="password"
                                    autoFocus={true}
                                    autoComplete="current-password"
                                    value={currentPassword}
                                    onChange={event => setCurrentPassword(event.target.value)}
                                    aria-invalid={messagesPerField.existsError("password")}
                                    aria-describedby={
                                        messagesPerField.existsError("password")
                                            ? "password-error"
                                            : undefined
                                    }
                                    className={
                                        messagesPerField.existsError("password")
                                            ? "border-destructive"
                                            : ""
                                    }
                                />
                                {messagesPerField.existsError("password") && (
                                    <span id="password-error" className="text-sm text-destructive">
                                        {messagesPerField.get("password")}
                                    </span>
                                )}
                            </div>
                        )}

                        <div className="space-y-2">
                            <Label htmlFor="password-new">
                                {i18nToString(i18n, "passwordNew")}
                            </Label>
                            <KcInput
                                kcContext={kcContext}
                                id="password-new"
                                name="password-new"
                                type="password"
                                autoFocus={!password?.passwordSet}
                                autoComplete="new-password"
                                value={newPassword}
                                onChange={event => setNewPassword(event.target.value)}
                                onBlur={() => setHasNewPasswordBlurred(true)}
                                aria-invalid={!!newPasswordError}
                                aria-describedby={newPasswordError ? "password-new-error" : undefined}
                                className={newPasswordError ? "border-destructive" : ""}
                            />
                            {newPasswordError && (
                                <span id="password-new-error" className="text-sm text-destructive" aria-live="polite">
                                    {newPasswordError}
                                </span>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="password-confirm">
                                {i18nToString(i18n, "passwordConfirm")}
                            </Label>
                            <KcInput
                                kcContext={kcContext}
                                id="password-confirm"
                                name="password-confirm"
                                type="password"
                                autoComplete="new-password"
                                value={passwordConfirm}
                                onChange={event => setPasswordConfirm(event.target.value)}
                                onBlur={() => setHasPasswordConfirmBlurred(true)}
                                aria-invalid={!!passwordConfirmError}
                                aria-describedby={passwordConfirmError ? "password-confirm-error" : undefined}
                                className={passwordConfirmError ? "border-destructive" : ""}
                            />
                            {passwordConfirmError && (
                                <span id="password-confirm-error" className="text-sm text-destructive" aria-live="polite">
                                    {passwordConfirmError}
                                </span>
                            )}
                        </div>

                        <div className="mt-6">
                            <KcButton
                                kcContext={kcContext}
                                type="submit"
                                name="submitAction"
                                value="Save"
                                disabled={isNewPasswordSameAsOld || isPasswordConfirmMismatch}
                                className="w-full"
                            >
                                {i18n.msgStr("doSave")}
                            </KcButton>
                        </div>
                    </div>
                </KcForm>
            </KcCard>
    );
}
