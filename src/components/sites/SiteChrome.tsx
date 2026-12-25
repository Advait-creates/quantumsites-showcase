import type { CSSProperties, ReactNode } from "react";
import type { Lead } from "@/data/types";
import {
  formatRating,
  formatReviewCount,
  hoursRows,
  normalizeSocial,
  socialLabel,
  splitHours,
  telHref,
} from "@/lib/contact";
import type { SiteTheme } from "@/sites/themes";

export function RatingBadge({
  lead,
  className = "",
  style,
}: {
  lead: Lead;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <p
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-semibold ${className}`}
      style={style}
    >
      <span aria-hidden="true">★</span>
      <span>
        {formatRating(lead.rating)} Google · {formatReviewCount(lead.reviewCount)}{" "}
        reviews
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

export function HoursTable({
  hours,
  theme,
}: {
  hours: string;
  theme: SiteTheme;
}) {
  return (
    <table className="w-full border-collapse text-left text-sm">
      <caption className="sr-only">Business hours</caption>
      <tbody>
        {hoursRows(hours).map((row) => (
          <tr key={`${row.days}-${row.time}`} style={{ borderColor: theme.line }}>
            <th
              scope="row"
              className="border-b py-3 pr-4 font-semibold"
              style={{ borderColor: theme.line }}
            >
              {row.days}
            </th>
            <td className="border-b py-3" style={{ borderColor: theme.line }}>
              {row.time}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function CallButton({
  phone,
  label,
  className = "",
  style,
}: {
  phone: string;
  label?: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <a
      href={telHref(phone)}
      className={`inline-flex min-h-12 items-center justify-center rounded-full px-5 text-sm font-semibold ${className}`}
      style={style}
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

export function SocialLinks({
  lead,
  className = "",
}: {
  lead: Lead;
  className?: string;
}) {
  const links = normalizeSocial(lead.social);
  if (links.length === 0) {
    return null;
  }

  return (
    <ul className={`flex flex-wrap gap-3 ${className}`}>
      {links.map((url) => (
        <li key={url}>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center underline underline-offset-4"
          >
            {socialLabel(url)}
          </a>
        </li>
      ))}
    </ul>
  );
}

export function MobileCallBar({
  phone,
  theme,
}: {
  phone: string;
  theme: SiteTheme;
}) {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t p-3 md:hidden"
      style={{ background: theme.bg, borderColor: theme.line }}
    >
      <a
        href={telHref(phone)}
        className="flex min-h-12 items-center justify-center rounded-full text-sm font-semibold"
        style={{ background: theme.accent, color: theme.accentInk }}
      >
        Call {phone}
      </a>
    </div>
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
      <h2 className="site-display text-3xl tracking-tight">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}
