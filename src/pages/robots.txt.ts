import type { APIRoute } from "astro";

// Se genera al compilar, para que el sitemap siempre use el dominio de astro.config.mjs.
export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL("sitemap-index.xml", site)}\n`);
