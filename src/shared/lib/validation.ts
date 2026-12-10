export const DAY_KEY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

export const NUMERIC_ID_PATTERN = /^\d+$/;

export function isDayKey(value: string): boolean {
  return DAY_KEY_PATTERN.test(value);
}

export function isNumericId(value: string): boolean {
  return NUMERIC_ID_PATTERN.test(value);
}

export function toNumericId(value: string | number): number | null {
  const parsed = typeof value === "number" ? value : Number(value);

  if (!Number.isInteger(parsed) || parsed <= 0) return null;

  return parsed;
}
