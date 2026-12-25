import { Archivo_Black, Work_Sans } from "next/font/google";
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

const display = Archivo_Black({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
});

const body = Work_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

const lead = requireLead("lr-barber-shop-hawthorne");

export default function LrBarberShopSite() {
  return (
    <div
      className={`${display.variable} ${body.variable} min-h-screen bg-[#f3f0ea] pb-24 text-[#1a1a1a] md:pb-0`}
      style={{ fontFamily: "var(--font-body), sans-serif" }}
    >
      <div className="h-4 bg-[#c81d25]" />
      <header className="mx-auto flex max-w-5xl items-center justify-between px-4 py-6">
        <p
          className="text-2xl"
          style={{ fontFamily: "var(--font-display), sans-serif" }}
        >
          Lr Barber Shop
        </p>
        <CallButton
          phone={lead.phone}
          className="bg-[#1d3557] text-white"
        />
      </header>

      <section className="mx-auto grid max-w-5xl gap-8 px-4 md:grid-cols-[1.15fr_0.85fr]">
        <div>
          <RatingBadge lead={lead} className="bg-[#c81d25] text-white" />
          <h1
            className="mt-5 text-5xl leading-none md:text-6xl"
            style={{ fontFamily: "var(--font-display), sans-serif" }}
          >
            A clean neighborhood shop on Inglewood Ave.
          </h1>
          <p className="mt-5 text-lg leading-8">
            A reviewer says barber Daniel was gentle with a haircut-sensitive
            child. The shop is described as clean, with reasonable prices, and
            it keeps hours seven days a week.
          </p>
        </div>
        <div className="rounded-none border-4 border-[#1a1a1a] bg-white p-6">
          <h2
            className="text-2xl"
            style={{ fontFamily: "var(--font-display), sans-serif" }}
          >
            Hours
          </h2>
          <HoursList hours={lead.hours} className="mt-4" />
          <p className="mt-5">
            <MapsLink lead={lead} />
          </p>
        </div>
      </section>

      <section className="mx-auto mt-10 grid max-w-5xl gap-4 px-4 md:grid-cols-3">
        {[
          ["Gentle with kids", "Daniel was gentle with a haircut-sensitive child."],
          ["Clean shop", "Reviewers describe the shop as clean."],
          ["Open daily", "Hours run Monday through Sunday."],
        ].map(([title, copy]) => (
          <article key={title} className="bg-[#1d3557] p-6 text-white">
            <h2
              className="text-xl"
              style={{ fontFamily: "var(--font-display), sans-serif" }}
            >
              {title}
            </h2>
            <p className="mt-3 text-sm leading-7">{copy}</p>
          </article>
        ))}
      </section>

      <section className="mx-auto max-w-3xl px-4 py-12">
        <InquiryForm
          businessName={lead.name}
          phone={lead.phone}
          heading="Request a haircut"
          submitLabel="Save demo appointment request"
          intentLabel="Visit"
          intentOptions={["Adult haircut", "Child haircut", "Hours"]}
          fieldClassName="border-black/15 bg-white"
          buttonClassName="bg-[#c81d25] text-white"
          confirmClassName="border-black/10 bg-white"
        />
      </section>

      <FooterCredit className="text-[#1a1a1a]/55" />
      <MobileCallBar
        phone={lead.phone}
        className="border-black/10 bg-[#f3f0ea] [&_a]:bg-[#1d3557] [&_a]:text-white"
      />
    </div>
  );
}
