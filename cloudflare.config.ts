import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "setedit-lovedolove-documentation",
    compatibilityDate: "2026-12-19",
    domains: ["docs.lovedolove.qzz.io", "seteditdocs.lovedolove.qzz.io"],
    assets: {
      notFoundHandling: "404-page",
    },
  },
});
