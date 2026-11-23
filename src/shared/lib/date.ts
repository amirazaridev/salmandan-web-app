/**
 * Day key used by the Laravel API (`Carbon::today()` in the app timezone).
 * Keep all client-side "today" checks on this same timezone so drafts and
 * saved records never disagree at midnight.
 */
export function dayKeyInTehran(date: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Tehran",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}
