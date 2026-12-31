// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import icon from "astro-icon";

export default defineConfig({
  // URL pública del sitio. Cuando haya dominio propio, se cambia aquí.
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

  integrations: [icon(), react()],

  vite: {
    plugins: [tailwindcss()],
  },
});
