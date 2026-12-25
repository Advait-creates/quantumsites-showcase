import { Cormorant_Garamond, Karla } from "next/font/google";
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

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const body = Karla({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
});

const lead = requireLead("lannies-alterations-lomita");

export default function LanniesSite() {
  return (
    <div
      className={`${display.variable} ${body.variable} min-h-screen bg-[#f8efe8] pb-24 text-[#3b2a2f] md:pb-0`}
      style={{ fontFamily: "var(--font-body), sans-serif" }}
    >
      <header className="px-4 py-10 text-center">
        <p className="text-xs tracking-[0.4em] uppercase">Lomita alterations</p>
        <h1
          className="mt-3 text-6xl italic md:text-7xl"
          style={{ fontFamily: "var(--font-display), serif" }}
        >
          Lannie&apos;s
        </h1>
        <div className="mx-auto mt-4 h-px w-24 bg-[#b76e79]" />
      </header>

      <section className="mx-auto max-w-3xl px-4 text-center">
        <RatingBadge
          lead={lead}
          className="bg-white text-[#3b2a2f] shadow-sm"
        />
        <p className="mt-6 text-lg leading-8">
          Clothing alterations with a small, careful practice. Reviewers say
          Lannie&apos;s prices are reasonable, turnaround is fast, and she copied
          a shirt for a customer who had no pattern.
        </p>
        <div className="mt-8">
          <CallButton
            phone={lead.phone}
            className="bg-[#3b2a2f] text-[#f8efe8]"
          />
        </div>
      </section>

      <section className="mx-auto mt-12 grid max-w-5xl gap-6 px-4 md:grid-cols-3">
        {[
          ["Alterations", "Clothing alterations for everyday garments."],
          ["Pattern copy", "A reviewer had a shirt copied when they had no pattern."],
          ["Limited days", "Open Monday, Wednesday, and Friday only."],
        ].map(([title, copy]) => (
          <article
            key={title}
            className="rounded-[1.5rem] bg-white/80 p-6 text-center shadow-sm"
          >
            <h2
              className="text-3xl"
              style={{ fontFamily: "var(--font-display), serif" }}
            >
              {title}
            </h2>
            <p className="mt-3 text-sm leading-7">{copy}</p>
          </article>
        ))}
      </section>

      <section className="mx-auto mt-12 grid max-w-5xl gap-8 px-4 md:grid-cols-2">
        <div className="rounded-[1.5rem] border border-[#b76e79]/30 p-6">
          <h2
            className="text-3xl"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            Hours & studio
          </h2>
          <HoursList hours={lead.hours} className="mt-4" />
          <p className="mt-5">
            <MapsLink lead={lead} />
          </p>
        </div>
        <div className="rounded-[1.5rem] bg-white p-6">
          <InquiryForm
            businessName={lead.name}
            phone={lead.phone}
            heading="Ask about an alteration"
            submitLabel="Save demo alteration request"
            intentLabel="Garment need"
            intentOptions={[
              "Alteration question",
              "Turnaround question",
              "Hours",
            ]}
            fieldClassName="border-[#3b2a2f]/15 bg-[#f8efe8]"
            buttonClassName="bg-[#b76e79] text-white"
            confirmClassName="border-[#b76e79]/30 bg-[#f8efe8]"
          />
        </div>
      </section>

      <FooterCredit className="text-[#3b2a2f]/55" />
      <MobileCallBar
        phone={lead.phone}
        className="border-[#b76e79]/20 bg-[#f8efe8] [&_a]:bg-[#3b2a2f] [&_a]:text-[#f8efe8]"
      />
    </div>
  );
}
