/**
 * A price the stack builder can apply without guessing.
 * Amounts are the figures printed on the vendor page, or a free plan the page stated.
 * `account` is one account, not a price that grows with team size.
 */
export type PriceQuote =
  | {
      kind: "free";
      basis: string;
      source_url: string;
      /** Above this headcount the free offer stops and no paid figure is stored. */
      max_seats?: number;
    }
  | {
      kind: "per_seat";
      monthly_amount: number;
      currency: string;
      basis: string;
      source_url: string;
      /** Paid plan minimum. Used only when the team is outside the free range. */
      min_seats?: number;
      /** Free plan applies from this team size through free_until_seats, inclusive. */
      free_from_seats?: number;
      free_until_seats?: number;
      /** Above this, the quoted plan does not say what to charge. The estimate is withheld. */
      max_seats?: number;
    }
  | {
      kind: "flat";
      monthly_amount: number;
      currency: string;
      basis: string;
      source_url: string;
      max_seats?: number;
    }
  | {
      kind: "flat_plus_extra";
      base_monthly: number;
      included_seats: number;
      extra_monthly: number;
      currency: string;
      basis: string;
      source_url: string;
      max_seats?: number;
    }
  | {
      kind: "account";
      monthly_amount: number;
      currency: string;
      basis: string;
      source_url: string;
    };

export interface Tool {
  id: string;
  name: string;
  category: string;
  official_url: string;
  description: string;
  free_tier: string;
  pricing_as_shown: string;
  e2ee: string;
  /** Vendor wording for the encryption, when it is more specific than the e2ee value. */
  encryption_note?: string;
  open_source: string;
  repo_url: string;
  self_hostable: string;
  hq_jurisdiction: string;
  /** What the vendor said about where data is stored or which regions a customer can choose. */
  data_residency?: string;
  /**
   * Region words taken from data_residency. Only values the vendor named.
   * Not copied from the headquarters country.
   */
  residency_tags?: string[];
  /** Present only when a monthly figure can be applied from the dated price text. */
  price_quote?: PriceQuote;
  platforms: string;
  compliance_claims: string;
  affiliate_program: string;
  affiliate_url: string;
  affiliate_terms: string;
  date_verified: string;
  source_urls: string[];
  field_sources?: Record<string, string[]>;
}

export type ColumnId =
  | "name"
  | "category"
  | "price"
  | "free"
  | "e2ee"
  | "oss"
  | "host"
  | "jurisdiction"
  | "platforms"
  | "compliance"
  | "verified";

export interface Category {
  slug: string;
  name: string;
  summary: string;
  /** Comparison page paths, with a trailing slash. */
  related: string[];
}
