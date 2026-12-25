import type { ReactNode } from "react";
import type { Lead } from "@/data/types";
import {
  formatRating,
  formatReviewCount,
  socialLabel,
  splitHours,
  telHref,
} from "@/lib/contact";

export function RatingBadge({
  lead,
  className = "",
}: {
  lead: Lead;
  className?: string;
}) {
  return (
    <p
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-semibold ${className}`}
    >
      <span aria-hidden="true">★</span>
      <span>
        {formatRating(lead.rating)} Google rating ·{" "}
        {formatReviewCount(lead.reviewCount)} reviews
      </span>
    </p>
  );
}

export function HoursList({
  hours,
  className = "",
}: {
  hours: string;
  className?: string;
}) {
  return (
    <ul className={`grid gap-1.5 text-sm leading-6 ${className}`}>
      {splitHours(hours).map((line) => (
        <li key={line}>{line}</li>
      ))}
    </ul>
  );
}

export function CallButton({
  phone,
  label,
  className = "",
}: {
  phone: string;
  label?: string;
  className?: string;
}) {
  return (
    <a
      href={telHref(phone)}
      className={`inline-flex min-h-12 items-center justify-center rounded-full px-5 text-sm font-semibold ${className}`}
    >
      {label ?? `Call ${phone}`}
    </a>
  );
}

export function MapsLink({
  lead,
  className = "",
}: {
  lead: Lead;
  className?: string;
}) {
  return (
    <a
      href={lead.googleMapsUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`underline underline-offset-4 ${className}`}
    >
      {lead.address}
    </a>
  );
}

export function SocialLink({
  url,
  className = "",
}: {
  url: string;
  className?: string;
}) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-11 items-center underline underline-offset-4 ${className}`}
    >
      {socialLabel(url)}
    </a>
  );
}

export function MobileCallBar({
  phone,
  className = "",
}: {
  phone: string;
  className?: string;
}) {
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t p-3 md:hidden ${className}`}
    >
      <a
        href={telHref(phone)}
        className="flex min-h-12 items-center justify-center rounded-full text-sm font-semibold"
      >
        Call {phone}
      </a>
    </div>
  );
}

export function FooterCredit({ className = "" }: { className?: string }) {
  return (
    <p className={`px-4 py-4 text-center text-[11px] tracking-wide ${className}`}>
      Demo site prepared by Advait Sharma · QuantumSites
    </p>
  );
}

export function SiteSection({
  id,
  title,
  children,
  className = "",
}: {
  id?: string;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={className}>
      <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}
