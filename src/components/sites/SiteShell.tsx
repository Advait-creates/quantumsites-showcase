import type { CSSProperties, ReactNode } from "react";
import { Suspense } from "react";
import Link from "next/link";
import type { Lead } from "@/data/types";
import { catalogPathLabel } from "@/lib/contact";
import {
  bodyFontVars,
  bodyFonts,
  displayFontVars,
  displayFonts,
} from "@/sites/fonts";
import type { SiteTheme } from "@/sites/themes";
import { MobileCallBar } from "./SiteChrome";
import { SiteNav } from "./SiteNav";

type SiteShellProps = {
  lead: Lead;
  theme: SiteTheme;
  children: ReactNode;
};

export function SiteShell({ lead, theme, children }: SiteShellProps) {
  const display = displayFonts[theme.display];
  const body = bodyFonts[theme.body];
  const catalog = catalogPathLabel(lead.category);

  const style = {
    background: theme.bg,
    color: theme.ink,
    "--site-display": `var(${displayFontVars[theme.display]})`,
    "--site-body": `var(${bodyFontVars[theme.body]})`,
  } as CSSProperties;

  return (
    <div
      className={`${display.variable} ${body.variable} site-body flex min-h-screen flex-col pb-24 md:pb-0`}
      style={style}
    >
      <Suspense fallback={<div className="h-20" />}>
        <SiteNav lead={lead} theme={theme} />
      </Suspense>
      <div className="flex-1">{children}</div>
      <footer
        className="mt-16 border-t"
        style={{ borderColor: theme.line, background: theme.surface, color: theme.surfaceInk }}
      >
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 md:grid-cols-3">
          <div>
            <p className="site-display text-2xl">{lead.name}</p>
            <p className="mt-2 text-sm" style={{ color: theme.muted }}>
              {lead.category} · {lead.neighborhood}
            </p>
          </div>
          <div className="text-sm leading-7">
            <p>{lead.address}</p>
            <p>{lead.phone}</p>
          </div>
          <div className="flex flex-wrap gap-4 text-sm">
            <Link href={`/sites/${lead.slug}/services`}>{catalog}</Link>
            <Link href={`/sites/${lead.slug}/gallery`}>Gallery</Link>
            <Link href={`/sites/${lead.slug}/about`}>About</Link>
            <Link href={`/sites/${lead.slug}/contact`}>Contact</Link>
          </div>
        </div>
      </footer>
      <MobileCallBar phone={lead.phone} theme={theme} />
    </div>
  );
}
