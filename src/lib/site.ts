import { notFound } from "next/navigation";
import { getLeadBySlug, getLeadSlugs } from "@/data/leads";
import type { Lead } from "@/data/types";
import { getTheme, type SiteTheme } from "@/sites/themes";

export type SitePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateSiteStaticParams() {
  return getLeadSlugs().map((slug) => ({ slug }));
}

export function resolveSite(slug: string): { lead: Lead; theme: SiteTheme } {
  const lead = getLeadBySlug(slug);
  if (!lead) {
    notFound();
  }
  return { lead, theme: getTheme(slug) };
}

export function siteTitle(lead: Lead, page?: string): string {
  return page ? `${page} · ${lead.name}` : `${lead.name} · ${lead.neighborhood}`;
}

export function siteDescription(lead: Lead): string {
  return `${lead.tagline} ${lead.name} in ${lead.neighborhood}. Call ${lead.phone}. ${lead.address}.`;
}
