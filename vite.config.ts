/// <reference types="vitest/config" />
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv, type Plugin, type PluginOption } from "vite";

// Fails the build early: a deploy without the API URL would ship a page
// that cannot shorten anything.
function readApiUrl(mode: string): URL {
  const { VITE_API_URL } = loadEnv(mode, process.cwd());
  let url: URL;
  try {
    url = new URL(VITE_API_URL ?? "");
  } catch {
    throw new Error(
      "VITE_API_URL is missing or invalid. Set it in .env.local or in the build environment (see .env.example).",
    );
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new Error(
      `VITE_API_URL must use http or https, got "${VITE_API_URL}".`,
    );
  }
  return url;
}

// Allows only the app's own files plus calls to the API. Built from
// VITE_API_URL, so a new API address never leaves a stale policy behind.
// Build only: the dev server's hot reload relies on inline scripts. The
// frame-ancestors rule only works as a header, so it lives in vercel.json.
function contentSecurityPolicy(apiOrigin: string): Plugin {
  const policy = [
    "default-src 'self'",
    `connect-src 'self' ${apiOrigin}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join("; ");

  return {
    name: "content-security-policy",
    apply: "build",
    // First in <head>, so it already covers the script and style tags.
    transformIndexHtml: () => [
      {
        tag: "meta",
        attrs: { "http-equiv": "Content-Security-Policy", content: policy },
        injectTo: "head-prepend",
      },
    ],
  };
}

// https://vite.dev/config/
export default defineConfig(({ command, mode }) => {
  const plugins: PluginOption[] = [react(), tailwindcss()];
  if (command === "build") {
    plugins.push(contentSecurityPolicy(readApiUrl(mode).origin));
  }

  return {
    plugins,
    test: {
      environment: "jsdom",
      setupFiles: "./src/test/setup.ts",
    },
  };
});
