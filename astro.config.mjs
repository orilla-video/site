import { defineConfig } from "astro/config";
import { loadEnv } from "vite";
import { fileURLToPath } from "node:url";

const env = loadEnv(
  process.env.NODE_ENV || "development",
  fileURLToPath(new URL(".", import.meta.url)),
  "PUBLIC_",
);

function origin(key, fallback) {
  const url = new URL(env[key] || fallback);
  if (
    !["https:", "http:"].includes(url.protocol) ||
    url.href !== url.origin + "/"
  ) {
    throw new Error(key + " must be a public HTTP(S) origin without a path or credentials.");
  }
  return url.origin;
}

const site = origin("PUBLIC_SITE_URL", "http://127.0.0.1:5180");
origin("PUBLIC_DOCS_URL", "http://127.0.0.1:5181");

export default defineConfig({
  site,
  trailingSlash: "always",
  vite: { server: { fs: { strict: true } } },
});
