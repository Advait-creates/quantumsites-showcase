import { IBM_Plex_Sans, Space_Grotesk } from "next/font/google";
import { InquiryForm } from "@/components/sites/InquiryForm";
import {
  CallButton,
  FooterCredit,
  HoursList,
  MapsLink,
  MobileCallBar,
  RatingBadge,
} from "@/components/sites/SiteChrome";
import { requireLead } from "@/data/leads";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const body = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
});

const lead = requireLead("lomita-lock-and-key-lomita");

export default function LomitaLockSite() {
  return (
    <div
      className={`${display.variable} ${body.variable} min-h-screen bg-[#111418] pb-24 text-[#e8edf2] md:pb-0`}
      style={{ fontFamily: "var(--font-body), sans-serif" }}
    >
      <header className="border-b border-[#c6a15b]/30">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5">
          <div className="flex items-center gap-3">
            <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden="true">
              <rect x="6" y="14" width="20" height="14" rx="2" fill="#c6a15b" />
              <path
                d="M10 14V10a6 6 0 0 1 12 0v4"
                fill="none"
                stroke="#c6a15b"
                strokeWidth="2.5"
              />
            </svg>
            <p
              className="text-lg font-semibold"
              style={{ fontFamily: "var(--font-display), sans-serif" }}
            >
              Lomita Lock and Key
            </p>
          </div>
          <CallButton
            phone={lead.phone}
            className="bg-[#c6a15b] text-[#111418]"
          />
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-2">
        <div>
          <p className="text-sm tracking-[0.28em] text-[#c6a15b] uppercase">
            Family owned · South Bay
          </p>
          <h1
            className="mt-4 text-5xl leading-tight font-semibold md:text-6xl"
            style={{ fontFamily: "var(--font-display), sans-serif" }}
          >
            Keys, fobs, and a locksmith that still answers locally.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-white/75">
            Family owned and operated locksmith serving the South Bay, including
            mobile service to homes and businesses. Reviews mention key fob
            reprogramming and car keys.
          </p>
          <div className="mt-6">
            <RatingBadge lead={lead} className="bg-[#c6a15b] text-[#111418]" />
          </div>
        </div>
        <div className="rounded-3xl bg-[#1b2128] p-6">
          <h2
            className="text-2xl"
            style={{ fontFamily: "var(--font-display), sans-serif" }}
          >
            Counter hours
          </h2>
          <HoursList hours={lead.hours} className="mt-4" />
          <p className="mt-6 text-sm">
            <MapsLink lead={lead} />
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-4 px-4 pb-12 md:grid-cols-3">
        {[
          ["Home & business", "Mobile service to homes and businesses in the South Bay."],
          ["Car keys", "Reviews mention car keys and key fob reprogramming."],
          ["Family shop", "Family owned and operated, based on Lomita Blvd."],
        ].map(([title, copy]) => (
          <article key={title} className="rounded-2xl border border-white/10 p-5">
            <h2
              className="text-xl"
              style={{ fontFamily: "var(--font-display), sans-serif" }}
            >
              {title}
            </h2>
            <p className="mt-2 text-sm leading-7 text-white/70">{copy}</p>
          </article>
        ))}
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-12">
        <div className="rounded-3xl bg-[#e8edf2] p-6 text-[#111418]">
          <InquiryForm
            businessName={lead.name}
            phone={lead.phone}
            heading="Request locksmith help"
            submitLabel="Save demo service request"
            intentLabel="Need"
            intentOptions={[
              "Car key or fob",
              "Home or business lock",
              "Hours and directions",
            ]}
            fieldClassName="border-black/15 bg-white"
            buttonClassName="bg-[#111418] text-[#c6a15b]"
            confirmClassName="border-black/10 bg-white"
          />
        </div>
      </section>

      <FooterCredit className="text-white/40" />
      <MobileCallBar
        phone={lead.phone}
        className="border-white/10 bg-[#111418] [&_a]:bg-[#c6a15b] [&_a]:text-[#111418]"
      />
    </div>
  );
}
