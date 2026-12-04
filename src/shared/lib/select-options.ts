export type SelectOption = {
  value: string;
  label: string;
};

export function labelForValue(
  options: readonly SelectOption[],
  value?: string | null,
): string | null {
  if (!value) return null;
  return options.find((option) => option.value === value)?.label ?? null;
}

export function isOptionValue(
  options: readonly { value: string }[],
  value?: string | null,
): boolean {
  if (!value) return false;
  return options.some((option) => option.value === value);
}

function normalizeLabel(label: string): string {
  return label
    .replace(/\s*\([^)]*\)\s*/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}


export function resolveOptionValue(
  options: readonly SelectOption[],
  raw?: string | null,
): string {
  if (!raw) return "";

  const value = raw.trim();

  const byValue = options.find((option) => option.value === value);
  if (byValue) return byValue.value;

  const byLabel = options.find((option) => option.label === value);
  if (byLabel) return byLabel.value;

  const normalized = normalizeLabel(value);
  const legacy = options.find(
    (option) => normalizeLabel(option.label) === normalized,
  );

  return legacy?.value ?? "";
}
