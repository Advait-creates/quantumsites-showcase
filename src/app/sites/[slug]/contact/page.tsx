import type { Metadata } from "next";
import { ContactView } from "@/components/sites/InnerViews";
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
    title: siteTitle(lead, "Contact & Hours"),
    description: siteDescription(lead),
  };
}

export default async function BusinessContactPage({ params }: SitePageProps) {
  const { slug } = await params;
  const { lead, theme } = resolveSite(slug);
  return <ContactView lead={lead} theme={theme} />;
}
