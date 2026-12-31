const MONTHS = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];

/** "2025-08" → "ago 2025" */
function formatYearMonth(value: string) {
  const [year, month] = value.split("-");
  return `${MONTHS[Number(month) - 1]} ${year}`;
}

/** Sin fecha de fin, el periodo sigue abierto. */
export function formatPeriod(start: string, end?: string) {
  return `${formatYearMonth(start)} – ${end ? formatYearMonth(end) : "actualidad"}`;
}
