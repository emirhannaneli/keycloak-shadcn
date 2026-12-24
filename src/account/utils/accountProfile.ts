import { useEffect, useRef, useState } from "react";
import Keycloak from "keycloak-js";
import type { Attribute } from "keycloakify/login/KcContext";

/**
 * Reproduces how the new Account Console (keycloak.v3) handles User Profile data.
 *
 * The legacy account.ftl FreeMarker context does NOT expose User Profile metadata
 * (input type, options, required, ...) the way the Register page does. So, exactly
 * like keycloak.v3, we:
 *   1. Obtain a token via the public `account-console` client with keycloak-js.
 *      `check-sso` redirects back to the account page's own URL, which is already a
 *      valid redirect URI for `account-console` by default — no extra Keycloak
 *      configuration required.
 *   2. Read the profile + metadata from the Account REST API
 *      (`GET {accountUrl}?userProfileMetadata=true`).
 *   3. Persist changes back through the same REST API (`POST {accountUrl}`).
 *
 * The dashboard numbers and the realm's own translations are not in the FreeMarker context
 * either, so they are loaded along with the profile.
 */

export type UserProfileAttributeMetadata = {
    name: string;
    displayName?: string;
    required?: boolean;
    readOnly?: boolean;
    multivalued?: boolean;
    group?: string;
    annotations?: Attribute["annotations"] & {
        // This theme's own annotations, next to Keycloak's
        "input-type"?: string;
        inputHelperText?: string;
        options?: string[];
        rows?: number;
    };
    validators?: Record<string, { options?: string[] }>;
};

export type AccountProfile = {
    username?: string;
    email?: string;
    firstName?: string;
    lastName?: string;
    emailVerified?: boolean;
    attributes?: Record<string, string[]>;
    userProfileMetadata?: {
        attributes?: UserProfileAttributeMetadata[];
    };
};

export type AccountUpdatePayload = {
    username?: string;
    email?: string;
    firstName?: string;
    lastName?: string;
    attributes?: Record<string, string[]>;
};

export type AccountFieldError = {
    field?: string;
    errorMessage?: string;
    params?: unknown[];
};

export type SaveResult =
    | { ok: true }
    | { ok: false; errors: AccountFieldError[]; message?: string };

/** A number that could not be loaded is undefined. */
export type AccountCounts = {
    sessions?: number;
    linkedAccounts?: number;
};

export type AccountProfileState =
    | { status: "loading" }
    | {
          status: "ready";
          profile: AccountProfile;
          counts: AccountCounts;
          realmTexts: Record<string, string>;
      }
    | { status: "error"; error: string };

export type AccountProfileApi = {
    state: AccountProfileState;
    /** Available only once `state.status === "ready"`. */
    save: ((payload: AccountUpdatePayload) => Promise<SaveResult>) | null;
};

/**
 * accountUrl looks like: https://host[/auth]/realms/{realm}/account[?referrer=...]
 * Derive the auth server base URL and realm so we can init keycloak-js.
 */
function parseAccountUrl(accountUrl: string) {
    const match = accountUrl.match(/^(.*)\/realms\/([^/?#]+)\/account/);
    if (!match) return null;
    return { authServerUrl: match[1], realm: decodeURIComponent(match[2]), apiUrl: match[0] };
}

async function getJson<T>(url: string, token?: string): Promise<T> {
    const res = await fetch(url, {
        headers: {
            Accept: "application/json",
            ...(token && { Authorization: `Bearer ${token}` })
        }
    });
    if (!res.ok) throw new Error(`${url} responded ${res.status} ${res.statusText}`);
    return res.json();
}

const getProfile = (apiUrl: string, token?: string) =>
    getJson<AccountProfile>(`${apiUrl}/?userProfileMetadata=true`, token);

/**
 * The translations added in the realm's localization settings. Keycloak merges them with its own
 * copy of the theme's messages, which lacks this theme's wording, so keep only the merged texts
 * that `source=true` attributes to the realm.
 */
async function getRealmTexts(authServerUrl: string, realm: string, locale: string) {
    type Text = { key: string; value: string; source?: "REALM" | "THEME" };
    const url = `${authServerUrl}/resources/${encodeURIComponent(realm)}/account/${locale}`;
    const [merged, sources] = await Promise.all([
        getJson<Text[]>(url),
        getJson<Text[]>(`${url}?source=true`)
    ]);
    const id = ({ key, value }: Text) => `${key}=${value}`;
    const fromRealm = new Set(sources.filter(({ source }) => source === "REALM").map(id));
    return Object.fromEntries(
        merged.filter(text => fromRealm.has(id(text))).map(({ key, value }) => [key, value])
    );
}

/**
 * check-sso is a full-page redirect: with account-console disabled, or this page's URL not among
 * its redirect URIs, the user would be stranded on a Keycloak error page. Keycloak answers this
 * request with a redirect only when the real one can come back. Sent without cookies, so that it
 * does not show up as a login in the user's account log.
 */
async function canCheckSso(authServerUrl: string, realm: string): Promise<boolean> {
    const query = new URLSearchParams({
        client_id: "account-console",
        redirect_uri: window.location.href,
        response_type: "code",
        scope: "openid",
        prompt: "none",
        // account-console requires PKCE; without it every call is logged as a LOGIN_ERROR event
        code_challenge_method: "S256",
        code_challenge: "0".repeat(43)
    });
    const res = await fetch(
        `${authServerUrl}/realms/${encodeURIComponent(realm)}/protocol/openid-connect/auth?${query}`,
        { redirect: "manual", credentials: "omit" }
    );
    return res.type === "opaqueredirect";
}

async function parseSaveErrors(res: Response): Promise<SaveResult> {
    let errors: AccountFieldError[] = [];
    let message: string | undefined;
    try {
        const body = await res.json();
        if (Array.isArray(body)) {
            errors = body as AccountFieldError[];
        } else if (Array.isArray(body?.errors)) {
            errors = body.errors as AccountFieldError[];
        } else if (typeof body?.errorMessage === "string") {
            errors = [body as AccountFieldError];
        } else if (typeof body?.error === "string") {
            message = body.error;
        }
    } catch {
        /* not JSON */
    }
    if (errors.length === 0) message ??= `${res.status} ${res.statusText}`;
    return { ok: false, errors, message };
}

export function useAccountProfile(params: {
    /** undefined: do not use the REST API */
    accountUrl: string | undefined;
    locale: string;
}): AccountProfileApi {
    const { accountUrl, locale } = params;
    const [state, setState] = useState<AccountProfileState>({ status: "loading" });
    const keycloakRef = useRef<Keycloak | null>(null);

    useEffect(() => {
        let cancelled = false;

        const fail = (message: string) => {
            if (!cancelled) setState({ status: "error", error: message });
        };

        if (!accountUrl) {
            fail("Not requested: no accountUrl given.");
            return;
        }
        const parsed = parseAccountUrl(accountUrl);
        if (!parsed) {
            fail(`Could not parse realm/authServerUrl from accountUrl: ${accountUrl}`);
            return;
        }

        (async () => {
            let token: string | undefined;
            try {
                const isReturnFromCheckSso = new URLSearchParams(window.location.hash.slice(1)).has("state");
                if (!isReturnFromCheckSso && !(await canCheckSso(parsed.authServerUrl, parsed.realm))) {
                    fail("account-console is disabled or does not accept this page as a redirect URI.");
                    return;
                }
                if (cancelled) return;
                const keycloak = new Keycloak({
                    url: parsed.authServerUrl,
                    realm: parsed.realm,
                    clientId: "account-console"
                });
                // check-sso redirects back to this page's own URL (already a valid
                // redirect URI for account-console) — same approach as keycloak.v3.
                await keycloak.init({
                    onLoad: "check-sso",
                    pkceMethod: "S256",
                    // Not "query": Keycloak copies the page's query into every link it renders, and
                    // sign-out fails with "Invalid redirect uri" when code/state are among them
                    responseMode: "fragment",
                    checkLoginIframe: false
                });
                if (!keycloak.authenticated || !keycloak.token) {
                    fail("check-sso did not return a token (no active session for account-console).");
                    return;
                }
                keycloakRef.current = keycloak;
                token = keycloak.token;
            } catch (e) {
                fail(`keycloak-js init failed: ${e instanceof Error ? e.message : String(e)}`);
                return;
            }

            try {
                const { apiUrl, authServerUrl, realm } = parsed;
                const optional = <T,>(path: string) =>
                    getJson<T>(`${apiUrl}/${path}`, token).catch(() => undefined);
                const [profile, devices, linkedAccounts, realmTexts] = await Promise.all([
                    getProfile(apiUrl, token),
                    optional<{ sessions: unknown[] }[]>("sessions/devices"),
                    optional<{ connected: boolean }[]>("linked-accounts"),
                    getRealmTexts(authServerUrl, realm, locale).catch(() => ({}))
                ]);
                if (cancelled) return;
                setState({
                    status: "ready",
                    profile,
                    counts: {
                        sessions: devices?.reduce((sum, device) => sum + device.sessions.length, 0),
                        linkedAccounts: linkedAccounts?.filter(({ connected }) => connected).length
                    },
                    realmTexts
                });
            } catch (e) {
                fail(`Account REST API request failed: ${e instanceof Error ? e.message : String(e)}`);
            }
        })();

        return () => {
            cancelled = true;
        };
    }, [accountUrl, locale]);

    const apiUrl = accountUrl && parseAccountUrl(accountUrl)?.apiUrl;
    const save =
        state.status === "ready" && keycloakRef.current && apiUrl
            ? async (payload: AccountUpdatePayload): Promise<SaveResult> => {
                  const keycloak = keycloakRef.current!;
                  try {
                      await keycloak.updateToken(30);
                  } catch {
                      /* keep the existing token; the request will 401 if truly expired */
                  }
                  let res: Response;
                  try {
                      res = await fetch(`${apiUrl}/`, {
                          method: "POST",
                          headers: {
                              "Content-Type": "application/json",
                              Accept: "application/json",
                              Authorization: `Bearer ${keycloak.token}`
                          },
                          body: JSON.stringify(payload)
                      });
                  } catch (e) {
                      return {
                          ok: false,
                          errors: [],
                          message: `Network error: ${e instanceof Error ? e.message : String(e)}`
                      };
                  }
                  if (!res.ok) return parseSaveErrors(res);
                  // Keycloak may have normalised a value or reset emailVerified
                  const profile = await getProfile(apiUrl, keycloak.token).catch(() => undefined);
                  if (profile) setState({ ...state, profile });
                  return { ok: true };
              }
            : null;

    return { state, save };
}
