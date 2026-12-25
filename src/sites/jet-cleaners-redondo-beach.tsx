import { Barlow_Condensed, Barlow } from "next/font/google";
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

const display = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const body = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

const lead = requireLead("jet-cleaners-redondo-beach");

export default function JetCleanersSite() {
  return (
    <div
      className={`${display.variable} ${body.variable} min-h-screen bg-[#f3f6f8] pb-24 text-[#102033] md:pb-0`}
      style={{ fontFamily: "var(--font-body), sans-serif" }}
    >
      <div className="h-3 bg-[repeating-linear-gradient(90deg,#102033_0_28px,#f0a202_28px_40px,#d9e2ea_40px_68px)]" />
      <header className="mx-auto flex max-w-5xl items-center justify-between px-4 py-6">
        <p
          className="text-4xl tracking-wide uppercase"
          style={{ fontFamily: "var(--font-display), sans-serif" }}
        >
          Jet Cleaners
        </p>
        <CallButton
          phone={lead.phone}
          className="bg-[#102033] text-white"
        />
      </header>

      <section className="mx-auto max-w-5xl px-4 pb-10">
        <p className="text-sm font-semibold tracking-[0.22em] text-[#c05621] uppercase">
          Redondo Beach · Aviation Blvd
        </p>
        <h1
          className="mt-3 max-w-3xl text-5xl leading-none uppercase md:text-6xl"
          style={{ fontFamily: "var(--font-display), sans-serif" }}
        >
          Eco-friendly dry cleaning and alterations, turned around promptly.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8">
          Dry cleaner and alteration shop. Described as eco-friendly with strong
          stain removal and alterations, prompt turnaround and reasonable
          prices.
        </p>
        <div className="mt-6">
          <RatingBadge lead={lead} className="bg-[#102033] text-white" />
        </div>
      </section>

      <section className="bg-[#102033] py-10 text-white">
        <div className="mx-auto grid max-w-5xl gap-6 px-4 md:grid-cols-3">
          {[
            ["Stain removal", "Described as having strong stain removal."],
            ["Alterations", "The shop is a dry cleaner and alteration shop."],
            ["Prompt turnaround", "Review notes mention prompt turnaround."],
          ].map(([title, copy]) => (
            <article key={title}>
              <h2
                className="text-3xl uppercase text-[#f0a202]"
                style={{ fontFamily: "var(--font-display), sans-serif" }}
              >
                {title}
              </h2>
              <p className="mt-2 text-sm leading-7">{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-10 grid max-w-5xl gap-8 px-4 md:grid-cols-2">
        <div className="rounded-sm border-2 border-[#102033] bg-white p-6">
          <h2
            className="text-3xl uppercase"
            style={{ fontFamily: "var(--font-display), sans-serif" }}
          >
            Hours
          </h2>
          <HoursList hours={lead.hours} className="mt-4" />
          <p className="mt-5">
            <MapsLink lead={lead} />
          </p>
        </div>
        <InquiryForm
          businessName={lead.name}
          phone={lead.phone}
          heading="Ask Jet Cleaners"
          submitLabel="Save demo cleaning request"
          intentLabel="Need"
          intentOptions={["Dry cleaning", "Alteration", "Stain removal", "Hours"]}
          fieldClassName="border-[#102033]/15 bg-white"
          buttonClassName="bg-[#102033] text-[#f0a202]"
          confirmClassName="border-[#102033]/15 bg-white"
        />
      </section>

      <FooterCredit className="text-[#102033]/55" />
      <MobileCallBar
        phone={lead.phone}
        className="border-[#102033]/10 bg-[#f3f6f8] [&_a]:bg-[#102033] [&_a]:text-white"
      />
    </div>
  );
}
