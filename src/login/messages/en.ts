/* spell-checker: disable */
const messages = {
    // Common actions
    doLogIn: "Sign In",
    doRegister: "Register",
    doSubmit: "Submit",
    doCancel: "Cancel",
    doContinue: "Continue",
    doAccept: "Accept",
    doDecline: "Decline",
    doForgotPassword: "Forgot Password?",
    doLogout: "Logout",
    doBack: "Back",
    doYes: "Yes",
    doNo: "No",
    doIgnore: "Ignore",
    doClickHere: "Click here",
    doTryAgain: "Try again",
    doTryAnotherWay: "Try Another Way",

    // Page titles
    loginTitle: "Sign in to {0}",
    loginTitleHtml: "{0}",
    registerTitle: "Register",
    loginAccountTitle: "Sign in to your account",
    loginTotpTitle: "Mobile Authenticator Setup",
    loginProfileTitle: "Update Account Information",
    loginIdpReviewProfileTitle: "Update Account Information",
    oauthGrantTitle: "Grant Access to {0}",
    oauthGrantTitleHtml: "{0}",
    emailVerifyTitle: "Email verification",
    emailForgotTitle: "Forgot Your Password?",
    updateEmailTitle: "Update email",
    updatePasswordTitle: "Update password",
    termsTitle: "Terms and Conditions",
    errorTitle: "We are sorry...",
    errorTitleHtml: "We are <strong>sorry</strong> ...",

    // Form fields
    username: "Username",
    usernameOrEmail: "Username or email",
    email: "Email",
    firstName: "First name",
    lastName: "Last name",
    password: "Password",
    passwordNew: "New Password",
    passwordConfirm: "Confirm password",
    passwordNewConfirm: "New Password confirmation",
    rememberMe: "Remember me",
    authenticatorCode: "One-time code",
    hidePassword: "Hide password",
    showPassword: "Show password",

    // Messages
    noAccount: "New user?",
    backToLogin: "Back to Login",
    loginTimeout: "Your login attempt timed out. Login will start from the beginning.",
    reauthenticate: "Please re-authenticate to continue",
    authenticateStrong: "Strong authentication required to continue",
    consentDenied: "Consent denied.",
    unknownUser: "Unknown user",
    realmChoice: "Realm",

    // Identity provider
    "identity-provider-login-label": "Sign in with social",
    emailLinkIdpTitle: "Link {0}",

    // Terms
    termsPlainText: "Terms and conditions to be defined.",
    termsAcceptanceRequired: "You must agree to our terms and conditions.",
    acceptTerms: "I agree to the terms and conditions",

    // OAuth Grant
    oauthGrantInformation: "Make sure you trust {0} by learning how {0} will handle your data.",
    oauthGrantReview: "You could review the ",
    oauthGrantTos: "terms of service.",
    oauthGrantPolicy: "privacy policy.",

    // Email update
    emailUpdateConfirmationSentTitle: "Confirmation email sent",
    emailUpdateConfirmationSent:
        "A confirmation email has been sent to {0}. You must follow the instructions of the former to complete the email update.",
    emailUpdatedTitle: "Email updated",
    emailUpdated: "The account email has been successfully updated to {0}.",

    // Code
    codeSuccessTitle: "Success code",
    codeErrorTitle: "Error code: {0}",

    // Delete credential
    deleteCredentialTitle: "Delete {0}",
    deleteCredentialMessage: "Do you want to delete {0}?",

    // Alert messages
    "alert.error": "Error",
    "alert.warning": "Warning",
    "alert.success": "Success",
    "alert.info": "Info",

    // Other
    displayUnsupported: "Requested display type unsupported",
    browserRequired: "Browser required to login",
    browserContinue: "Browser required to complete login",
    recaptchaFailed: "Invalid Recaptcha",
    recaptchaNotConfigured: "Recaptcha is required, but not configured",
    themeSwitch: "Theme",
    themeLight: "Light",
    themeDark: "Dark",
    themeSystem: "System",
    languageSwitch: "Language",

    // Other pages
    restartLoginTooltip: "Restart login",
    proceedWithAction: "&raquo; Click here to proceed",
    confirmOverrideIdpTitle: "Broker link already exists",
    pageExpiredMsg1: "To restart the login process",
    confirmOverrideIdpContinue: "Yes, override link with current account",
    emailLinkIdp4: "If you already verified the email in different browser",
    emailLinkIdp5: "to continue.",
    oauth2DeviceVerificationTitle: "Device Login",
    verifyOAuth2DeviceUserCode: "Enter the code provided by your device and click Submit",
    oauthGrantRequest: "Do you grant these access privileges?",
    pageExpiredTitle: "Page has expired",
    pageExpiredMsg2: "To continue the login process",
    clientCertificate: "X509 client certificate:",
    noCertificate: "[No Certificate]",
    doX509Login: "You will be logged in as:",
    requiredFields: "Required fields",
    emailInstructionUsername: "Enter your username and we will send you instructions on how to create a new password.",
    "saml.post-form.title": "Authentication Redirect",
    "saml.post-form.message": "Redirecting, please wait.",
    "saml.post-form.js-disabled": "JavaScript is disabled. We strongly recommend to enable it. Click the button below to continue. ",
    loginChooseAuthenticator: "Select login method",

    // Logout
    "frontchannel-logout.title": "Logging out",
    "frontchannel-logout.message": "You are logging out from following apps",
    logoutOtherSessions: "Sign out from other devices",
    logoutConfirmTitle: "Logging out",
    logoutConfirmHeader: "Do you want to log out?",

    // Delete account
    deleteAccountConfirm: "Delete account confirmation",
    irreversibleAction: "This action is irreversible",
    deletingImplies: "Deleting your account implies:",
    loggingOutImmediately: "Logging you out immediately",
    errasingData: "Erasing all your data",
    finalDeletionConfirmation: "If you delete your account, it cannot be restored. To keep your account, click Cancel.",
    doConfirmDelete: "Confirm deletion",

    // One-time code setup
    loginTotpStep1: "Install one of the following applications on your mobile:",
    loginTotpManualStep2: "Open the application and enter the key:",
    loginTotpScanBarcode: "Scan barcode?",
    loginTotpManualStep3: "Use the following configuration values if the application allows setting them:",
    loginTotpType: "Type",
    loginTotpAlgorithm: "Algorithm",
    loginTotpDigits: "Digits",
    loginTotpInterval: "Interval",
    loginTotpCounter: "Counter",
    loginTotpStep2: "Open the application and scan the barcode:",
    loginTotpUnableToScan: "Unable to scan?",
    loginTotpStep3: "Enter the one-time code provided by the application and click Submit to finish the setup.",
    loginTotpStep3DeviceName: "Provide a Device Name to help you manage your OTP devices.",
    loginTotpDeviceName: "Device Name",
    "otp-reset-description": "Which OTP configuration should be removed?",
    "loginTotp.totp": "Time-based",
    "loginTotp.hotp": "Counter-based",

    // Recovery codes
    "recovery-code-config-header": "Recovery Authentication Codes",
    "recovery-code-config-warning-title": "These recovery codes won't appear again after leaving this page",
    "recovery-code-config-warning-message":
        "Make sure to print, download, or copy them to a password manager and keep them safe. Canceling this setup will remove these recovery codes from your account.",
    "recovery-codes-print": "Print",
    "recovery-codes-download": "Download",
    "recovery-codes-copy": "Copy",
    "recovery-codes-confirmation-message": "I have saved these codes somewhere safe",
    "recovery-codes-label-default": "Recovery codes",
    "recovery-codes-action-complete": "Complete setup",
    "recovery-codes-action-cancel": "Cancel setup",
    "auth-recovery-code-header": "Login with a recovery authentication code",
    "auth-recovery-code-prompt": "Recovery code #{0}",
    "recovery-codes-download-file-header": "Keep these recovery codes somewhere safe.",
    "recovery-codes-download-file-description":
        "Recovery codes are single-use passcodes that allow you to sign in to your account if you do not have access to your authenticator.",
    "recovery-codes-download-file-date": "These codes were generated on",

    // Passkeys
    "passkey-autofill-select": "Select your passkey",
    "webauthn-doAuthenticate": "Sign in with Passkey",
    "passkey-login-title": "Passkey login",
    "webauthn-login-title": "Passkey login",
    "passkey-available-authenticators": "Available Passkeys",
    "webauthn-available-authenticators": "Available Passkeys",
    "passkey-createdAt-label": "Created",
    "webauthn-createdAt-label": "Created",
    "webauthn-error-title": "Passkey Error",
    "webauthn-registration-title": "Passkey Registration",
    "webauthn-unsupported-browser-text": "WebAuthn is not supported by this browser. Try another one or contact your administrator.",
    "passkey-unsupported-browser-text": "Passkey is not supported by this browser. Try another one or contact your administrator.",
    "webauthn-registration-init-label": "Passkey (Default Label)",
    "webauthn-registration-init-label-prompt": "Please input your registered passkey's label",
    internal: "Internal",
    unknown: "Unknown",

    // Validation errors
    "error-user-attribute-required": "Please specify this field.",
    "error-invalid-multivalued-size": "Attribute {0} must have at least {1} and at most {2} value(s).",
    invalidPasswordMaxLengthMessage: "Invalid password: maximum length {0}.",
    invalidPasswordNotEmailMessage: "Invalid password: must not be equal to the email.",
    "error-invalid-length-too-long": "Maximal length is {2}.",
    "error-invalid-length-too-short": "Minimal length is {1}.",
    "error-number-out-of-range-too-big": "Number must have maximal value of {2}.",
    "error-number-out-of-range-too-small": "Number must have minimal value of {1}.",

    // Consent scopes
    profileScopeConsentText: "User profile",
    emailScopeConsentText: "Email address",
    addressScopeConsentText: "Address",
    phoneScopeConsentText: "Phone number",
    offlineAccessScopeConsentText: "Offline Access",
    samlRoleListScopeConsentText: "My Roles",
    rolesScopeConsentText: "User roles",
    organizationScopeConsentText: "Organization",

    // Required actions
    "requiredAction.CONFIGURE_TOTP": "Configure OTP",
    "requiredAction.TERMS_AND_CONDITIONS": "Terms and Conditions",
    "requiredAction.UPDATE_PASSWORD": "Update Password",
    "requiredAction.UPDATE_PROFILE": "Update Profile",
    "requiredAction.VERIFY_EMAIL": "Verify Email",
    "requiredAction.CONFIGURE_RECOVERY_AUTHN_CODES": "Generate Recovery Codes",
    "requiredAction.webauthn-register-passwordless": "Webauthn Register Passwordless",

    // Login methods
    "otp-display-name": "Authenticator Application",
    "otp-help-text": "Enter a verification code from authenticator application.",
    "password-display-name": "Password",
    "password-help-text": "Sign in by entering your password.",
    "auth-username-form-display-name": "Username",
    "auth-username-form-help-text": "Start sign in by entering your username",
    "auth-username-password-form-display-name": "Username and password",
    "auth-username-password-form-help-text": "Sign in by entering your username and password.",
    "auth-x509-client-username-form-display-name": "X509 Certificate",
    "auth-x509-client-username-form-help-text": "Sign in with an X509 client certificate.",
    "auth-recovery-authn-code-form-display-name": "Recovery Authentication Code",
    "auth-recovery-authn-code-form-help-text": "Enter a recovery authentication code from a previously generated list.",
    "webauthn-display-name": "Passkey",
    "webauthn-help-text": "Use your Passkey to sign in.",
    "webauthn-passwordless-display-name": "Passkey",
    "webauthn-passwordless-help-text": "Use your Passkey for passwordless sign in.",
    "identity-provider-redirector": "Connect with another Identity Provider",
    "idp-email-verification-display-name": "Email Verification",
    "idp-email-verification-help-text": "Link your account by validating your email.",
    "idp-username-password-form-display-name": "Username and password",
    "idp-username-password-form-help-text": "Link your account by logging in.",
};

export default messages;
/* spell-checker: enable */

