// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import icon from "astro-icon";

export default defineConfig({
  // URL pública del sitio. Al tener dominio propio se cambia solo esta línea:
  // la usan el canonical, Open Graph, el sitemap y robots.txt.
  site: "https://portfolio-seven-blue-67.vercel.app",

  // La fuente viene de un paquete npm: Astro la copia al sitio, la precarga
  // y genera una fuente de respaldo para que el texto no salte al cargar.
  fonts: [
    {
      provider: fontProviders.local(),
      name: "Inter",
      cssVariable: "--font-inter",
      options: {
        variants: [
          {
            weight: "100 900",
            style: "normal",
            src: ["@fontsource-variable/inter/files/inter-latin-wght-normal.woff2"],
          },
        ],
      },
    },
  ],

  integrations: [icon(), react(), sitemap()],

  vite: {
    plugins: [tailwindcss()],
  },
});
