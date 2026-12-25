import type { Metadata } from "next";
import { AboutView } from "@/components/sites/InnerViews";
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
    title: siteTitle(lead, "About"),
    description: siteDescription(lead),
  };
}

export default async function BusinessAboutPage({ params }: SitePageProps) {
  const { slug } = await params;
  const { lead, theme } = resolveSite(slug);
  return <AboutView lead={lead} theme={theme} />;
}
