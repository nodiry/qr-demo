import { loadEnv, type HtmlTagDescriptor, type Plugin } from "vite";
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "path";
import tailwindcss from "tailwindcss";
import autoprefixer from "autoprefixer";

const DEFAULTS = { VITE_APP_NAME: "QR Studio", VITE_LOGO_URL: "/logo.svg" };

function brandTags(env: Record<string, string>): Plugin {
  const title = [env.VITE_COMPANY_NAME, env.VITE_APP_NAME].filter(Boolean).join(" ");
  const site = env.VITE_SITE_URL?.replace(/\/+$/, "");
  const og = (property: string, content: string): HtmlTagDescriptor => ({ tag: "meta", attrs: { property, content } });
  const alternate = (hreflang: string, page: string): HtmlTagDescriptor => ({
    tag: "link",
    attrs: { rel: "alternate", hreflang, href: `${site}/${page}` },
  });

  const tags: HtmlTagDescriptor[] = [
    { tag: "title", children: title.replace(/&/g, "&amp;").replace(/</g, "&lt;") },
    { tag: "link", attrs: { rel: "icon", href: env.VITE_LOGO_URL } },
    og("og:title", title),
    { tag: "meta", attrs: { name: "twitter:title", content: title } },
  ];
  if (env.VITE_COMPANY_NAME) tags.push(og("og:site_name", env.VITE_COMPANY_NAME));
  if (site) {
    tags.push(
      { tag: "link", attrs: { rel: "canonical", href: site } },
      og("og:url", site),
      ...["ko", "en", "ru", "uz"].map((lang) => alternate(lang, lang)),
      alternate("x-default", ""),
    );
  }
  if (env.VITE_ANALYTICS_URL) tags.push({ tag: "script", attrs: { async: true, src: env.VITE_ANALYTICS_URL } });

  return { name: "brand-tags", transformIndexHtml: () => tags.map((tag) => ({ ...tag, injectTo: "head" })) };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, __dirname, "VITE_");
  for (const [key, value] of Object.entries(DEFAULTS)) process.env[key] = env[key] ||= value;

  return {
    test: {
      globals: true,
      environment: "jsdom",
      setupFiles: ["./src/test/setup.ts"],
      include: ["src/**/*.{test,spec}.{ts,tsx}"],
    },
    plugins: [react(), brandTags(env)],
    css: {
      postcss: {
        plugins: [tailwindcss, autoprefixer],
      },
    },
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
    server: {
      port: 5173,
    },
  };
});
