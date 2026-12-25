import { Teko, Hind } from "next/font/google";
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

const display = Teko({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const body = Hind({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

const lead = requireLead("a-and-r-auto-repair-burbank");

export default function AandRAutoSite() {
  return (
    <div
      className={`${display.variable} ${body.variable} min-h-screen bg-[#1a1210] pb-24 text-[#f6efe8] md:pb-0`}
      style={{ fontFamily: "var(--font-body), sans-serif" }}
    >
      <header className="border-b border-[#d6452d]/40">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <p
            className="text-4xl uppercase"
            style={{ fontFamily: "var(--font-display), sans-serif" }}
          >
            A & R Auto Repair
          </p>
          <CallButton
            phone={lead.phone}
            className="bg-[#d6452d] text-white"
          />
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-16 md:grid-cols-2">
        <div>
          <p className="text-sm tracking-[0.28em] text-[#d6452d] uppercase">
            Burbank brake shop · Glenoaks Blvd
          </p>
          <h1
            className="mt-4 text-6xl leading-none uppercase md:text-7xl"
            style={{ fontFamily: "var(--font-display), sans-serif" }}
          >
            Honest brake work from a shop customers keep returning to.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-[#f6efe8]/80">
            Google category: brake shop. Mechanic Harry is repeatedly praised as
            honest and hard-working, with customers returning for 20+ years.
          </p>
          <div className="mt-6">
            <RatingBadge lead={lead} className="bg-[#d6452d] text-white" />
          </div>
        </div>
        <aside className="rounded-3xl border border-white/10 bg-black/25 p-6">
          <h2
            className="text-3xl uppercase"
            style={{ fontFamily: "var(--font-display), sans-serif" }}
          >
            Shop hours
          </h2>
          <HoursList hours={lead.hours} className="mt-3" />
          <p className="mt-6">
            <MapsLink lead={lead} />
          </p>
        </aside>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-4 pb-12 md:grid-cols-3">
        {[
          ["Brake shop", "Google lists the business as a brake shop."],
          ["Harry", "Mechanic Harry is praised as honest and hard-working."],
          ["Long-time customers", "Customers returning for 20+ years are mentioned in notes."],
        ].map(([title, copy]) => (
          <article key={title} className="rounded-3xl bg-[#2a1c18] p-6">
            <h2
              className="text-3xl uppercase"
              style={{ fontFamily: "var(--font-display), sans-serif" }}
            >
              {title}
            </h2>
            <p className="mt-3 text-sm leading-7 text-[#f6efe8]/75">{copy}</p>
          </article>
        ))}
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-12">
        <div className="rounded-3xl bg-[#f6efe8] p-6 text-[#1a1210]">
          <InquiryForm
            businessName={lead.name}
            phone={lead.phone}
            heading="Request a callback"
            submitLabel="Save demo callback request"
            intentLabel="Need"
            intentOptions={["Brake work", "General repair question", "Hours"]}
            fieldClassName="border-[#1a1210]/20 bg-white"
            buttonClassName="bg-[#1a1210] text-[#d6452d]"
            confirmClassName="border-[#1a1210]/15 bg-white"
          />
        </div>
      </section>

      <FooterCredit className="text-[#f6efe8]/50" />
      <MobileCallBar
        phone={lead.phone}
        className="border-[#d6452d]/30 bg-[#1a1210] [&_a]:bg-[#d6452d] [&_a]:text-white"
      />
    </div>
  );
}
