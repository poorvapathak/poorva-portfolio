const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Join class names, skipping falsy values. */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

/** "2026-08" → "Aug 2026". */
export function formatMonth(value: string) {
  const [year, month] = value.split("-");
  return `${MONTHS[Number(month) - 1]} ${year}`;
}

/** "2026-04", "2026-07" → "Apr 2026 to Jul 2026"; a null end reads "Present". */
export function formatRange(start: string, end: string | null) {
  return `${formatMonth(start)} to ${end ? formatMonth(end) : "Present"}`;
}

export const isExternal = (href: string) => /^(https?:|mailto:)/.test(href);
