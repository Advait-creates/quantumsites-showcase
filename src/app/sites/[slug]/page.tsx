import type { Metadata } from "next";
import { HomeView } from "@/components/sites/HomeView";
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
    title: siteTitle(lead),
    description: siteDescription(lead),
  };
}

export default async function BusinessHomePage({ params }: SitePageProps) {
  const { slug } = await params;
  const { lead, theme } = resolveSite(slug);
  return <HomeView lead={lead} theme={theme} />;
}
