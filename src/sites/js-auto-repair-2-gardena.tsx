import { Barlow, Oswald } from "next/font/google";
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

const display = Oswald({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const body = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

const lead = requireLead("js-auto-repair-2-gardena");

export default function JsAutoRepairSite() {
  return (
    <div
      className={`${display.variable} ${body.variable} min-h-screen bg-[#1b1f24] pb-24 text-[#f3efe6] md:pb-0`}
      style={{ fontFamily: "var(--font-body), sans-serif" }}
    >
      <header className="border-b border-[#f0a202]/30">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
          <p
            className="text-xl tracking-[0.18em] uppercase"
            style={{ fontFamily: "var(--font-display), sans-serif" }}
          >
            J & S Auto Repair #2
          </p>
          <CallButton
            phone={lead.phone}
            className="bg-[#f0a202] text-[#1b1f24] hover:bg-[#ffc14d]"
          />
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#f0a20233,transparent_42%),linear-gradient(135deg,#1b1f24,#2a3138)]" />
        <svg
          className="absolute right-0 bottom-0 h-56 w-56 opacity-20"
          viewBox="0 0 200 200"
          aria-hidden="true"
        >
          <circle cx="100" cy="100" r="70" fill="none" stroke="#f0a202" strokeWidth="10" />
          <circle cx="100" cy="100" r="28" fill="#f0a202" />
          <rect x="92" y="18" width="16" height="36" fill="#f0a202" />
          <rect x="92" y="146" width="16" height="36" fill="#f0a202" />
          <rect x="18" y="92" width="36" height="16" fill="#f0a202" />
          <rect x="146" y="92" width="36" height="16" fill="#f0a202" />
        </svg>
        <div className="relative mx-auto grid max-w-6xl gap-8 px-4 py-16 md:grid-cols-[1.3fr_0.7fr] md:py-24">
          <div>
            <p className="text-sm tracking-[0.28em] text-[#f0a202] uppercase">
              Gardena diagnostics & repair
            </p>
            <h1
              className="mt-4 max-w-3xl text-5xl leading-[0.95] font-semibold uppercase md:text-7xl"
              style={{ fontFamily: "var(--font-display), sans-serif" }}
            >
              Honest work on Gardena Blvd.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[#d9d3c5]">
              J & S Auto Repair #2 is a neighborhood shop at {lead.address}.
              Reviews single out mechanic Steven for diagnostics and honest,
              knowledgeable service.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <CallButton
                phone={lead.phone}
                label={`Call ${lead.phone}`}
                className="bg-[#f0a202] text-[#1b1f24]"
              />
              <a
                href={lead.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center rounded-full border border-[#f0a202] px-5 text-sm font-semibold"
              >
                Open in Google Maps
              </a>
            </div>
          </div>
          <aside className="rounded-3xl border border-white/10 bg-black/25 p-6">
            <RatingBadge lead={lead} className="bg-[#f0a202] text-[#1b1f24]" />
            <p className="mt-5 text-sm tracking-[0.2em] text-[#f0a202] uppercase">
              Shop hours
            </p>
            <HoursList hours={lead.hours} className="mt-3 text-[#f3efe6]" />
          </aside>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-12 md:grid-cols-3">
        {[
          ["Diagnostics", "Bring the car in and talk through what you are hearing, feeling, or seeing on the dash."],
          ["Straightforward service", "Reviewers describe the work as honest and knowledgeable, with Steven named for diagnostic help."],
          ["Weekday shop hours", "Open Monday through Friday, with Saturday morning hours and Sunday closed."],
        ].map(([title, copy]) => (
          <article key={title} className="rounded-3xl bg-[#252b32] p-6">
            <h2
              className="text-2xl uppercase"
              style={{ fontFamily: "var(--font-display), sans-serif" }}
            >
              {title}
            </h2>
            <p className="mt-3 text-sm leading-7 text-[#d9d3c5]">{copy}</p>
          </article>
        ))}
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-8 md:grid-cols-2">
        <div className="rounded-3xl border border-white/10 p-6">
          <h2
            className="text-3xl uppercase"
            style={{ fontFamily: "var(--font-display), sans-serif" }}
          >
            Visit the shop
          </h2>
          <p className="mt-4">
            <MapsLink lead={lead} />
          </p>
          <p className="mt-2 text-sm text-[#d9d3c5]">{lead.neighborhood}</p>
          <div className="mt-6">
            <CallButton
              phone={lead.phone}
              className="bg-[#f0a202] text-[#1b1f24]"
            />
          </div>
        </div>
        <div className="rounded-3xl bg-[#f3efe6] p-6 text-[#1b1f24]">
          <InquiryForm
            businessName={lead.name}
            phone={lead.phone}
            heading="Request a callback"
            submitLabel="Save demo callback request"
            intentLabel="What do you need?"
            intentOptions={[
              "Diagnostics",
              "General repair question",
              "Hours and directions",
            ]}
            fieldClassName="border-[#1b1f24]/20 bg-white"
            buttonClassName="bg-[#1b1f24] text-[#f0a202]"
            confirmClassName="border-[#1b1f24]/15 bg-white"
          />
        </div>
      </section>

      <FooterCredit className="text-[#d9d3c5]/70" />
      <MobileCallBar
        phone={lead.phone}
        className="border-[#f0a202]/30 bg-[#1b1f24] text-[#1b1f24] [&_a]:bg-[#f0a202]"
      />
    </div>
  );
}
