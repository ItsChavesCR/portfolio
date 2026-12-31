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

export const collections = { experience, education, certifications };
