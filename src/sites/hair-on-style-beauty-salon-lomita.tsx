import { Italiana, Manrope } from "next/font/google";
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

const display = Italiana({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
});

const body = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

const lead = requireLead("hair-on-style-beauty-salon-lomita");

export default function HairOnStyleSite() {
  return (
    <div
      className={`${display.variable} ${body.variable} min-h-screen bg-[#111] pb-24 text-[#f6f1e8] md:pb-0`}
      style={{ fontFamily: "var(--font-body), sans-serif" }}
    >
      <header className="mx-auto max-w-5xl px-4 py-10 text-center">
        <p className="text-xs tracking-[0.45em] text-[#d4af77] uppercase">
          Lomita · Pacific Coast Hwy
        </p>
        <h1
          className="mt-4 text-5xl md:text-7xl"
          style={{ fontFamily: "var(--font-display), serif" }}
        >
          Hair On Style
        </h1>
        <p className="mt-2 tracking-[0.3em] uppercase">Beauty Salon</p>
      </header>

      <section className="mx-auto grid max-w-5xl gap-8 px-4 md:grid-cols-2">
        <div>
          <RatingBadge lead={lead} className="bg-[#d4af77] text-[#111]" />
          <p className="mt-6 text-lg leading-8 text-white/80">
            Stylist Maria does color — root retouch and all-over color —
            highlights, cuts, and layered haircuts. Clients mention 15 years of
            trust.
          </p>
          <div className="mt-8">
            <CallButton
              phone={lead.phone}
              className="bg-[#d4af77] text-[#111]"
            />
          </div>
        </div>
        <div className="border border-[#d4af77]/40 p-6">
          <h2
            className="text-3xl"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            Salon hours
          </h2>
          <HoursList hours={lead.hours} className="mt-4" />
          <p className="mt-5">
            <MapsLink lead={lead} />
          </p>
        </div>
      </section>

      <section className="mx-auto mt-12 grid max-w-5xl gap-px bg-[#d4af77]/30 px-4 md:grid-cols-4">
        {["Root retouch", "All-over color", "Highlights", "Layered cuts"].map(
          (item) => (
            <div key={item} className="bg-[#111] px-4 py-8 text-center">
              <p
                className="text-2xl"
                style={{ fontFamily: "var(--font-display), serif" }}
              >
                {item}
              </p>
            </div>
          ),
        )}
      </section>

      <section className="mx-auto max-w-3xl px-4 py-12">
        <div className="bg-[#f6f1e8] p-6 text-[#111]">
          <InquiryForm
            businessName={lead.name}
            phone={lead.phone}
            heading="Request time with Maria"
            submitLabel="Save demo appointment request"
            intentLabel="Service"
            intentOptions={["Color", "Highlights", "Cut or layers", "Hours"]}
            fieldClassName="border-black/15 bg-white"
            buttonClassName="bg-[#111] text-[#d4af77]"
            confirmClassName="border-black/10 bg-white"
          />
        </div>
      </section>

      <FooterCredit className="text-white/40" />
      <MobileCallBar
        phone={lead.phone}
        className="border-white/10 bg-[#111] [&_a]:bg-[#d4af77] [&_a]:text-[#111]"
      />
    </div>
  );
}
