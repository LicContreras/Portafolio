import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";

const basePath = process.env.BASE_PATH ?? "/Portafolio";
const siteUrl = process.env.PUBLIC_SITE_URL ?? "https://liccontreras.github.io";

export default defineConfig({
  site: siteUrl,
  base: basePath,
  integrations: [tailwind({ applyBaseStyles: false })],
  output: "static",
});
