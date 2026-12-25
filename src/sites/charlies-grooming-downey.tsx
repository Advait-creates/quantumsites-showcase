import { Baloo_2, Nunito } from "next/font/google";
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

const display = Baloo_2({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const body = Nunito({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-body",
});

const lead = requireLead("charlies-grooming-downey");

export default function CharliesGroomingSite() {
  return (
    <div
      className={`${display.variable} ${body.variable} min-h-screen bg-[#fff5ee] pb-24 text-[#3d2a24] md:pb-0`}
      style={{ fontFamily: "var(--font-body), sans-serif" }}
    >
      <header className="mx-auto flex max-w-5xl items-center justify-between px-4 py-6">
        <p
          className="text-3xl"
          style={{ fontFamily: "var(--font-display), sans-serif" }}
        >
          Charlie&apos;s Grooming
        </p>
        <CallButton
          phone={lead.phone}
          className="bg-[#e06b4f] text-white"
        />
      </header>

      <section className="mx-auto max-w-5xl px-4">
        <div className="rounded-[2.5rem] bg-[#2f6f6a] p-8 text-white md:p-12">
          <RatingBadge lead={lead} className="bg-[#f3c9a8] text-[#3d2a24]" />
          <h1
            className="mt-5 max-w-3xl text-5xl leading-tight"
            style={{ fontFamily: "var(--font-display), sans-serif" }}
          >
            Dog and cat grooming, plus daycare, on Downey Ave.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-white/85">
            Dog and cat grooming: haircuts, flea baths, nail trimming, teeth
            brushing and de-shedding. Daycare also available. Walk-ins and
            appointments.
          </p>
          {lead.social ? (
            <div className="mt-5">
              <SocialLink url={lead.social} className="text-[#f3c9a8]" />
            </div>
          ) : null}
        </div>
      </section>

      <section className="mx-auto mt-10 grid max-w-5xl gap-3 px-4 md:grid-cols-3">
        {[
          "Haircuts",
          "Flea baths",
          "Nail trimming",
          "Teeth brushing",
          "De-shedding",
          "Daycare",
        ].map((item) => (
          <div
            key={item}
            className="rounded-2xl bg-white px-5 py-6 text-center shadow-sm"
          >
            {item}
          </div>
        ))}
      </section>

      <section className="mx-auto mt-10 grid max-w-5xl gap-8 px-4 md:grid-cols-2">
        <div>
          <h2
            className="text-3xl"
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
          heading="Ask about a visit"
          submitLabel="Save demo grooming request"
          intentLabel="Visit"
          intentOptions={["Grooming", "Daycare", "Walk-in question", "Hours"]}
          fieldClassName="border-[#3d2a24]/15 bg-white"
          buttonClassName="bg-[#e06b4f] text-white"
          confirmClassName="border-[#e06b4f]/20 bg-white"
        />
      </section>

      <FooterCredit className="text-[#3d2a24]/55" />
      <MobileCallBar
        phone={lead.phone}
        className="border-[#3d2a24]/10 bg-[#fff5ee] [&_a]:bg-[#e06b4f] [&_a]:text-white"
      />
    </div>
  );
}
