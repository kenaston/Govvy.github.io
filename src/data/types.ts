export type CategoryId =
  | "saving-money"
  | "food"
  | "health"
  | "housing"
  | "disability"
  | "family"
  | "seniors"
  | "jobs"
  | "education"
  | "legal"
  | "veterans"
  | "transportation"
  | "business"
  | "safety"
  | "civic";

export interface Category {
  id: CategoryId;
  name: string;
  tagline: string;
  description: string;
  icon: string;
  /** Tailwind-friendly accent used for theming category surfaces. */
  accent: string;
}

export interface Resource {
  id: string;
  name: string;
  /** One sentence shown on cards. */
  summary: string;
  /** Longer explanation shown on detail surfaces. */
  description: string;
  url: string;
  phone?: string;
  agency: string;
  categories: CategoryId[];
  /** Search keywords that are not already in the name/summary. */
  keywords?: string[];
  /** Highlighted as a flagship money-saving / quality-of-life service. */
  featured?: boolean;
  /** Plain-language note about who can use it. */
  eligibility?: string;
  /** True when the service itself is free to the taxpayer. */
  free?: boolean;
}

export type CountyRegion =
  | "Northwest"
  | "North Central"
  | "Northeast"
  | "Central"
  | "Tampa Bay"
  | "Central East"
  | "Southwest"
  | "Southeast";

export interface County {
  name: string;
  /** Lowercase, no spaces/punctuation — matches the FloridaHealth subdomain. */
  slug: string;
  seat: string;
  region: CountyRegion;
  /** Official county government website, when confidently known. */
  website?: string;
}

export interface LocalResource {
  name: string;
  summary: string;
  url: string;
  categories: CategoryId[];
  /** When true, the link points to a county-specific page (not a statewide directory). */
  direct?: boolean;
}
