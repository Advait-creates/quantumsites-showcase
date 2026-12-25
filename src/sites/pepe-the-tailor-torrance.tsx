import { Libre_Baskerville, Source_Sans_3 } from "next/font/google";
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

const display = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-display",
});

const body = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-body",
});

const lead = requireLead("pepe-the-tailor-torrance");

export default function PepeTailorSite() {
  return (
    <div
      className={`${display.variable} ${body.variable} min-h-screen bg-[#f3eadb] pb-24 text-[#2c1810] md:pb-0`}
      style={{ fontFamily: "var(--font-body), sans-serif" }}
    >
      <header className="bg-[#6b1d2a] text-[#f3eadb]">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-5">
          <p
            className="text-2xl"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            Pepe the Tailor
          </p>
          <CallButton
            phone={lead.phone}
            className="bg-[#f3eadb] text-[#6b1d2a]"
          />
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-4 py-14">
        <p className="text-sm tracking-[0.25em] uppercase">Torrance Blvd</p>
        <h1
          className="mt-3 max-w-3xl text-5xl leading-tight"
          style={{ fontFamily: "var(--font-display), serif" }}
        >
          Tailoring, hemming, and purse repairs in Torrance.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8">
          Long-time customers praise the owner&apos;s skill. The shop handles
          tailoring and alterations, including hemming and purse repairs.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <RatingBadge lead={lead} className="bg-[#6b1d2a] text-[#f3eadb]" />
          {lead.social ? <SocialLink url={lead.social} /> : null}
        </div>
      </section>

      <section className="border-y border-[#6b1d2a]/20 bg-[#fff8ee]">
        <div className="mx-auto grid max-w-5xl gap-8 px-4 py-10 md:grid-cols-3">
          {["Tailoring", "Alterations & hemming", "Purse repairs"].map(
            (item) => (
              <div key={item} className="text-center">
                <div className="mx-auto mb-3 h-10 w-10 rounded-full border border-[#6b1d2a]" />
                <h2
                  className="text-2xl"
                  style={{ fontFamily: "var(--font-display), serif" }}
                >
                  {item}
                </h2>
              </div>
            ),
          )}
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
          intentLabel="Service"
          intentOptions={["Hemming", "Alteration", "Purse repair", "Hours"]}
          fieldClassName="border-[#2c1810]/20 bg-white"
          buttonClassName="bg-[#6b1d2a] text-[#f3eadb]"
          confirmClassName="border-[#6b1d2a]/20 bg-white"
        />
      </section>

      <FooterCredit className="text-[#2c1810]/55" />
      <MobileCallBar
        phone={lead.phone}
        className="border-[#6b1d2a]/20 bg-[#f3eadb] [&_a]:bg-[#6b1d2a] [&_a]:text-[#f3eadb]"
      />
    </div>
  );
}
