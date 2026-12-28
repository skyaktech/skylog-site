import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://skylog.skyak.tech",
  // Styles, scripts and fonts stay files of their own, so the Content-Security-Policy in public/_headers needs no exceptions.
  build: { inlineStylesheets: "never" },
  vite: { build: { assetsInlineLimit: 0 } },
  devToolbar: { enabled: false },
});
