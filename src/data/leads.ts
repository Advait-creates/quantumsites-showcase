import leadsJson from "./leads.json";
import type { Lead } from "./types";
import { normalizeSocial } from "@/lib/contact";

export const leads = (leadsJson as Lead[]).map((lead) => ({
  ...lead,
  social: normalizeSocial(lead.social),
}));

export function getLeadBySlug(slug: string): Lead | undefined {
  return leads.find((lead) => lead.slug === slug);
}

export function requireLead(slug: string): Lead {
  const lead = getLeadBySlug(slug);
  if (!lead) {
    throw new Error(`Missing verified lead for slug: ${slug}`);
  }
  return lead;
}

export function getLeadSlugs(): string[] {
  return leads.map((lead) => lead.slug);
}

export function getCategories(): string[] {
  return [...new Set(leads.map((lead) => lead.category))].sort((a, b) =>
    a.localeCompare(b),
  );
}

export function getNeighborhoods(): string[] {
  return [...new Set(leads.map((lead) => lead.neighborhood))].sort((a, b) =>
    a.localeCompare(b),
  );
}

export function featuredItems(lead: Lead, limit = 6) {
  return lead.menuOrServices.flatMap((group) =>
    group.items.map((item) => ({ ...item, category: group.category })),
  ).slice(0, limit);
}
