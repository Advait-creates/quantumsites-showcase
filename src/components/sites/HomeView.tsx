import Image from "next/image";
import Link from "next/link";
import type { Lead } from "@/data/types";
import { featuredItems } from "@/data/leads";
import {
  bookingLinks,
  catalogLabel,
  catalogPathLabel,
  formatPrice,
  photoSrc,
  socialLabel,
} from "@/lib/contact";
import type { SiteTheme } from "@/sites/themes";
import {
  CallButton,
  HoursList,
  MapsLink,
  RatingBadge,
  SocialLinks,
} from "./SiteChrome";

type ViewProps = {
  lead: Lead;
  theme: SiteTheme;
};

function HeroPhoto({
  lead,
  className = "",
  priority = false,
}: {
  lead: Lead;
  className?: string;
  priority?: boolean;
}) {
  const photo = lead.photos[0];
  return (
    <Image
      src={photoSrc(lead.slug, photo.file)}
      alt={photo.alt}
      width={1200}
      height={900}
      priority={priority}
      className={`h-full w-full object-cover ${className}`}
      sizes="100vw"
    />
  );
}

function PageLinks({ lead, theme }: ViewProps) {
  const catalog = catalogPathLabel(lead.category);
  const items = [
    { href: `/sites/${lead.slug}/services`, label: catalog },
    { href: `/sites/${lead.slug}/gallery`, label: "Gallery" },
    { href: `/sites/${lead.slug}/about`, label: "About" },
    { href: `/sites/${lead.slug}/contact`, label: "Hours & contact" },
  ];

  return (
    <div className="flex flex-wrap gap-3">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="inline-flex min-h-11 items-center rounded-full px-4 text-sm font-semibold"
          style={{ background: theme.surface, color: theme.surfaceInk }}
        >
          {item.label}
        </Link>
      ))}
    </div>
  );
}

function BookingCtas({ lead, theme }: ViewProps) {
  const links = bookingLinks(lead);
  return (
    <div className="flex flex-wrap gap-3">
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
          className="inline-flex min-h-12 items-center justify-center rounded-full px-5 text-sm font-semibold"
          style={{ background: theme.surface, color: theme.surfaceInk }}
        >
          {socialLabel(url)}
        </a>
      ))}
    </div>
  );
}

function Highlights({ lead, theme }: ViewProps) {
  return (
    <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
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
  );
}

function FeaturedCatalog({ lead, theme }: ViewProps) {
  const items = featuredItems(lead, 6);
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {items.map((item) => (
        <article
          key={`${item.category}-${item.name}`}
          className="rounded-[1.5rem] border p-5"
          style={{ borderColor: theme.line, background: theme.surface, color: theme.surfaceInk }}
        >
          <div className="flex items-start justify-between gap-4">
            <h3 className="site-display text-2xl">{item.name}</h3>
            <p className="shrink-0 text-sm font-semibold">{formatPrice(item.price)}</p>
          </div>
          <p className="mt-2 text-sm leading-6" style={{ color: theme.muted }}>
            {item.description}
          </p>
        </article>
      ))}
    </div>
  );
}

function Reviews({ lead, theme }: ViewProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {lead.reviewHighlights.map((review) => (
        <blockquote
          key={review.text}
          className="rounded-[1.5rem] p-6"
          style={{ background: theme.surface, color: theme.surfaceInk }}
        >
          <p className="text-base leading-7">“{review.text}”</p>
          <footer className="mt-4 text-sm font-semibold">{review.source}</footer>
        </blockquote>
      ))}
    </div>
  );
}

function HoursBlock({ lead, theme }: ViewProps) {
  return (
    <div
      className="grid gap-6 rounded-[1.75rem] p-6 md:grid-cols-2"
      style={{ background: theme.surface, color: theme.surfaceInk }}
    >
      <div>
        <h2 className="site-display text-3xl">Hours</h2>
        <HoursList hours={lead.hours} className="mt-4" />
      </div>
      <div>
        <h2 className="site-display text-3xl">Find us</h2>
        <p className="mt-4">
          <MapsLink lead={lead} />
        </p>
        <div className="mt-5">
          <a
            href={lead.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center rounded-full px-5 text-sm font-semibold"
            style={{ background: theme.accent, color: theme.accentInk }}
          >
            Open in Google Maps
          </a>
        </div>
      </div>
    </div>
  );
}

function FullBleedHero({ lead, theme }: ViewProps) {
  return (
    <section className="relative min-h-[78vh] overflow-hidden">
      <HeroPhoto lead={lead} className="absolute inset-0" priority />
      <div className="absolute inset-0" style={{ background: theme.heroOverlay }} />
      <div className="relative mx-auto flex min-h-[78vh] max-w-6xl flex-col justify-end px-4 pb-16 pt-32 text-white">
        <p className="text-xs tracking-[0.32em] uppercase">
          {lead.category} · {lead.neighborhood}
        </p>
        <h1 className="site-display mt-4 max-w-4xl text-5xl leading-[1.05] md:text-7xl">
          {lead.name}
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-8">{lead.tagline}</p>
        <div className="mt-6">
          <RatingBadge
            lead={lead}
            style={{ background: theme.accent, color: theme.accentInk }}
          />
        </div>
        <div className="mt-6">
          <BookingCtas lead={lead} theme={theme} />
        </div>
      </div>
    </section>
  );
}

function SplitHero({ lead, theme }: ViewProps) {
  return (
    <section className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-2 md:items-center">
      <div>
        <p className="text-xs tracking-[0.28em] uppercase" style={{ color: theme.muted }}>
          {lead.neighborhood} · {lead.category}
        </p>
        <h1 className="site-display mt-4 text-5xl leading-[1.05] md:text-6xl">{lead.name}</h1>
        <p className="mt-4 text-lg leading-8">{lead.tagline}</p>
        <div className="mt-5">
          <RatingBadge
            lead={lead}
            style={{ background: theme.accent, color: theme.accentInk }}
          />
        </div>
        <div className="mt-6">
          <BookingCtas lead={lead} theme={theme} />
        </div>
        <SocialLinks lead={lead} className="mt-5" />
      </div>
      <div className="overflow-hidden rounded-[2rem]">
        <HeroPhoto lead={lead} priority />
      </div>
    </section>
  );
}

function PosterHero({ lead, theme }: ViewProps) {
  return (
    <section className="px-4 py-10">
      <div
        className="mx-auto grid max-w-6xl overflow-hidden rounded-[2.25rem] md:grid-cols-[1.05fr_0.95fr]"
        style={{ background: theme.surface, color: theme.surfaceInk }}
      >
        <div className="p-8 md:p-12">
          <p className="text-xs tracking-[0.34em] uppercase">{lead.category}</p>
          <h1 className="site-display mt-4 text-5xl leading-[1.02] md:text-7xl">{lead.name}</h1>
          <p className="mt-5 max-w-xl text-lg leading-8">{lead.tagline}</p>
          <div className="mt-6">
            <RatingBadge
              lead={lead}
              style={{ background: theme.accent, color: theme.accentInk }}
            />
          </div>
          <div className="mt-6">
            <BookingCtas lead={lead} theme={theme} />
          </div>
        </div>
        <div className="min-h-[320px]">
          <HeroPhoto lead={lead} priority />
        </div>
      </div>
    </section>
  );
}

function LoungeHero({ lead, theme }: ViewProps) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <div className="grid gap-6 md:grid-cols-[0.9fr_1.1fr]">
        <div
          className="rounded-[2rem] p-8"
          style={{ background: theme.surface, color: theme.surfaceInk }}
        >
          <p className="text-xs tracking-[0.3em] uppercase">{lead.neighborhood}</p>
          <h1 className="site-display mt-4 text-5xl md:text-6xl">{lead.name}</h1>
          <p className="mt-4 text-lg leading-8">{lead.tagline}</p>
          <div className="mt-6">
            <RatingBadge
              lead={lead}
              style={{ background: theme.accent, color: theme.accentInk }}
            />
          </div>
          <div className="mt-6">
            <BookingCtas lead={lead} theme={theme} />
          </div>
        </div>
        <div className="overflow-hidden rounded-[2rem]">
          <HeroPhoto lead={lead} priority />
        </div>
      </div>
    </section>
  );
}

function CoastalHero({ lead, theme }: ViewProps) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 text-center">
      <p className="text-xs tracking-[0.36em] uppercase" style={{ color: theme.muted }}>
        {lead.neighborhood}
      </p>
      <h1 className="site-display mt-4 text-5xl md:text-7xl">{lead.name}</h1>
      <p className="mx-auto mt-4 max-w-2xl text-lg leading-8">{lead.tagline}</p>
      <div className="mt-6 flex justify-center">
        <RatingBadge
          lead={lead}
          style={{ background: theme.accent, color: theme.accentInk }}
        />
      </div>
      <div className="mt-6 flex justify-center">
        <BookingCtas lead={lead} theme={theme} />
      </div>
      <div className="relative mx-auto mt-10 aspect-[16/10] max-w-4xl overflow-hidden rounded-[2.5rem]">
        <Image
          src={photoSrc(lead.slug, lead.photos[0].file)}
          alt={lead.photos[0].alt}
          fill
          priority
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 896px"
        />
      </div>
    </section>
  );
}

function HeritageHero({ lead, theme }: ViewProps) {
  return (
    <section className="mx-auto max-w-5xl px-4 py-12">
      <div
        className="rounded-[2rem] border p-6 md:p-10"
        style={{ borderColor: theme.line, background: theme.surface, color: theme.surfaceInk }}
      >
        <p className="text-center text-xs tracking-[0.32em] uppercase">{lead.category}</p>
        <h1 className="site-display mt-4 text-center text-5xl md:text-6xl">{lead.name}</h1>
        <p className="mx-auto mt-4 max-w-2xl text-center text-lg leading-8">{lead.tagline}</p>
        <div className="mt-8 overflow-hidden rounded-[1.5rem]">
          <HeroPhoto lead={lead} priority />
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
          <RatingBadge
            lead={lead}
            style={{ background: theme.accent, color: theme.accentInk }}
          />
          <BookingCtas lead={lead} theme={theme} />
        </div>
      </div>
    </section>
  );
}

function GridHero({ lead, theme }: ViewProps) {
  return (
    <section className="mx-auto grid max-w-6xl gap-6 px-4 py-10 md:grid-cols-[1.2fr_0.8fr]">
      <div className="overflow-hidden rounded-[1.75rem]">
        <HeroPhoto lead={lead} priority />
      </div>
      <div
        className="flex flex-col justify-between rounded-[1.75rem] p-8"
        style={{ background: theme.surface, color: theme.surfaceInk }}
      >
        <div>
          <p className="text-xs tracking-[0.28em] uppercase">{lead.category}</p>
          <h1 className="site-display mt-3 text-4xl md:text-5xl">{lead.name}</h1>
          <p className="mt-4 leading-7">{lead.tagline}</p>
        </div>
        <div className="mt-8 grid gap-4">
          <RatingBadge
            lead={lead}
            style={{ background: theme.accent, color: theme.accentInk }}
          />
          <BookingCtas lead={lead} theme={theme} />
        </div>
      </div>
    </section>
  );
}

function WorkshopHero({ lead, theme }: ViewProps) {
  return (
    <section>
      <div className="relative h-[42vh] min-h-[280px] overflow-hidden">
        <HeroPhoto lead={lead} className="absolute inset-0" priority />
      </div>
      <div className="mx-auto max-w-6xl px-4 py-10">
        <p className="text-xs tracking-[0.3em] uppercase" style={{ color: theme.muted }}>
          {lead.neighborhood} workshop
        </p>
        <h1 className="site-display mt-3 text-5xl md:text-6xl">{lead.name}</h1>
        <p className="mt-4 max-w-2xl text-lg leading-8">{lead.tagline}</p>
        <div className="mt-5">
          <RatingBadge
            lead={lead}
            style={{ background: theme.accent, color: theme.accentInk }}
          />
        </div>
        <div className="mt-6">
          <BookingCtas lead={lead} theme={theme} />
        </div>
      </div>
    </section>
  );
}

export function HomeView({ lead, theme }: ViewProps) {
  const catalog = catalogLabel(lead.category);
  const hero =
    theme.layout === "fullBleed" ? (
      <FullBleedHero lead={lead} theme={theme} />
    ) : theme.layout === "editorialSplit" ? (
      <SplitHero lead={lead} theme={theme} />
    ) : theme.layout === "culinaryPoster" ? (
      <PosterHero lead={lead} theme={theme} />
    ) : theme.layout === "darkLounge" ? (
      <LoungeHero lead={lead} theme={theme} />
    ) : theme.layout === "coastalStudio" ? (
      <CoastalHero lead={lead} theme={theme} />
    ) : theme.layout === "heritageCraft" ? (
      <HeritageHero lead={lead} theme={theme} />
    ) : theme.layout === "modernGrid" ? (
      <GridHero lead={lead} theme={theme} />
    ) : (
      <WorkshopHero lead={lead} theme={theme} />
    );

  return (
    <main>
      {hero}
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-12">
        <section>
          <h2 className="site-display text-3xl">Why neighbors return</h2>
          <div className="mt-5">
            <Highlights lead={lead} theme={theme} />
          </div>
        </section>

        <section>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="site-display text-3xl">{catalog}</h2>
            <Link href={`/sites/${lead.slug}/services`} className="text-sm font-semibold underline">
              See the full {catalog.toLowerCase()}
            </Link>
          </div>
          <div className="mt-5">
            <FeaturedCatalog lead={lead} theme={theme} />
          </div>
        </section>

        <section>
          <h2 className="site-display text-3xl">Review highlights</h2>
          <div className="mt-5">
            <Reviews lead={lead} theme={theme} />
          </div>
        </section>

        <HoursBlock lead={lead} theme={theme} />
        <PageLinks lead={lead} theme={theme} />
      </div>
    </main>
  );
}
