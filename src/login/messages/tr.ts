/* spell-checker: disable */
const messages = {
    // Common actions
    doLogIn: "Oturum Aç",
    doRegister: "Kayıt Ol",
    doSubmit: "Gönder",
    doCancel: "İptal",
    doContinue: "Devam Et",
    doAccept: "Kabul Et",
    doDecline: "Reddet",
    doForgotPassword: "Şifremi Unuttum?",
    doLogout: "Çıkış Yap",
    doBack: "Geri",
    doYes: "Evet",
    doNo: "Hayır",
    doIgnore: "Yoksay",
    doClickHere: "Buraya Tıklayın",
    doTryAgain: "Tekrar Dene",
    doTryAnotherWay: "Başka Bir Yol Dene",

    // Page titles
    loginTitle: "{0} adresinde oturum açın",
    loginTitleHtml: "{0}",
    registerTitle: "Kayıt Ol",
    loginAccountTitle: "Hesabınıza giriş yapın",
    loginTotpTitle: "Mobil Kimlik Doğrulama Kurulumu",
    loginProfileTitle: "Hesap Bilgilerini Güncelle",
    loginIdpReviewProfileTitle: "Hesap Bilgilerini Güncelle",
    oauthGrantTitle: "{0} adresine Erişim Ver",
    oauthGrantTitleHtml: "{0}",
    emailVerifyTitle: "E-posta Doğrulama",
    emailForgotTitle: "Şifrenizi mi Unuttunuz?",
    updateEmailTitle: "E-posta güncelle",
    updatePasswordTitle: "Şifre güncelle",
    termsTitle: "Şartlar ve Koşullar",
    errorTitle: "Üzgünüz...",
    errorTitleHtml: "<strong>Üzgünüz</strong> ...",

    // Form fields
    username: "Kullanıcı Adı",
    usernameOrEmail: "Kullanıcı adı veya e-posta",
    email: "E-posta",
    firstName: "Ad",
    lastName: "Soyad",
    password: "Şifre",
    passwordNew: "Yeni Şifre",
    passwordConfirm: "Şifre Onayı",
    passwordNewConfirm: "Yeni Şifre Onayı",
    rememberMe: "Beni Hatırla",
    authenticatorCode: "Tek Kullanımlık Kod",
    hidePassword: "Şifreyi Gizle",
    showPassword: "Şifreyi Göster",

    // Messages
    noAccount: "Yeni kullanıcı?",
    backToLogin: "Giriş Sayfasına Dön",
    loginTimeout: "Giriş denemeniz zaman aşımına uğradı. Giriş baştan başlayacak.",
    reauthenticate: "Devam etmek için lütfen yeniden kimlik doğrulaması yapın",
    authenticateStrong: "Devam etmek için güçlü kimlik doğrulaması gerekli",
    consentDenied: "Onay reddedildi.",
    unknownUser: "Bilinmeyen kullanıcı",
    realmChoice: "Realm",

    // Identity provider
    "identity-provider-login-label": "Sosyal medya ile giriş yap",
    emailLinkIdpTitle: "{0} Bağla",

    // Terms
    termsPlainText: "Tanımlanacak şartlar ve koşullar.",
    termsAcceptanceRequired: "Şartlar ve koşullarımızı kabul etmelisiniz.",
    acceptTerms: "Şartlar ve koşulları kabul ediyorum",

    // OAuth Grant
    oauthGrantInformation: "{0} uygulamasının verilerinizi nasıl işleyeceğini öğrenerek {0} uygulamasına güvendiğinizden emin olun.",
    oauthGrantReview: "Şunları inceleyebilirsiniz: ",
    oauthGrantTos: "kullanım şartları.",
    oauthGrantPolicy: "gizlilik politikası.",

    // Email update
    emailUpdateConfirmationSentTitle: "Onay e-postası gönderildi",
    emailUpdateConfirmationSent:
        "{0} adresine bir onay e-postası gönderildi. E-posta güncellemesini tamamlamak için e-postadaki talimatları takip etmelisiniz.",
    emailUpdatedTitle: "E-posta güncellendi",
    emailUpdated: "Hesap e-postası başarıyla {0} olarak güncellendi.",

    // Code
    codeSuccessTitle: "Başarılı kod",
    codeErrorTitle: "Hata kodu: {0}",

    // Delete credential
    deleteCredentialTitle: "{0} Sil",
    deleteCredentialMessage: "{0} öğesini silmek istiyor musunuz?",

    // Alert messages
    "alert.error": "Hata",
    "alert.warning": "Uyarı",
    "alert.success": "Başarılı",
    "alert.info": "Bilgi",

    // Other
    displayUnsupported: "İstenen görüntüleme türü desteklenmiyor",
    browserRequired: "Giriş yapmak için tarayıcı gerekli",
    browserContinue: "Girişi tamamlamak için tarayıcı gerekli",
    recaptchaFailed: "Geçersiz Recaptcha",
    recaptchaNotConfigured: "Recaptcha gerekli, ancak yapılandırılmamış",
    themeSwitch: "Tema",
    themeLight: "Aydınlık",
    themeDark: "Koyu",
    themeSystem: "Sistem",
    languageSwitch: "Dil",

    // Other pages
    restartLoginTooltip: "Girişi yeniden başlat",
    proceedWithAction: "» Devam etmek için buraya tıklayın",
    confirmOverrideIdpTitle: "Kimlik sağlayıcı bağlantısı zaten mevcut",
    pageExpiredMsg1: "Giriş işlemini yeniden başlatmak için",
    confirmOverrideIdpContinue: "Evet, mevcut bağlantıyı bu hesapla değiştir",
    emailLinkIdp4: "E-postayı farklı tarayıcıda zaten doğruladıysanız",
    emailLinkIdp5: "devam etmek için.",
    oauth2DeviceVerificationTitle: "Cihaz Girişi",
    verifyOAuth2DeviceUserCode: "Cihazınızda görünen kodu girin ve Gönder'e tıklayın",
    oauthGrantRequest: "Bu erişim izinlerini veriyor musunuz?",
    pageExpiredTitle: "Sayfanın Süresi Doldu",
    pageExpiredMsg2: "Giriş işlemine devam etmek için",
    clientCertificate: "X509 istemci sertifikası:",
    noCertificate: "[Sertifika Yok]",
    doX509Login: "Şu kullanıcı olarak giriş yapacaksınız:",
    requiredFields: "Zorunlu alanlar",
    emailInstructionUsername: "Kullanıcı adınızı girin, size yeni şifre oluşturma talimatlarını gönderelim.",
    "saml.post-form.title": "Kimlik Doğrulama Yönlendirmesi",
    "saml.post-form.message": "Yönlendiriliyorsunuz, lütfen bekleyin.",
    "saml.post-form.js-disabled": "JavaScript devre dışı. Etkinleştirmenizi önemle öneririz. Devam etmek için aşağıdaki düğmeye tıklayın.",
    loginChooseAuthenticator: "Giriş yöntemini seçin",

    // Logout
    "frontchannel-logout.title": "Çıkış yapılıyor",
    "frontchannel-logout.message": "Şu uygulamalardan çıkış yapılıyor",
    logoutOtherSessions: "Diğer cihazlardan çıkış yap",
    logoutConfirmTitle: "Çıkış Yap",
    logoutConfirmHeader: "Çıkış yapmak istiyor musunuz?",

    // Delete account
    deleteAccountConfirm: "Hesap silme onayı",
    irreversibleAction: "Bu işlem geri alınamaz",
    deletingImplies: "Hesabınızı sildiğinizde:",
    loggingOutImmediately: "Oturumunuz hemen kapatılır",
    errasingData: "Tüm verileriniz silinir",
    finalDeletionConfirmation: "Hesabınızı silerseniz geri getirilemez. Hesabınızı korumak için İptal'e tıklayın.",
    doConfirmDelete: "Silmeyi Onayla",

    // One-time code setup
    loginTotpStep1: "Cep telefonunuzda aşağıdaki uygulamalardan birini yükleyin",
    loginTotpManualStep2: "Uygulamayı açın ve anahtarı girin",
    loginTotpScanBarcode: "Barkodu tara",
    loginTotpManualStep3: "Uygulama bunları ayarlamaya izin veriyorsa aşağıdaki yapılandırma değerlerini kullanın.",
    loginTotpType: "Tip",
    loginTotpAlgorithm: "Algoritma",
    loginTotpDigits: "Basamak",
    loginTotpInterval: "Aralık",
    loginTotpCounter: "Sayaç",
    loginTotpStep2: "Uygulamayı açın ve barkodu tarayın",
    loginTotpUnableToScan: "Barkodu tarayamıyor musunuz?",
    loginTotpStep3: "Uygulama tarafından sağlanan tek seferlik kodu girin ve kurulumu tamamlamak için Gönder'i tıklayın.",
    loginTotpStep3DeviceName: "OTP cihazlarınızı yönetmenize yardımcı olması için bir cihaz adı girin.",
    loginTotpDeviceName: "Cihaz Adı",
    "otp-reset-description": "Hangi OTP yapılandırması kaldırılsın?",
    "loginTotp.totp": "Zaman Tabanlı",
    "loginTotp.hotp": "Sayaç Tabanlı",

    // Recovery codes
    "recovery-code-config-header": "Kurtarma Kodları",
    "recovery-code-config-warning-title": "Bu sayfadan ayrıldıktan sonra kurtarma kodlarını bir daha göremezsiniz",
    "recovery-code-config-warning-message":
        "Kodları mutlaka yazdırın, indirin veya bir şifre yöneticisine kopyalayıp güvenli bir yerde saklayın. Kurulumu iptal ederseniz bu kurtarma kodları hesabınızdan kaldırılır.",
    "recovery-codes-print": "Yazdır",
    "recovery-codes-download": "İndir",
    "recovery-codes-copy": "Kopyala",
    "recovery-codes-confirmation-message": "Bu kodları güvenli bir yere kaydettim",
    "recovery-codes-label-default": "Kurtarma kodları",
    "recovery-codes-action-complete": "Kurulumu Tamamla",
    "recovery-codes-action-cancel": "Kurulumu İptal Et",
    "auth-recovery-code-header": "Kurtarma koduyla giriş yapın",
    "auth-recovery-code-prompt": "Kurtarma kodu #{0}",
    "recovery-codes-download-file-header": "Bu kurtarma kodlarını güvenli bir yerde saklayın.",
    "recovery-codes-download-file-description":
        "Kurtarma kodları, kimlik doğrulama uygulamanıza erişemediğinizde hesabınıza giriş yapmanızı sağlayan tek kullanımlık kodlardır.",
    "recovery-codes-download-file-date": "Kodların oluşturulma tarihi:",

    // Passkeys
    "passkey-autofill-select": "Geçiş anahtarınızı seçin",
    "webauthn-doAuthenticate": "Geçiş anahtarıyla oturum aç",
    "passkey-login-title": "Geçiş Anahtarıyla Giriş",
    "webauthn-login-title": "Geçiş Anahtarıyla Giriş",
    "passkey-available-authenticators": "Kullanılabilir Geçiş Anahtarları",
    "webauthn-available-authenticators": "Kullanılabilir Geçiş Anahtarları",
    "passkey-createdAt-label": "Oluşturulma tarihi:",
    "webauthn-createdAt-label": "Oluşturulma tarihi:",
    "webauthn-error-title": "Geçiş Anahtarı Hatası",
    "webauthn-registration-title": "Geçiş Anahtarı Kaydı",
    "webauthn-unsupported-browser-text":
        "Bu tarayıcı WebAuthn'i desteklemiyor. Başka bir tarayıcı deneyin veya yöneticinizle iletişime geçin.",
    "passkey-unsupported-browser-text":
        "Bu tarayıcı geçiş anahtarlarını desteklemiyor. Başka bir tarayıcı deneyin veya yöneticinizle iletişime geçin.",
    "webauthn-registration-init-label": "Geçiş Anahtarı (Varsayılan Ad)",
    "webauthn-registration-init-label-prompt": "Kaydettiğiniz geçiş anahtarı için bir ad girin",
    internal: "Dahili",
    unknown: "Bilinmiyor",

    // Validation errors
    "error-user-attribute-required": "Lütfen bu alanı doldurun.",
    "error-invalid-multivalued-size": "{0} alanında en az {1}, en fazla {2} değer olmalıdır.",
    invalidPasswordMaxLengthMessage: "Geçersiz Şifre: En fazla {0} karakter uzunluğunda olabilir.",
    invalidPasswordNotEmailMessage: "Geçersiz Şifre: E-posta adresiyle aynı olamaz.",
    "error-invalid-length-too-long": "En fazla {2} karakter girilebilir.",
    "error-invalid-length-too-short": "En az {1} karakter girilmelidir.",
    "error-number-out-of-range-too-big": "Sayı en fazla {2} olabilir.",
    "error-number-out-of-range-too-small": "Sayı en az {1} olmalıdır.",

    // Consent scopes
    profileScopeConsentText: "Kullanıcı profili",
    emailScopeConsentText: "E-posta adresi",
    addressScopeConsentText: "Adres",
    phoneScopeConsentText: "Telefon numarası",
    offlineAccessScopeConsentText: "Çevrimdışı Erişim",
    samlRoleListScopeConsentText: "Rollerim",
    rolesScopeConsentText: "Kullanıcı rolleri",
    organizationScopeConsentText: "Organizasyon",

    // Required actions
    "requiredAction.CONFIGURE_TOTP": "OTP Ayarla",
    "requiredAction.TERMS_AND_CONDITIONS": "Şartlar ve Koşullar",
    "requiredAction.UPDATE_PASSWORD": "Şifreyi Güncelle",
    "requiredAction.UPDATE_PROFILE": "Profili Güncelle",
    "requiredAction.VERIFY_EMAIL": "E-postayı Doğrula",
    "requiredAction.CONFIGURE_RECOVERY_AUTHN_CODES": "Kurtarma Kodları Oluştur",
    "requiredAction.webauthn-register-passwordless": "Şifresiz Giriş İçin WebAuthn Kaydı",

    // Login methods
    "otp-display-name": "Kimlik Doğrulama Uygulaması",
    "otp-help-text": "Kimlik doğrulama uygulamanızdaki doğrulama kodunu girin.",
    "password-display-name": "Şifre",
    "password-help-text": "Şifrenizi girerek oturum açın.",
    "auth-username-form-display-name": "Kullanıcı Adı",
    "auth-username-form-help-text": "Kullanıcı adınızı girerek oturum açmaya başlayın",
    "auth-username-password-form-display-name": "Kullanıcı adı ve şifre",
    "auth-username-password-form-help-text": "Kullanıcı adınızı ve şifrenizi girerek oturum açın.",
    "auth-x509-client-username-form-display-name": "X509 Sertifikası",
    "auth-x509-client-username-form-help-text": "X509 istemci sertifikasıyla oturum açın.",
    "auth-recovery-authn-code-form-display-name": "Kurtarma Kodu",
    "auth-recovery-authn-code-form-help-text": "Daha önce oluşturduğunuz listeden bir kurtarma kodu girin.",
    "webauthn-display-name": "Geçiş Anahtarı",
    "webauthn-help-text": "Oturum açmak için geçiş anahtarınızı kullanın.",
    "webauthn-passwordless-display-name": "Geçiş Anahtarı",
    "webauthn-passwordless-help-text": "Şifresiz oturum açmak için geçiş anahtarınızı kullanın.",
    "identity-provider-redirector": "Başka bir kimlik sağlayıcıyla bağlan",
    "idp-email-verification-display-name": "E-posta Doğrulama",
    "idp-email-verification-help-text": "E-posta adresinizi doğrulayarak hesabınızı bağlayın.",
    "idp-username-password-form-display-name": "Kullanıcı adı ve şifre",
    "idp-username-password-form-help-text": "Giriş yaparak hesabınızı bağlayın.",
};

export default messages;
/* spell-checker: enable */

