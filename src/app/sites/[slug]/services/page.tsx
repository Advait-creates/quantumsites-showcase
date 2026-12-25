import type { Metadata } from "next";
import { ServicesView } from "@/components/sites/InnerViews";
import { catalogLabel } from "@/lib/contact";
import {
  generateSiteStaticParams,
  resolveSite,
  siteDescription,
  siteTitle,
  type SitePageProps,
} from "@/lib/site";

export function generateStaticParams() {
  return generateSiteStaticParams();
}

export async function generateMetadata({
  params,
}: SitePageProps): Promise<Metadata> {
  const { slug } = await params;
  const { lead } = resolveSite(slug);
  return {
    title: siteTitle(lead, catalogLabel(lead.category)),
    description: siteDescription(lead),
  };
}

export default async function BusinessServicesPage({ params }: SitePageProps) {
  const { slug } = await params;
  const { lead, theme } = resolveSite(slug);
  return <ServicesView lead={lead} theme={theme} />;
}
