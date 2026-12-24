/** Values of the realm attribute `theme.accountNavbar`. Keep in sync with ThemeConfigUiTabProviderFactory.java. */
const ACCOUNT_NAVBARS = ["floating", "topbar", "sidebar"] as const;
export type AccountNavbar = (typeof ACCOUNT_NAVBARS)[number];

export function resolveAccountNavbar(value: string | undefined): AccountNavbar {
    return ACCOUNT_NAVBARS.find(navbar => navbar === value) ?? "floating";
}
