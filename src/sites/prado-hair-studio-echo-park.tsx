import { Crimson_Pro, Instrument_Sans } from "next/font/google";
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

const display = Crimson_Pro({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const body = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

const lead = requireLead("prado-hair-studio-echo-park");

export default function PradoHairStudioSite() {
  return (
    <div
      className={`${display.variable} ${body.variable} min-h-screen bg-[#f4efe6] pb-24 text-[#2a241c] md:pb-0`}
      style={{ fontFamily: "var(--font-body), sans-serif" }}
    >
      <header className="mx-auto max-w-5xl px-4 py-10">
        <p className="text-xs tracking-[0.4em] text-[#9a5b32] uppercase">
          Echo Park · Sunset Blvd
        </p>
        <h1
          className="mt-3 text-5xl md:text-7xl"
          style={{ fontFamily: "var(--font-display), serif" }}
        >
          Prado Hair Studio
        </h1>
      </header>

      <section className="mx-auto grid max-w-5xl gap-8 px-4 md:grid-cols-2">
        <div>
          <RatingBadge lead={lead} className="bg-[#9a5b32] text-white" />
          <p className="mt-6 text-lg leading-8">
            Stylist Carlos is praised for color and cuts, including curly hair,
            and for listening to clients. Warm, welcoming studio.
          </p>
          <div className="mt-8">
            <CallButton
              phone={lead.phone}
              className="bg-[#2a241c] text-[#f4efe6]"
            />
          </div>
        </div>
        <div className="border border-[#9a5b32]/30 bg-white p-6">
          <h2
            className="text-3xl"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            Studio hours
          </h2>
          <HoursList hours={lead.hours} className="mt-4" />
          <p className="mt-5">
            <MapsLink lead={lead} />
          </p>
        </div>
      </section>

      <section className="mx-auto mt-12 grid max-w-5xl gap-px bg-[#9a5b32]/20 px-4 md:grid-cols-3">
        {["Color", "Cuts", "Curly hair"].map((item) => (
          <div key={item} className="bg-[#f4efe6] px-4 py-8 text-center">
            <p
              className="text-3xl"
              style={{ fontFamily: "var(--font-display), serif" }}
            >
              {item}
            </p>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-3xl px-4 py-12">
        <InquiryForm
          businessName={lead.name}
          phone={lead.phone}
          heading="Request time with Carlos"
          submitLabel="Save demo appointment request"
          intentLabel="Service"
          intentOptions={["Color", "Cut", "Curly hair", "Hours"]}
          fieldClassName="border-[#2a241c]/15 bg-white"
          buttonClassName="bg-[#9a5b32] text-white"
          confirmClassName="border-[#9a5b32]/20 bg-white"
        />
      </section>

      <FooterCredit className="text-[#2a241c]/55" />
      <MobileCallBar
        phone={lead.phone}
        className="border-[#2a241c]/10 bg-[#f4efe6] [&_a]:bg-[#9a5b32] [&_a]:text-white"
      />
    </div>
  );
}
