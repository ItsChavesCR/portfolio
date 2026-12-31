// Estilos de botón compartidos por ButtonLink.astro y ContactForm.tsx.
const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors";

export const buttonStyles = {
  primary: `${base} bg-teal-700 text-white hover:bg-teal-800`,
  outline: `${base} border border-teal-700 text-teal-700 hover:bg-teal-50 dark:border-teal-500 dark:text-teal-400 dark:hover:bg-teal-950`,
};
