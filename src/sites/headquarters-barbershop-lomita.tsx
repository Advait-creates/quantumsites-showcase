import { Figtree, Oswald } from "next/font/google";
import { InquiryForm } from "@/components/sites/InquiryForm";
import {
  CallButton,
  FooterCredit,
  HoursList,
  MapsLink,
  MobileCallBar,
  RatingBadge,
  SocialLink,
} from "@/components/sites/SiteChrome";
import { requireLead } from "@/data/leads";

const display = Oswald({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const body = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

const lead = requireLead("headquarters-barbershop-lomita");

export default function HeadquartersBarbershopSite() {
  return (
    <div
      className={`${display.variable} ${body.variable} min-h-screen bg-[#10231c] pb-24 text-[#eef6ef] md:pb-0`}
      style={{ fontFamily: "var(--font-body), sans-serif" }}
    >
      <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5">
        <p
          className="text-2xl tracking-[0.16em] uppercase"
          style={{ fontFamily: "var(--font-display), sans-serif" }}
        >
          Headquarters
        </p>
        {lead.social ? (
          <SocialLink url={lead.social} className="text-[#d7c49a]" />
        ) : null}
      </header>

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="text-sm tracking-[0.28em] text-[#d7c49a] uppercase">
            Lomita · Pacific Coast Highway
          </p>
          <h1
            className="mt-4 text-5xl uppercase leading-none md:text-7xl"
            style={{ fontFamily: "var(--font-display), sans-serif" }}
          >
            Razor fades, hot towels, and a neighborhood chair.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-white/75">
            Razor fades, tapers, gentleman&apos;s cuts, hot towel shaves, beard
            line ups, relaxers, and designs. Barber Tony is frequently praised.
            A young customer even mentioned the old gumball machine.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <CallButton
              phone={lead.phone}
              className="bg-[#d7c49a] text-[#10231c]"
            />
            {lead.social ? (
              <a
                href={lead.social}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center rounded-full border border-[#d7c49a] px-5 text-sm font-semibold"
              >
                Book on Booksy
              </a>
            ) : null}
          </div>
        </div>
        <aside className="rounded-3xl bg-[#18352b] p-6">
          <RatingBadge lead={lead} className="bg-[#d7c49a] text-[#10231c]" />
          <HoursList hours={lead.hours} className="mt-5" />
          <p className="mt-5 text-sm">
            <MapsLink lead={lead} />
          </p>
        </aside>
      </section>

      <section className="mx-auto grid max-w-6xl grid-cols-2 gap-3 px-4 py-8 md:grid-cols-4">
        {[
          "Razor fades",
          "Tapers",
          "Gentleman's cuts",
          "Hot towel shaves",
          "Beard line ups",
          "Relaxers",
          "Designs",
          "Tony in the chair",
        ].map((item) => (
          <div
            key={item}
            className="rounded-2xl border border-[#d7c49a]/30 px-4 py-5 text-center text-sm uppercase tracking-wide"
          >
            {item}
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-3xl px-4 py-10">
        <div className="rounded-3xl bg-[#eef6ef] p-6 text-[#10231c]">
          <InquiryForm
            businessName={lead.name}
            phone={lead.phone}
            heading="Request a cut"
            submitLabel="Save demo appointment request"
            intentLabel="Service"
            intentOptions={[
              "Fade or taper",
              "Gentleman's cut",
              "Hot towel shave",
              "Beard line up",
            ]}
            fieldClassName="border-black/15 bg-white"
            buttonClassName="bg-[#10231c] text-[#d7c49a]"
            confirmClassName="border-black/10 bg-white"
          />
        </div>
      </section>

      <FooterCredit className="text-white/40" />
      <MobileCallBar
        phone={lead.phone}
        className="border-white/10 bg-[#10231c] [&_a]:bg-[#d7c49a] [&_a]:text-[#10231c]"
      />
    </div>
  );
}
