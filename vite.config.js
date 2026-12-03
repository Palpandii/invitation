import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

// Absolute site URL for WhatsApp / Facebook link previews (og:image must be absolute).
// On Netlify this is picked up automatically from the build's URL variable.
// Elsewhere, set VITE_SITE_URL (e.g. in .env) to your live address.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const siteUrl = (env.VITE_SITE_URL || process.env.URL || "").replace(/\/$/, "");

  return {
    plugins: [
      react(),
      {
        name: "site-url",
        transformIndexHtml: (html) => html.replaceAll("__SITE_URL__", siteUrl),
      },
    ],
  };
});