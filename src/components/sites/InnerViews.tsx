import Image from "next/image";
import Link from "next/link";
import type { Lead } from "@/data/types";
import {
  bookingLinks,
  catalogLabel,
  formatPrice,
  isMenuBusiness,
  photoSrc,
  socialLabel,
} from "@/lib/contact";
import type { SiteTheme } from "@/sites/themes";
import { GalleryLightbox } from "./GalleryLightbox";
import { InquiryForm } from "./InquiryForm";
import {
  CallButton,
  HoursTable,
  MapsLink,
  RatingBadge,
  SocialLinks,
} from "./SiteChrome";

type ViewProps = {
  lead: Lead;
  theme: SiteTheme;
};

function PhotoStrip({ lead }: { lead: Lead }) {
  const photos = lead.photos.slice(0, 3);
  return (
    <div className={`mt-8 grid gap-3 ${photos.length > 1 ? "md:grid-cols-3" : ""}`}>
      {photos.map((photo) => (
        <div key={photo.file} className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem]">
          <Image
            src={photoSrc(lead.slug, photo.file)}
            alt={photo.alt}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>
      ))}
    </div>
  );
}

export function ServicesView({ lead, theme }: ViewProps) {
  const catalog = catalogLabel(lead.category);
  const menu = isMenuBusiness(lead.category);
  const links = bookingLinks(lead);

  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <p className="text-xs tracking-[0.28em] uppercase" style={{ color: theme.muted }}>
        {lead.neighborhood}
      </p>
      <h1 className="site-display mt-3 text-5xl">{catalog}</h1>
      <p className="mt-4 max-w-2xl text-lg leading-8">{lead.tagline}</p>
      <PhotoStrip lead={lead} />
      <div className="mt-6 flex flex-wrap gap-3">
        <CallButton
          phone={lead.phone}
          style={{ background: theme.accent, color: theme.accentInk }}
        />
        {links.map((url) => (
          <a
            key={url}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center rounded-full px-5 text-sm font-semibold"
            style={{ background: theme.surface, color: theme.surfaceInk }}
          >
            {socialLabel(url)}
          </a>
        ))}
      </div>

      <ul className="mt-8 grid gap-3 md:grid-cols-2">
        {lead.highlights.map((item) => (
          <li
            key={item}
            className="rounded-2xl px-4 py-4 text-sm leading-6"
            style={{ background: theme.surface, color: theme.surfaceInk }}
          >
            {item}
          </li>
        ))}
      </ul>

      <div className="mt-12 grid gap-10">
        {lead.menuOrServices.map((group) => (
          <section key={group.category}>
            <h2 className="site-display text-3xl">{group.category}</h2>
            <div className="mt-5 grid gap-4">
              {group.items.map((item) => (
                <article
                  key={item.name}
                  className="rounded-[1.5rem] border p-5"
                  style={{
                    borderColor: theme.line,
                    background: theme.surface,
                    color: theme.surfaceInk,
                  }}
                >
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="site-display text-2xl">{item.name}</h3>
                    <p className="shrink-0 text-sm font-semibold">
                      {formatPrice(item.price)}
                    </p>
                  </div>
                  <p className="mt-2 text-sm leading-6" style={{ color: theme.muted }}>
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>

      <p className="mt-10 text-sm" style={{ color: theme.muted }}>
        {menu
          ? "Prices appear only where they have been verified. Call for current availability."
          : "Quotes are confirmed by phone. Walk-in and appointment details are listed above."}
      </p>
    </main>
  );
}

export function GalleryView({ lead, theme }: ViewProps) {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <p className="text-xs tracking-[0.28em] uppercase" style={{ color: theme.muted }}>
        {lead.name}
      </p>
      <h1 className="site-display mt-3 text-5xl">Gallery</h1>
      <p className="mt-4 max-w-2xl text-lg leading-8">
        Verified photos from {lead.name} in {lead.neighborhood}. Select any image
        to zoom.
      </p>
      <div className="mt-8">
        <GalleryLightbox slug={lead.slug} photos={lead.photos} theme={theme} />
      </div>
    </main>
  );
}

export function AboutView({ lead, theme }: ViewProps) {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <p className="text-xs tracking-[0.28em] uppercase" style={{ color: theme.muted }}>
        {lead.neighborhood}
      </p>
      <h1 className="site-display mt-3 text-5xl">About {lead.name}</h1>
      <div className="mt-5">
        <RatingBadge
          lead={lead}
          style={{ background: theme.accent, color: theme.accentInk }}
        />
      </div>
      <PhotoStrip lead={lead} />
      <p className="mt-8 text-lg leading-8">{lead.story}</p>

      {lead.ownerOrStaff.length > 0 ? (
        <section className="mt-10">
          <h2 className="site-display text-3xl">People behind the counter</h2>
          <ul className="mt-4 flex flex-wrap gap-3">
            {lead.ownerOrStaff.map((person) => (
              <li
                key={person}
                className="rounded-full px-4 py-2 text-sm font-semibold"
                style={{ background: theme.surface, color: theme.surfaceInk }}
              >
                {person}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="mt-10">
        <h2 className="site-display text-3xl">Review highlights</h2>
        <div className="mt-5 grid gap-4">
          {lead.reviewHighlights.map((review) => (
            <blockquote
              key={review.text}
              className="rounded-[1.5rem] p-6"
              style={{ background: theme.surface, color: theme.surfaceInk }}
            >
              <p className="leading-7">“{review.text}”</p>
              <footer className="mt-3 text-sm font-semibold">{review.source}</footer>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="site-display text-3xl">Neighborhood details</h2>
        <ul className="mt-4 grid gap-3">
          {lead.highlights.map((item) => (
            <li key={item} className="text-sm leading-6">
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-6">
          <MapsLink lead={lead} />
        </p>
      </section>
    </main>
  );
}

export function ContactView({ lead, theme }: ViewProps) {
  const menu = isMenuBusiness(lead.category);
  const intentOptions = menu
    ? ["Order question", "Hours", "Catering or large order", "Directions"]
    : ["Appointment", "Walk-in question", "Quote", "Hours"];

  return (
    <main className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-[0.95fr_1.05fr]">
      <div>
        <p className="text-xs tracking-[0.28em] uppercase" style={{ color: theme.muted }}>
          {lead.neighborhood}
        </p>
        <h1 className="site-display mt-3 text-5xl">Contact & hours</h1>
        <p className="mt-4 text-lg leading-8">{lead.address}</p>
        <div className="relative mt-6 aspect-[16/10] overflow-hidden rounded-[1.25rem]">
          <Image
            src={photoSrc(lead.slug, lead.photos[0].file)}
            alt={lead.photos[0].alt}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 40vw"
          />
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <CallButton
            phone={lead.phone}
            style={{ background: theme.accent, color: theme.accentInk }}
          />
          <a
            href={lead.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center rounded-full px-5 text-sm font-semibold"
            style={{ background: theme.surface, color: theme.surfaceInk }}
          >
            Google Maps
          </a>
        </div>
        <div className="mt-8">
          <HoursTable hours={lead.hours} theme={theme} />
        </div>
        <div className="mt-8">
          <SocialLinks lead={lead} />
        </div>
        <p className="mt-8 text-sm">
          <Link href={`/sites/${lead.slug}/services`} className="underline">
            View {catalogLabel(lead.category).toLowerCase()}
          </Link>
        </p>
      </div>
      <div
        className="rounded-[1.75rem] p-6"
        style={{ background: theme.surface, color: theme.surfaceInk }}
      >
        <InquiryForm
          businessName={lead.name}
          phone={lead.phone}
          heading="Request a callback"
          submitLabel="Save callback request"
          intentLabel={menu ? "How can we help?" : "Service"}
          intentOptions={intentOptions}
          theme={theme}
        />
      </div>
    </main>
  );
}
