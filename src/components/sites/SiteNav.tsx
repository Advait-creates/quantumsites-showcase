"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { Lead } from "@/data/types";
import { catalogPathLabel, telHref } from "@/lib/contact";
import type { SiteTheme } from "@/sites/themes";

type SiteNavProps = {
  lead: Lead;
  theme: SiteTheme;
};

export function SiteNav({ lead, theme }: SiteNavProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const catalog = catalogPathLabel(lead.category);
  const links = [
    { href: `/sites/${lead.slug}`, label: "Home" },
    { href: `/sites/${lead.slug}/services`, label: catalog },
    { href: `/sites/${lead.slug}/gallery`, label: "Gallery" },
    { href: `/sites/${lead.slug}/about`, label: "About" },
    { href: `/sites/${lead.slug}/contact`, label: "Contact" },
  ];

  const overlay = theme.nav === "overlay" && theme.layout === "fullBleed";
  const centered = theme.nav === "centered";

  return (
    <header
      className={`relative z-30 ${overlay ? "absolute inset-x-0 top-0" : ""}`}
      style={{
        background: overlay ? "transparent" : theme.surface,
        color: overlay ? "#fff" : theme.surfaceInk,
        borderBottom: overlay ? "none" : `1px solid ${theme.line}`,
      }}
    >
      <div
        className={`mx-auto flex max-w-6xl items-center gap-4 px-4 py-4 ${
          centered ? "flex-col md:flex-row md:justify-between" : "justify-between"
        }`}
      >
        <Link
          href={`/sites/${lead.slug}`}
          className="site-display max-w-[70%] text-xl leading-tight md:max-w-none md:text-2xl"
        >
          {lead.name}
        </Link>

        <nav className="hidden items-center gap-5 text-sm md:flex" aria-label="Primary">
          {links.map((link) => {
            const active =
              link.href === `/sites/${lead.slug}`
                ? pathname === link.href
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={active ? "font-semibold underline underline-offset-4" : "opacity-80 hover:opacity-100"}
              >
                {link.label}
              </Link>
            );
          })}
          <a
            href={telHref(lead.phone)}
            className="inline-flex min-h-11 items-center rounded-full px-4 text-sm font-semibold"
            style={{ background: theme.accent, color: theme.accentInk }}
          >
            Call {lead.phone}
          </a>
        </nav>

        <button
          type="button"
          className="inline-flex min-h-11 items-center rounded-full px-4 text-sm font-semibold md:hidden"
          style={{
            background: overlay ? "rgba(255,255,255,.16)" : theme.bg,
            color: overlay ? "#fff" : theme.ink,
          }}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open ? (
        <nav
          className="grid gap-2 px-4 pb-4 md:hidden"
          aria-label="Mobile"
          style={{ background: overlay ? "rgba(0,0,0,.72)" : theme.surface }}
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-xl px-3 py-3 text-sm"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
