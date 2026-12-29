import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://jdeboi.com",
  trailingSlash: "ignore",
  integrations: [
    sitemap({
      // leave the legacy redirect stubs out of the sitemap
      filter: (page) => !page.endsWith(".html"),
    }),
  ],
});
