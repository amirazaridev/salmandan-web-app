export function makeNationalCode(): string {
  let base: string;

  do {
    base = String(Math.floor(100_000_000 + Math.random() * 900_000_000));
  } while (/^(\d)\1+$/.test(base));

  const digits = base.split("").map(Number);
  const sum = digits.reduce(
    (total, digit, index) => total + digit * (10 - index),
    0,
  );
  const remainder = sum % 11;
  const checkDigit = remainder < 2 ? remainder : 11 - remainder;

  return `${base}${checkDigit}`;
}

let slugCounter = 0;

export function uniqueSlug(prefix: string): string {
  slugCounter += 1;
  const random = Math.random().toString(36).slice(2, 7);
  const timestamp = Date.now().toString(36).slice(-5);

  return `${prefix}-${timestamp}-${slugCounter}-${random}`.slice(0, 20);
}
