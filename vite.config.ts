import { defineConfig, transformWithEsbuild } from "vite";
import react from "@vitejs/plugin-react";
import { keycloakify } from "keycloakify/vite-plugin";
import path from "path";
import { appendFileSync, readdirSync, readFileSync } from "fs";
import { fileURLToPath } from "url";
import { keycloakThemeConfig, getKeycloakVersionTargets } from "./src/config.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Keycloakify drops `client` and `realmRolesAvailable` from applications.ftl (they are Keycloak
// model objects); without them the page cannot name an application or list its realm roles.
const kcContextExclusionsFtl = `
<#if xKeycloakify.pageId == "applications.ftl" && areSamePath(path, ["applications", "applications", "*"])>
<#if key == "client">
<@addToXKeycloakifyMessagesIfMessageKey str=(object.client.name!"") />
<#local outSeq += ['"client": { "id": "' + object.client.id?js_string + '", "clientId": "' + object.client.clientId?js_string + '", "name": "' + (object.client.name!"")?js_string + '", "consentRequired": ' + object.client.consentRequired?c + ' },']>
<#continue>
</#if>
<#if key == "realmRolesAvailable">
<#list object.realmRolesAvailable as role><@addToXKeycloakifyMessagesIfMessageKey str=(role.description!"") /></#list>
<#local outSeq += ['"realmRolesAvailable": [' + object.realmRolesAvailable?map(role -> '{ "name": "' + role.name?js_string + '", "description": "' + (role.description!"")?js_string + '" }')?join(", ") + '],']>
<#continue>
</#if>
</#if>
`;

/**
 * Keycloakify only reads translations written inline in i18n.ts. Ours are in src/{login,account}/messages,
 * so without this they are missing from the theme's .properties files, and texts that Keycloak
 * renders itself (alerts, field errors, login method names) stay in Keycloak's own wording or English.
 * Keycloakify runs it in the generated resources directory, before packing the JARs.
 */
async function addThemeMessages({ themeNames }: { themeNames: string[] }) {
    const escape = (text: string) =>
        text
            .replace(/[\\:=#!]/g, "\\$&")
            .replace(/\n/g, "\\n")
            .replace(/'/g, "''") // Keycloak formats messages with java.text.MessageFormat
            .replace(/[^\x20-\x7e]/g, c => "\\u" + c.charCodeAt(0).toString(16).padStart(4, "0"));

    for (const themeType of ["login", "account"]) {
        const srcDir = path.resolve(__dirname, "src", themeType, "messages");
        for (const fileName of readdirSync(srcDir)) {
            const { code } = await transformWithEsbuild(readFileSync(path.join(srcDir, fileName), "utf8"), fileName);
            const { default: messages } = await import(`data:text/javascript,${encodeURIComponent(code)}`);
            const languageTag = path.parse(fileName).name.replace("-", "_");
            appendFileSync(
                `theme/${themeNames[0]}/${themeType}/messages/messages_${languageTag}.properties`,
                Object.entries<string>(messages).map(([key, text]) => `${key}=${escape(text)}\n`).join("")
            );
        }
    }
}

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [
        react(),
        keycloakify({
            accountThemeImplementation: "Multi-Page",
            artifactId: keycloakThemeConfig.themeName,
            keycloakVersionTargets: getKeycloakVersionTargets(),
            kcContextExclusionsFtl,
            postBuild: addThemeMessages,
        })
    ],
    resolve: {
        alias: [
            {
                find: "@",
                replacement: path.resolve(__dirname, "./src"),
            },
            {
                find: "config",
                replacement: path.resolve(__dirname, "./src/config.ts"),
            },
        ],
    },
});
