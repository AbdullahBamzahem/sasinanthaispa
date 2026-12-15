const AUD_FORMATTER = new Intl.NumberFormat("en-AU", {
  style: "currency",
  currency: "AUD",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

export function formatPrice(amount: number): string {
  return AUD_FORMATTER.format(amount);
}

export function formatPriceWithCurrency(amount: number): string {
  return formatPrice(amount);
}

export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  if (minutes === 60) return "1 hr";
  if (minutes === 90) return "1.5 hrs";
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (m === 0) return `${h} hrs`;
  return `${h}h ${m}m`;
}

/** Compact label for inline duration/price pills, e.g. 30m, 90m, 3h30m. */
export function formatDurationShort(minutes: number): string {
  if (minutes <= 120) return `${minutes}m`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m === 0 ? `${h}h` : `${h}h${m}m`;
}
