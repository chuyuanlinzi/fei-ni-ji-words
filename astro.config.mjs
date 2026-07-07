import { defineConfig } from "astro/config";

const site = process.env.PUBLIC_SITE_ORIGIN ?? "https://example.com";

export default defineConfig({
  site,
  output: "static",
});
