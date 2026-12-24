import { type KcContext } from "../KcContext";
import { useI18n } from "../i18n";
import { KcForm, KcButton, KcCard, KcAlert, KcInput } from "../components";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Lock, Shield, Link2, Monitor, Grid, Mail, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import {
    useAccountProfile,
    type AccountUpdatePayload,
    type UserProfileAttributeMetadata
} from "../utils/accountProfile";

// The fields Keycloak stores on the user itself, not among its attributes, with their autocomplete token
const STANDARD_FIELDS = {
    username: "username",
    email: "email",
    firstName: "given-name",
    lastName: "family-name"
};

const isStandardField = (name: string): name is keyof typeof STANDARD_FIELDS => name in STANDARD_FIELDS;

export default function AccountPage({
    kcContext,
}: {
    kcContext: Extract<KcContext, { pageId: "account.ftl" }>;
}) {
    const { i18n } = useI18n({ kcContext });

    const { url, messagesPerField, message, realm, features } = kcContext;
    // Keycloak also sends the first value of each user attribute; Keycloakify's type leaves them out
    const account: typeof kcContext.account & { attributes?: Record<string, string> } = kcContext.account;

    // The legacy account.ftl context does NOT carry User Profile metadata
    // (input type, options, required, ...). So — exactly like keycloak.v3 — we read
    // and write the profile through the Account REST API, using a token obtained
    // via the public `account-console` client. See ../utils/accountProfile.ts.
    // That token takes a redirect, which would throw away the message of a legacy form POST.
    const { state: profileState, save } = useAccountProfile({
        accountUrl: message ? undefined : url.accountUrl,
        locale: i18n.currentLanguage.languageTag
    });
    const rest = profileState.status === "ready" ? profileState : undefined;

    // Errors / status for the REST-based save (keycloak.v3 style).
    const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
    const [saving, setSaving] = useState(false);
    const [saveSuccess, setSaveSuccess] = useState(false);

    // Surface why the REST path failed (token/redirect-uri/CORS) so it can be fixed;
    // we still degrade gracefully to the legacy HTML form POST + account.attributes.
    useEffect(() => {
        if (profileState.status === "error") {
            console.warn(
                "[AccountPage] Account REST API unavailable, falling back to legacy form. Reason:",
                profileState.error
            );
        }
    }, [profileState]);

    /** Like advancedMsgStr, but also knows the translations added in the realm's localization settings. */
    const resolveText = (text: string, ...args: string[]) => {
        const realmText = rest?.realmTexts[text.replace(/^\$\{(.+)\}$/, "$1")];
        if (realmText === undefined) return i18n.advancedMsgStr(text, ...args);
        // Java MessageFormat: '' is an escaped apostrophe
        return realmText.replace(/''/g, "'").replace(/\{(\d+)\}/g, (placeholder, i) => args[Number(i)] ?? placeholder);
    };

    const restMetadata = rest?.profile.userProfileMetadata?.attributes;
    const metadata: UserProfileAttributeMetadata[] = restMetadata ?? [
        ...Object.keys(STANDARD_FIELDS).map(name => ({
            name,
            displayName: `\${${name}}`,
            required: true,
            readOnly: name === "username" && !realm.editUsernameAllowed
        })),
        ...Object.keys(account.attributes ?? {})
            .filter(name => !isStandardField(name))
            .map(name => ({ name }))
    ];
    const profile = rest?.profile ?? account;

    const fields = metadata
        // The locale has its own switcher in the page header
        .filter(({ name }) => name !== "locale" && !(name === "username" && realm.registrationEmailAsUsername))
        .map(attribute => {
            const { name, displayName } = attribute;
            const label = displayName ? resolveText(displayName) : name;
            const value = isStandardField(name) ? profile[name] : profile.attributes?.[name];
            return {
                ...attribute,
                // An unknown ${key} comes back unchanged
                label: /^\$\{.*\}$/.test(label) ? name : label,
                values: (Array.isArray(value) ? value : [value ?? ""]).filter(v => v !== "")
            };
        });

    // Combine REST field errors with any server-rendered (legacy form) errors.
    const getError = (field: string): string | undefined => {
        if (fieldErrors[field]) return fieldErrors[field];
        return messagesPerField.existsError(field) ? messagesPerField.get(field) : undefined;
    };

    const handleRestSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        const { submitter } = e.nativeEvent as SubmitEvent;
        const isCancel = submitter instanceof HTMLButtonElement && submitter.value === "Cancel";
        if (!save || !rest || isCancel) return; // let the native HTML form POST happen
        e.preventDefault();
        setSaving(true);
        setSaveSuccess(false);
        setFieldErrors({});

        const data = new FormData(e.currentTarget);

        // Keycloak empties every editable attribute missing from the payload, so start from the stored ones
        const attributes = { ...rest.profile.attributes };
        const payload: AccountUpdatePayload = {
            email: rest.profile.email,
            firstName: rest.profile.firstName,
            lastName: rest.profile.lastName,
            attributes
        };
        for (const { name, readOnly } of fields) {
            if (readOnly) continue;
            const values = data.getAll(name).map(String).filter(value => value.trim() !== "");
            if (isStandardField(name)) payload[name] = values[0] ?? "";
            else attributes[name] = values;
        }

        const result = await save(payload);
        setSaving(false);
        if (result.ok) {
            setSaveSuccess(true);
            return;
        }
        const errs: Record<string, string> = {};
        for (const { field: name, errorMessage, params } of result.errors) {
            const field = fields.find(f => f.name === name);
            errs[field?.name ?? "__global"] = resolveText(
                errorMessage ?? "error-invalid-value",
                // The first parameter names the attribute
                ...(params ?? []).map((param, i) => (i === 0 && field ? field.label : resolveText(String(param))))
            );
        }
        if (result.message) errs["__global"] = resolveText(result.message);
        setFieldErrors(errs);
    };

    const title = i18n.msgStr("editAccountHtmlTitle");

    // Set document title
    useEffect(() => {
        document.title = title;
    }, [title]);

    const countCards = [
        { id: "sessions" as const, label: i18n.msgStr("sessions"), icon: Monitor },
        features.identityFederation && {
            id: "linkedAccounts" as const,
            label: i18n.msgStr("federatedIdentity"),
            icon: Link2
        }
    ]
        .filter(card => card !== false)
        // Shown empty while loading, so that the page does not jump
        .filter(({ id }) => !rest || rest.counts[id] !== undefined);
    const emailVerified = rest?.profile.emailVerified;

    // Quick access links
    const quickLinks = [
        features.passwordUpdateSupported && {
            id: "password",
            label: i18n.msgStr("password"),
            icon: Lock,
            href: url.passwordUrl
        },
        { id: "totp", label: i18n.msgStr("authenticator"), icon: Shield, href: url.totpUrl },
        { id: "sessions", label: i18n.msgStr("sessions"), icon: Monitor, href: url.sessionsUrl },
        { id: "applications", label: i18n.msgStr("applications"), icon: Grid, href: url.applicationsUrl }
    ].filter(link => link !== false);

    const helperText = (text: string | undefined) =>
        text && (
            <p
                className="text-xs text-muted-foreground"
                dangerouslySetInnerHTML={{ __html: kcSanitize(resolveText(text)) }}
            />
        );

    return (
        <div className="space-y-6 w-full">
            {/* Summary Cards */}
            {profileState.status !== "error" && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {countCards.map(({ id, label, icon: Icon }) => (
                        <Card key={id}>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">{label}</CardTitle>
                                <Icon className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{rest?.counts[id] ?? <>&nbsp;</>}</div>
                            </CardContent>
                        </Card>
                    ))}

                    {emailVerified !== undefined && (
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">{i18n.msgStr("email")}</CardTitle>
                                <Mail className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="flex items-center gap-2">
                                    {emailVerified ? (
                                        <>
                                            <CheckCircle2 className="h-5 w-5 text-green-500" />
                                            <span className="text-sm font-medium">{i18n.msgStr("verified")}</span>
                                        </>
                                    ) : (
                                        <Badge variant="destructive">{i18n.msgStr("notVerified")}</Badge>
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    )}
                </div>
            )}

            {/* Quick Access */}
            <Card>
                <CardHeader>
                    <CardTitle>{i18n.msgStr("quickAccess")}</CardTitle>
                    <CardDescription>{i18n.msgStr("quickAccessDescription")}</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {quickLinks.map((link) => {
                            const Icon = link.icon;
                            return (
                                <a
                                    key={link.id}
                                    href={link.href}
                                    className={cn(
                                        "flex items-center gap-4 p-4 rounded-lg border transition-colors",
                                        "hover:bg-accent hover:text-accent-foreground",
                                        "cursor-pointer"
                                    )}
                                >
                                    <div className="p-2 rounded-md bg-primary/10">
                                        <Icon className="h-5 w-5 text-primary" />
                                    </div>
                                    <h3 className="flex-1 font-semibold">{link.label}</h3>
                                </a>
                            );
                        })}
                    </div>
                </CardContent>
            </Card>

            {/* Account Information Form */}
            <KcCard
                kcContext={kcContext}
                title={title}
                className="w-full mx-auto"
            >
                {message && <KcAlert kcContext={kcContext} message={message} className="mb-4" />}
                {saveSuccess && (
                    <KcAlert
                        kcContext={kcContext}
                        message={{ type: "success", summary: i18n.msgStr("accountUpdatedMessage") }}
                        className="mb-4"
                    />
                )}
                {fieldErrors["__global"] && (
                    <KcAlert kcContext={kcContext} message={{ type: "error", summary: fieldErrors["__global"] }} className="mb-4" />
                )}

                <div className="mb-4 text-sm text-muted-foreground">
                    <span className="text-destructive">*</span> {i18n.msgStr("requiredFields")}
                </div>

                <KcForm
                    key={rest ? "rest" : "legacy"}
                    action={url.accountUrl}
                    method="post"
                    id="kc-account-form"
                    className="w-full"
                    onSubmit={handleRestSubmit}
                >
                    <input type="hidden" id="stateChecker" name="stateChecker" value={kcContext.stateChecker} />

                    <div className="space-y-4 w-full">
                        {fields.map(field => {
                            const { name, annotations } = field;
                            const error = getError(name);
                            return (
                                <div key={name} className="space-y-2">
                                    <Label id={`${name}-label`} htmlFor={name}>
                                        {field.label}
                                        {field.required && !field.readOnly && <span className="text-destructive">*</span>}
                                    </Label>
                                    {helperText(annotations?.inputHelperTextBefore)}
                                    <FieldInput
                                        field={field}
                                        // Without metadata the server decides, as in Keycloak's own template
                                        required={!!restMetadata && !!field.required}
                                        hasError={!!error}
                                        resolveText={resolveText}
                                    />
                                    {error && (
                                        <span id={`${name}-error`} className="text-sm text-destructive">
                                            {error}
                                        </span>
                                    )}
                                    {helperText(annotations?.inputHelperTextAfter ?? annotations?.inputHelperText)}
                                </div>
                            );
                        })}

                        {/* Save comes first: Enter in a field presses the form's first submit button */}
                        <div className="mt-6 flex flex-col sm:flex-row-reverse gap-3">
                            <KcButton
                                kcContext={kcContext}
                                type="submit"
                                name="submitAction"
                                value="Save"
                                // Until the profile is loaded, saving would post only the first value of each attribute
                                disabled={saving || profileState.status === "loading"}
                            >
                                {i18n.msgStr("doSave")}
                            </KcButton>
                            <KcButton
                                kcContext={kcContext}
                                type="submit"
                                name="submitAction"
                                value="Cancel"
                                variant="outline"
                                formNoValidate
                            >
                                {i18n.msgStr("doCancel")}
                            </KcButton>
                        </div>
                    </div>
                </KcForm>
            </KcCard>
        </div>
    );
}

/** The control for one profile field, chosen by its inputType annotation as on Keycloak's own profile forms. */
function FieldInput({
    field,
    required,
    hasError,
    resolveText
}: {
    field: UserProfileAttributeMetadata & { label: string; values: string[] };
    required: boolean;
    hasError: boolean;
    resolveText: (text: string) => string;
}) {
    const { name, label, values, validators, annotations = {} } = field;
    const inputType =
        annotations.inputType || annotations["input-type"] || (name === "email" ? "email" : "text");
    const multiple = field.multivalued || inputType.startsWith("multiselect");

    const control = {
        name,
        disabled: field.readOnly,
        "aria-invalid": hasError,
        "aria-describedby": hasError ? `${name}-error` : undefined
    };

    /** Optional text: an unknown key comes back unchanged. */
    const lookUp = (key: string) => {
        const text = resolveText(key);
        return text === key ? undefined : text;
    };
    const placeholder = annotations.inputTypePlaceholder
        ? resolveText(annotations.inputTypePlaceholder)
        : lookUp(`profile.attributes.${name}.placeholder`);

    const options =
        validators?.[annotations.inputOptionsFromValidation ?? "options"]?.options ??
        validators?.options?.options ??
        annotations.options ??
        [];

    if (/^(multi)?select/.test(inputType) && options.length > 0) {
        const optionLabel = (option: string) => {
            const { inputOptionLabels, inputOptionLabelsI18nPrefix } = annotations;
            if (inputOptionLabels) return resolveText(inputOptionLabels[option] ?? option);
            return lookUp(`${inputOptionLabelsI18nPrefix ?? `profile.attributes.${name}.options`}.${option}`) ?? option;
        };
        // A stored value that is no longer an option must stay, or saving would silently change it
        const choices = [...new Set([...options, ...values])];

        if (inputType === "select" && !multiple) {
            return (
                <Select name={name} defaultValue={values[0]} disabled={field.readOnly} required={required}>
                    <SelectTrigger
                        id={name}
                        className={hasError ? "border-destructive" : ""}
                        aria-invalid={hasError}
                        aria-describedby={control["aria-describedby"]}
                    >
                        <SelectValue placeholder={placeholder} />
                    </SelectTrigger>
                    <SelectContent>
                        {!required && <SelectItem value="">—</SelectItem>}
                        {choices.map(option => (
                            <SelectItem key={option} value={option}>
                                {optionLabel(option)}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            );
        }

        return (
            <div
                id={name}
                role={multiple ? "group" : "radiogroup"}
                aria-labelledby={`${name}-label`}
                className="space-y-2"
            >
                {choices.map(option => {
                    const choice = {
                        ...control,
                        id: `${name}-${option}`,
                        value: option,
                        defaultChecked: values.includes(option)
                    };
                    return (
                        <div key={option} className="flex items-center gap-2">
                            {multiple ? (
                                <Checkbox {...choice} />
                            ) : (
                                <input type="radio" {...choice} required={required} className="h-4 w-4 accent-primary" />
                            )}
                            <Label htmlFor={choice.id}>{optionLabel(option)}</Label>
                        </div>
                    );
                })}
            </div>
        );
    }

    if (inputType === "checkbox" || inputType === "boolean") {
        return (
            <div className="flex items-center gap-2">
                <Checkbox {...control} id={name} value="true" defaultChecked={values[0] === "true"} required={required} />
                <Label htmlFor={name}>{lookUp(`profile.attributes.${name}.label`) ?? label}</Label>
            </div>
        );
    }

    // One input per value, and an empty one to add another; emptying an input removes its value.
    // shortcut: one new value per save, add/remove buttons if users need to enter several at a time.
    const rows = multiple ? [...values, ""] : [values[0]];
    return (
        // Remounted when the saved values change, so that the inputs match them again
        <div key={multiple ? values.join("\n") : undefined} className="space-y-2">
            {rows.map((value, i) => {
                const input = {
                    ...control,
                    id: i === 0 ? name : `${name}-${i}`,
                    "aria-labelledby": `${name}-label`,
                    defaultValue: value,
                    required: required && rows.length === 1,
                    placeholder,
                    maxLength: toNumber(annotations.inputTypeMaxlength),
                    minLength: toNumber(annotations.inputTypeMinlength)
                };
                return inputType === "textarea" ? (
                    <Textarea
                        key={i}
                        {...input}
                        rows={toNumber(annotations.inputTypeRows ?? annotations.rows) ?? 4}
                        cols={toNumber(annotations.inputTypeCols)}
                    />
                ) : (
                    <KcInput
                        key={i}
                        {...input}
                        type={typeThatHolds(inputType.replace(/^html5-/, ""), value)}
                        autoComplete={isStandardField(name) ? STANDARD_FIELDS[name] : undefined}
                        pattern={annotations.inputTypePattern}
                        size={toNumber(annotations.inputTypeSize)}
                        min={annotations.inputTypeMin}
                        max={annotations.inputTypeMax}
                        step={annotations.inputTypeStep}
                    />
                );
            })}
        </div>
    );
}

/** A date or number input shows a stored value it cannot parse as empty, and saving would then erase it. */
const typeThatHolds = (type: string, value = "") => {
    const input = document.createElement("input");
    input.type = type;
    input.value = value;
    return input.value === value ? type : "text";
};

const toNumber = (value: string | number | undefined) => (value === undefined ? undefined : Number(value));
