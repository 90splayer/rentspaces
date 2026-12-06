/** Pure pricing. Integer kobo throughout; one rounding rule (half up, to the nearest kobo). No clock, no database. */
export const MAX_MINOR = 2_147_483_647; // PostgreSQL integer

export interface PriceOption {
  label: string;
  durationMinutes: number;
  priceMinor: number;
}

export interface PricingBreakdown {
  model: "duration_option" | "hourly";
  durationMinutes: number;
  /** hourly model */
  hourlyRateMinor?: number;
  /** duration_option model */
  optionLabel?: string;
  optionPriceMinor?: number;
  /** The rate card the quote was taken from, kept for the record. */
  currency: string;
}

export interface Quote {
  basePriceMinor: number;
  breakdown: PricingBreakdown;
}

/** hours * rate with half-up rounding, in integer arithmetic (no floating point). */
export function hourlyAmount(hourlyRateMinor: number, minutes: number): number {
  return Math.floor((hourlyRateMinor * minutes + 30) / 60);
}

/**
 * A duration that exactly matches one of the owner's price options uses that option's price; otherwise the hourly rate
 * is applied pro rata. Returns null when the space has neither (it cannot be priced).
 */
export function quote(args: { hourlyPriceMinor: number | null; options: PriceOption[]; durationMinutes: number; currency: string }): Quote | null {
  const { durationMinutes, currency } = args;
  const option = args.options.find((o) => o.durationMinutes === durationMinutes);
  if (option) return { basePriceMinor: option.priceMinor, breakdown: { model: "duration_option", durationMinutes, optionLabel: option.label, optionPriceMinor: option.priceMinor, currency } };
  if (args.hourlyPriceMinor == null) return null;
  return { basePriceMinor: hourlyAmount(args.hourlyPriceMinor, durationMinutes), breakdown: { model: "hourly", durationMinutes, hourlyRateMinor: args.hourlyPriceMinor, currency } };
}

export function totalMinor(base: number, discount: number, extras: number): number {
  return base - discount + extras;
}

/** Payment status from the ledger totals. `paid` and `refunded` are cumulative sums of payment/deposit and refund rows. */
export function derivePaymentStatus(totalMinor: number, paidMinor: number, refundedMinor: number): "unpaid" | "partially_paid" | "paid" | "refunded" | "partially_refunded" {
  const net = paidMinor - refundedMinor;
  if (refundedMinor > 0 && net === 0) return "refunded";
  if (refundedMinor > 0 && net > 0) return "partially_refunded";
  if (net <= 0) return "unpaid";
  if (net >= totalMinor) return "paid";
  return "partially_paid";
}
