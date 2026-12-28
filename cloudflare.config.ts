export default {
  worker: {
    name: "skylog-site",
    compatibilityDate: "2026-12-28",
    assets: { notFoundHandling: "404-page" },
    domains: ["skylog.skyak.tech"],
    // The site itself is only on the real domain, so search engines don't find copies.
    workersDev: false,
    // Pull requests get a preview on workers.dev, which Cloudflare marks as "noindex".
    previewUrls: true,
  },
};
