import { Cardo, Mulish } from "next/font/google";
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

const display = Cardo({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-display",
});

const body = Mulish({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

const lead = requireLead("south-lake-tailor-pasadena");

export default function SouthLakeTailorSite() {
  return (
    <div
      className={`${display.variable} ${body.variable} min-h-screen bg-[#f7f0ea] pb-24 text-[#3a2428] md:pb-0`}
      style={{ fontFamily: "var(--font-body), sans-serif" }}
    >
      <header className="border-b border-[#8b3a4a]/20">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-6">
          <p
            className="text-3xl"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            South Lake Tailor
          </p>
          <CallButton
            phone={lead.phone}
            className="bg-[#8b3a4a] text-[#f7f0ea]"
          />
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-4 py-14">
        <p className="text-sm tracking-[0.28em] uppercase">Pasadena · S Lake Ave</p>
        <h1
          className="mt-3 max-w-3xl text-5xl leading-tight"
          style={{ fontFamily: "var(--font-display), serif" }}
        >
          Bridal, evening wear, and everyday alterations.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8">
          Alters bridal and wedding gowns, bridesmaid dresses, evening wear,
          tuxedos, suits and everyday clothing. Reviewers praise tailor
          Long&apos;s eye for alterations.
        </p>
        <div className="mt-6">
          <RatingBadge lead={lead} className="bg-[#8b3a4a] text-white" />
        </div>
      </section>

      <section className="border-y border-[#8b3a4a]/15 bg-white">
        <div className="mx-auto grid max-w-5xl gap-6 px-4 py-10 md:grid-cols-3">
          {[
            "Wedding gowns",
            "Bridesmaid dresses",
            "Evening wear",
            "Tuxedos",
            "Suits",
            "Everyday clothing",
          ].map((item) => (
            <div key={item} className="text-center">
              <div className="mx-auto mb-3 h-px w-12 bg-[#8b3a4a]" />
              <h2
                className="text-2xl"
                style={{ fontFamily: "var(--font-display), serif" }}
              >
                {item}
              </h2>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-8 px-4 py-12 md:grid-cols-2">
        <div>
          <h2
            className="text-3xl"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            Shop hours
          </h2>
          <HoursList hours={lead.hours} className="mt-4" />
          <p className="mt-6">
            <MapsLink lead={lead} />
          </p>
        </div>
        <InquiryForm
          businessName={lead.name}
          phone={lead.phone}
          heading="Ask about a garment"
          submitLabel="Save demo tailor request"
          intentLabel="Garment"
          intentOptions={["Wedding or bridal", "Suit or tuxedo", "Everyday alteration", "Hours"]}
          fieldClassName="border-[#3a2428]/20 bg-white"
          buttonClassName="bg-[#8b3a4a] text-white"
          confirmClassName="border-[#8b3a4a]/20 bg-white"
        />
      </section>

      <FooterCredit className="text-[#3a2428]/55" />
      <MobileCallBar
        phone={lead.phone}
        className="border-[#8b3a4a]/20 bg-[#f7f0ea] [&_a]:bg-[#8b3a4a] [&_a]:text-white"
      />
    </div>
  );
}
