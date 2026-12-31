import { defineCollection } from "astro:content";
import { file, glob } from "astro/loaders";
import { z } from "astro/zod";

// Fechas como "2025-08". Si el formato no coincide, el build falla con un aviso.
const yearMonth = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, "Usa el formato AAAA-MM");

// Un archivo Markdown por empleo: los datos arriba y los logros en el cuerpo.
const experience = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/experience" }),
  schema: z.object({
    position: z.string(),
    company: z.string(),
    note: z.string().optional(),
    start: yearMonth,
    end: yearMonth.optional(),
    technologies: z.array(z.string()).default([]),
  }),
});

// image() comprueba que la portada exista y permite optimizarla con <Image />.
const projects = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      role: z.string(),
      order: z.number().int(),
      cover: image(),
      coverAlt: z.string(),
      technologies: z.array(z.string()),
      // Sin enlace, la tarjeta no muestra el botón.
      demoUrl: z.url().optional(),
      codeUrl: z.url().optional(),
      codeLabel: z.string().default("Código"),
    }),
});

// Listas cortas y sin texto largo: basta un JSON con todas las entradas.
const education = defineCollection({
  loader: file("./src/content/education.json"),
  schema: z.object({
    degree: z.string(),
    institution: z.string(),
    start: yearMonth,
    end: yearMonth.optional(),
  }),
});

const certifications = defineCollection({
  loader: file("./src/content/certifications.json"),
  schema: z.object({
    name: z.string(),
    issuer: z.string(),
    year: z.number().int(),
    url: z.url().optional(),
  }),
});

export const collections = { projects, experience, education, certifications };
