import { DM_Serif_Display, Albert_Sans } from "next/font/google";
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

const display = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
});

const body = Albert_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

const lead = requireLead("towers-cleaners-san-gabriel");

export default function TowersCleanersSite() {
  return (
    <div
      className={`${display.variable} ${body.variable} min-h-screen bg-[#eef3f8] pb-24 text-[#16324f] md:pb-0`}
      style={{ fontFamily: "var(--font-body), sans-serif" }}
    >
      <header className="bg-[#16324f] text-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-5">
          <p
            className="text-3xl"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            Towers Cleaners
          </p>
          <CallButton phone={lead.phone} className="bg-[#f0c36a] text-[#16324f]" />
        </div>
      </header>

      <section className="mx-auto grid max-w-5xl gap-8 px-4 py-14 md:grid-cols-2">
        <div>
          <p className="text-sm tracking-[0.22em] uppercase">San Gabriel</p>
          <h1
            className="mt-3 text-5xl leading-tight"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            Dry cleaning and tailoring on San Marino Ave.
          </h1>
          <p className="mt-5 text-lg leading-8">
            Dry cleaning and tailoring. Reviewers mention fast, affordable
            service, next-day jeans fitting, and friendly staff.
          </p>
          <div className="mt-6">
            <RatingBadge lead={lead} className="bg-[#16324f] text-white" />
          </div>
        </div>
        <div className="rounded-sm border-4 border-[#16324f] bg-white p-6">
          <h2
            className="text-3xl"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            Shop hours
          </h2>
          <HoursList hours={lead.hours} className="mt-4" />
          <p className="mt-5">
            <MapsLink lead={lead} />
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-4 px-4 md:grid-cols-3">
        {[
          ["Dry cleaning", "Dry cleaning is the core counter service."],
          ["Tailoring", "The shop also offers tailoring, including jeans fitting."],
          ["Friendly counter", "Reviewers mention friendly staff and fast service."],
        ].map(([title, copy]) => (
          <article key={title} className="bg-white p-6">
            <h2
              className="text-2xl"
              style={{ fontFamily: "var(--font-display), serif" }}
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
          heading="Ask the cleaners"
          submitLabel="Save demo cleaning request"
          intentLabel="Need"
          intentOptions={["Dry cleaning", "Tailoring", "Hours"]}
          fieldClassName="border-[#16324f]/15 bg-white"
          buttonClassName="bg-[#16324f] text-white"
          confirmClassName="border-[#16324f]/15 bg-white"
        />
      </section>

      <FooterCredit className="text-[#16324f]/55" />
      <MobileCallBar
        phone={lead.phone}
        className="border-[#16324f]/10 bg-[#eef3f8] [&_a]:bg-[#16324f] [&_a]:text-white"
      />
    </div>
  );
}
