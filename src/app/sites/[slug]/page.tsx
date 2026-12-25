import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLeadBySlug, getLeadSlugs } from "@/data/leads";
import { loadSite } from "@/sites/load-site";

type SitePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getLeadSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: SitePageProps): Promise<Metadata> {
  const { slug } = await params;
  const lead = getLeadBySlug(slug);

  if (!lead) {
    return { title: "Business not found" };
  }

  return {
    title: `${lead.name} · ${lead.neighborhood}`,
    description: `${lead.name} is a ${lead.category.toLowerCase()} in ${lead.neighborhood}. Call ${lead.phone}. ${lead.address}.`,
  };
}

export default async function BusinessSitePage({ params }: SitePageProps) {
  const { slug } = await params;
  const lead = getLeadBySlug(slug);
  const Site = await loadSite(slug);

  if (!lead || !Site) {
    notFound();
  }

  return <Site />;
}
