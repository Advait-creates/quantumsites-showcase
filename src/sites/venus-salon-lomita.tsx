import { Cinzel, Raleway } from "next/font/google";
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

const display = Cinzel({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const body = Raleway({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

const lead = requireLead("venus-salon-lomita");

export default function VenusSalonSite() {
  return (
    <div
      className={`${display.variable} ${body.variable} min-h-screen bg-[#fbeff4] pb-24 text-[#4a2033] md:pb-0`}
      style={{ fontFamily: "var(--font-body), sans-serif" }}
    >
      <header className="bg-[#8e2f5b] text-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-5">
          <p
            className="text-2xl tracking-[0.18em]"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            Venus Salon
          </p>
          <CallButton phone={lead.phone} className="bg-white text-[#8e2f5b]" />
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-4 py-12 text-center">
        <p className="text-sm tracking-[0.3em] uppercase">
          Beauty salon · Nail salon
        </p>
        <h1
          className="mt-4 text-5xl"
          style={{ fontFamily: "var(--font-display), serif" }}
        >
          Nails, nail art, and a friendly chair in Lomita.
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8">
          Google lists Venus as a beauty salon and nail salon. Reviewers praise
          nail service, nail art, friendly staff, and fair pricing. Technicians
          Julie and Matthew are mentioned by name.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
          <RatingBadge lead={lead} className="bg-[#8e2f5b] text-white" />
          {lead.social ? <SocialLink url={lead.social} /> : null}
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-4 px-4 md:grid-cols-3">
        {["Nail service", "Nail art", "Friendly staff"].map((item) => (
          <div
            key={item}
            className="rounded-[2rem] bg-white px-5 py-10 text-center shadow-sm"
          >
            <p
              className="text-2xl"
              style={{ fontFamily: "var(--font-display), serif" }}
            >
              {item}
            </p>
          </div>
        ))}
      </section>

      <section className="mx-auto mt-10 grid max-w-5xl gap-8 px-4 md:grid-cols-2">
        <div className="rounded-[2rem] bg-[#4a2033] p-6 text-[#fbeff4]">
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
        <div className="rounded-[2rem] bg-white p-6">
          <InquiryForm
            businessName={lead.name}
            phone={lead.phone}
            heading="Request a nail visit"
            submitLabel="Save demo appointment request"
            intentLabel="Service"
            intentOptions={["Nail service", "Nail art", "Hours"]}
            fieldClassName="border-[#4a2033]/15 bg-[#fbeff4]"
            buttonClassName="bg-[#8e2f5b] text-white"
            confirmClassName="border-[#8e2f5b]/20 bg-[#fbeff4]"
          />
        </div>
      </section>

      <FooterCredit className="text-[#4a2033]/55" />
      <MobileCallBar
        phone={lead.phone}
        className="border-[#8e2f5b]/20 bg-[#fbeff4] [&_a]:bg-[#8e2f5b] [&_a]:text-white"
      />
    </div>
  );
}
