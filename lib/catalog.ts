import {
  perks,
  type Perk,
  type PerkCategory,
  type VerificationMethod,
} from "@/data/perks";

export type CatalogFilters = {
  query?: string;
  category?: string;
  state?: string;
  verification?: string;
};

const CATEGORY_ALIASES: Record<string, PerkCategory> = {
  discount: "discount",
  discounts: "discount",
  free_tier: "free_tier",
  "free software": "free_tier",
  free: "free_tier",
  software: "free_tier",
  grant: "grant",
  grants: "grant",
};

const VERIFICATION_ALIASES: Record<string, VerificationMethod> = {
  school_email: "school_email",
  "school email": "school_email",
  sheerid: "sheerid",
  idme: "idme",
  "id.me": "idme",
  id_me: "idme",
  direct: "direct",
  application: "direct",
  "direct / application": "direct",
};

export function normalizeCategory(value?: string | null): PerkCategory | undefined {
  if (!value) return undefined;
  return CATEGORY_ALIASES[value.trim().toLowerCase()];
}

export function normalizeVerification(
  value?: string | null,
): VerificationMethod | undefined {
  if (!value) return undefined;
  return VERIFICATION_ALIASES[value.trim().toLowerCase()];
}

export function normalizeState(value?: string | null): "National" | "TX" | undefined {
  if (!value) return undefined;
  const normalized = value.trim().toLowerCase();
  if (normalized === "national" || normalized === "us" || normalized === "usa") {
    return "National";
  }
  if (normalized === "tx" || normalized === "texas") {
    return "TX";
  }
  return undefined;
}

function matchesQuery(perk: Perk, query: string): boolean {
  const categoryWords =
    perk.category === "free_tier"
      ? "free software classroom software"
      : perk.category === "discount"
        ? "discount discounts"
        : "grant grants funding";
  const haystack = [
    perk.name,
    perk.benefit,
    perk.eligibility,
    perk.verification_detail,
    perk.notes,
    perk.deadline ?? "",
    perk.region,
    perk.category,
    categoryWords,
  ]
    .join(" ")
    .toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((token) => haystack.includes(token));
}

export function filterPerks(filters: CatalogFilters = {}): Perk[] {
  const category = normalizeCategory(filters.category);
  const verification = normalizeVerification(filters.verification);
  const state = normalizeState(filters.state);
  const query = filters.query?.trim();

  return perks.filter((perk) => {
    if (category && perk.category !== category) return false;
    if (verification && !perk.verification_methods.includes(verification)) {
      return false;
    }
    if (state === "National" && perk.region !== "National") return false;
    if (state === "TX" && perk.region !== "Texas" && perk.region !== "National") {
      return false;
    }
    if (query && !matchesQuery(perk, query)) return false;
    return true;
  });
}

export function listOpenGrants(state?: string): Perk[] {
  return filterPerks({ category: "grant", state }).filter(
    (perk) => perk.grant_status === "open" || perk.grant_status === "rolling",
  );
}

export function publicPerk(perk: Perk) {
  return {
    id: perk.id,
    name: perk.name,
    category: perk.category,
    region: perk.region,
    benefit: perk.benefit,
    eligibility: perk.eligibility,
    verification_method: perk.verification_method,
    verification_methods: perk.verification_methods,
    verification_detail: perk.verification_detail,
    deadline: perk.deadline,
    grant_status: perk.grant_status,
    last_verified: perk.last_verified,
    source_url: perk.source_url,
    source_urls: perk.source_urls,
    notes: perk.notes,
    sponsored: perk.sponsored,
  };
}
