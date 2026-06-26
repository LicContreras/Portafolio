import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";

const basePath = process.env.BASE_PATH ?? "/PortafolioContre";

export default defineConfig({
  site: process.env.PUBLIC_SITE_URL ?? "https://CesarEduL.github.io",
  base: basePath,
  integrations: [tailwind({ applyBaseStyles: false })],
  output: "static",
});
