/** Digits only; Nigerian local numbers (0803…) become 234803…. Null when too short to match on. Same rule as Spacity. */
export function phoneKey(raw: string | null | undefined): string | null {
  if (!raw) return null;
  let d = raw.replace(/\D/g, "");
  if (d.startsWith("00")) d = d.slice(2);
  if (d.startsWith("0") && d.length === 11) d = `234${d.slice(1)}`;
  return d.length >= 7 ? d : null;
}
