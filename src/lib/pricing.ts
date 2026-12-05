import type { PriceQuote } from "./types";

export interface CostLine {
  status: "estimated" | "withheld";
  currency?: string;
  /** Monthly amount for the team size, in `currency`. */
  team_monthly?: number;
  /** Per-seat figure. For a flat price this is the flat amount divided by team size. */
  per_seat?: number;
  per_seat_is_divided_flat?: boolean;
  /** One account. Not multiplied by team size. */
  account_only?: boolean;
  note: string;
}

function round2(amount: number): number {
  return Math.round(amount * 100) / 100;
}

export function formatMoney(amount: number, currency: string): string {
  return `${currency} ${round2(amount).toFixed(2)}`;
}

/**
 * Monthly cost for one tool at a team size.
 * Uses only the stored quote. Does not convert currencies.
 * A free-tier request ignores a paid quote when the row records a free tier.
 */
export function costForTeam(
  quote: PriceQuote | undefined,
  teamSize: number,
  options?: { freeTierOnly?: boolean; freeTier?: string },
): CostLine {
  if (!Number.isInteger(teamSize) || teamSize < 1) {
    return { status: "withheld", note: "Team size is not a whole number of 1 or more." };
  }
  if (options?.freeTierOnly) {
    if (options.freeTier === "yes") {
      return {
        status: "estimated",
        team_monthly: 0,
        per_seat: 0,
        note: "Free tier is recorded, so the paid quote is not applied.",
      };
    }
    return { status: "withheld", note: "No free tier is recorded for this row." };
  }
  if (!quote) {
    return {
      status: "withheld",
      note: "No per-seat or flat figure is stored. The price text was not turned into a number.",
    };
  }
  if (quote.kind === "free") {
    if (quote.max_seats !== undefined && teamSize > quote.max_seats) {
      return {
        status: "withheld",
        note: `${quote.basis} The free offer stops at ${quote.max_seats} people, and no paid figure is stored above that.`,
      };
    }
    return { status: "estimated", team_monthly: 0, per_seat: 0, note: quote.basis };
  }
  if (quote.kind === "account") {
    return {
      status: "estimated",
      currency: quote.currency,
      team_monthly: quote.monthly_amount,
      account_only: true,
      note: quote.basis,
    };
  }
  if (quote.kind === "per_seat") {
    const freeFrom = quote.free_from_seats ?? 1;
    if (
      quote.free_until_seats !== undefined &&
      teamSize >= freeFrom &&
      teamSize <= quote.free_until_seats
    ) {
      return {
        status: "estimated",
        team_monthly: 0,
        per_seat: 0,
        note: `${quote.basis} This team size is inside the recorded free range (${freeFrom}–${quote.free_until_seats}).`,
      };
    }
    if (quote.max_seats !== undefined && teamSize > quote.max_seats) {
      return {
        status: "withheld",
        note: `${quote.basis} The quoted plan stops at ${quote.max_seats} seats, so no figure is applied above that.`,
      };
    }
    const seats = quote.min_seats !== undefined ? Math.max(teamSize, quote.min_seats) : teamSize;
    const minimumNote =
      seats !== teamSize ? ` The vendor minimum is ${quote.min_seats} seats, so the estimate uses ${seats}.` : "";
    return {
      status: "estimated",
      currency: quote.currency,
      team_monthly: round2(quote.monthly_amount * seats),
      per_seat: quote.monthly_amount,
      note: `${quote.basis}${minimumNote}`,
    };
  }
  if (quote.kind === "flat") {
    if (quote.max_seats !== undefined && teamSize > quote.max_seats) {
      return {
        status: "withheld",
        note: `${quote.basis} The flat price stops at ${quote.max_seats} people, so no figure is applied above that.`,
      };
    }
    return {
      status: "estimated",
      currency: quote.currency,
      team_monthly: quote.monthly_amount,
      per_seat: round2(quote.monthly_amount / teamSize),
      per_seat_is_divided_flat: true,
      note: quote.basis,
    };
  }
  if (quote.max_seats !== undefined && teamSize > quote.max_seats) {
    return {
      status: "withheld",
      note: `${quote.basis} The published extra-seat rule stops at ${quote.max_seats}.`,
    };
  }
  const extraSeats = Math.max(0, teamSize - quote.included_seats);
  const team = round2(quote.base_monthly + extraSeats * quote.extra_monthly);
  return {
    status: "estimated",
    currency: quote.currency,
    team_monthly: team,
    per_seat: round2(team / teamSize),
    per_seat_is_divided_flat: true,
    note: quote.basis,
  };
}

export interface CurrencySubtotal {
  currency: string;
  team_monthly: number;
}

/** Sums estimated lines that share a currency. Does not convert. Account lines are included once. */
export function subtotals(lines: CostLine[]): CurrencySubtotal[] {
  const map = new Map<string, number>();
  for (const line of lines) {
    if (line.status !== "estimated" || !line.currency || line.team_monthly === undefined) continue;
    map.set(line.currency, round2((map.get(line.currency) ?? 0) + line.team_monthly));
  }
  return [...map.entries()]
    .map(([currency, team_monthly]) => ({ currency, team_monthly }))
    .sort((a, b) => a.currency.localeCompare(b.currency));
}
