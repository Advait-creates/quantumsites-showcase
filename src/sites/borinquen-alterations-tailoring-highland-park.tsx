import { Bitter, Karla } from "next/font/google";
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

const display = Bitter({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const body = Karla({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

const lead = requireLead("borinquen-alterations-tailoring-highland-park");

export default function BorinquenSite() {
  return (
    <div
      className={`${display.variable} ${body.variable} min-h-screen bg-[#f6ead8] pb-24 text-[#3b2416] md:pb-0`}
      style={{ fontFamily: "var(--font-body), sans-serif" }}
    >
      <header className="bg-[#9a3412] text-[#f6ead8]">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-5">
          <p
            className="text-2xl md:text-3xl"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            Borinquen Alterations
          </p>
          <CallButton
            phone={lead.phone}
            className="bg-[#f6ead8] text-[#9a3412]"
          />
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-4 py-14">
        <p className="text-sm tracking-[0.22em] uppercase">
          Highland Park · Avenue 64
        </p>
        <h1
          className="mt-3 max-w-3xl text-5xl leading-tight"
          style={{ fontFamily: "var(--font-display), serif" }}
        >
          Suit, gown, and pants alterations in Highland Park.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8">
          Suit, gown and pants alterations. Reviewers mention affordable,
          well-done work, and one notes cash payment. Some reviews mention
          delays.
        </p>
        <div className="mt-6">
          <RatingBadge lead={lead} className="bg-[#9a3412] text-white" />
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-4 px-4 md:grid-cols-3">
        {[
          ["Suits", "Suit alterations are part of the shop's listed work."],
          ["Gowns", "Gown alterations are listed alongside suits and pants."],
          ["Pants", "Pants alterations for everyday clothing."],
        ].map(([title, copy]) => (
          <article key={title} className="rounded-2xl bg-white p-6">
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

      <section className="mx-auto mt-10 grid max-w-5xl gap-8 px-4 md:grid-cols-2">
        <div className="rounded-2xl bg-[#3b2416] p-6 text-[#f6ead8]">
          <h2
            className="text-3xl"
            style={{ fontFamily: "var(--font-display), serif" }}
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
          heading="Ask about an alteration"
          submitLabel="Save demo alteration request"
          intentLabel="Garment"
          intentOptions={["Suit", "Gown", "Pants", "Hours"]}
          fieldClassName="border-[#3b2416]/15 bg-white"
          buttonClassName="bg-[#9a3412] text-white"
          confirmClassName="border-[#9a3412]/20 bg-white"
        />
      </section>

      <FooterCredit className="text-[#3b2416]/55" />
      <MobileCallBar
        phone={lead.phone}
        className="border-[#9a3412]/20 bg-[#f6ead8] [&_a]:bg-[#9a3412] [&_a]:text-white"
      />
    </div>
  );
}
