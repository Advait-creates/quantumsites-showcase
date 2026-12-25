import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteShell } from "@/components/sites/SiteShell";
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

export default async function BusinessSiteLayout({
  children,
  params,
}: SitePageProps & { children: ReactNode }) {
  const { slug } = await params;
  const { lead, theme } = resolveSite(slug);

  return (
    <SiteShell lead={lead} theme={theme}>
      {children}
    </SiteShell>
  );
}
