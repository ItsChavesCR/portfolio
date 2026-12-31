# Portafolio de Aaron Chaves Baltodano

Sitio personal de **Aaron Chaves Baltodano**, ingeniero en Sistemas de Información y desarrollador Full Stack en Costa Rica. Reúne mi perfil, experiencia, proyectos y CV.

## Tecnologías

- **Astro 7**: genera el sitio como HTML estático.
- **Tailwind CSS 4**: estilos y tema claro/oscuro.
- **React 19**: solo en el formulario de contacto, como isla.
- **TypeScript** y **Zod**: tipos y validación del contenido.

## Desarrollo local

Requiere Node 22 (22.23.4 o superior).

```bash
npm install
npm run dev
```

`npm run build` revisa los tipos y compila el sitio en `dist/`. `npm run preview` muestra el resultado.

## Dónde cambiar cada cosa

| Qué | Dónde |
|---|---|
| Correo, redes, menú y ruta del CV | `src/data/site.ts` |
| Habilidades | `src/data/skills.ts` |
| Proyectos | `src/content/projects/`, un `.md` por proyecto |
| Portadas de proyectos | `src/assets/projects/` |
| Experiencia | `src/content/experience/`, un `.md` por empleo |
| Educación y certificaciones | `src/content/education.json` y `certifications.json` |
| CV descargable | `public/cv-aaron-chaves-baltodano.pdf` |
| Imagen al compartir el enlace | `public/og.png` |
| Dominio | `site` en `astro.config.mjs` |

## Contacto

- **LinkedIn:** [aaronchavesb](https://www.linkedin.com/in/aaronchavesb/)
- **GitHub:** [ItsChavesCR](https://github.com/ItsChavesCR)
