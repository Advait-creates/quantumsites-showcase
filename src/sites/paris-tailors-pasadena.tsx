import { Marcellus, Questrial } from "next/font/google";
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

const display = Marcellus({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
});

const body = Questrial({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-body",
});

const lead = requireLead("paris-tailors-pasadena");

export default function ParisTailorsSite() {
  return (
    <div
      className={`${display.variable} ${body.variable} min-h-screen bg-[#f3f1ec] pb-24 text-[#1f2a44] md:pb-0`}
      style={{ fontFamily: "var(--font-body), sans-serif" }}
    >
      <header className="bg-[#1f2a44] text-[#f3f1ec]">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-5">
          <p
            className="text-3xl tracking-wide"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            Paris Tailors
          </p>
          <CallButton
            phone={lead.phone}
            className="bg-[#c9b48a] text-[#1f2a44]"
          />
        </div>
      </header>

      <section className="mx-auto grid max-w-5xl gap-10 px-4 py-14 md:grid-cols-2">
        <div>
          <p className="text-sm tracking-[0.24em] uppercase">Pasadena · Foothill Blvd</p>
          <h1
            className="mt-3 text-5xl leading-tight"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            Hemming, taking in or out, and custom sewing.
          </h1>
          <p className="mt-5 text-lg leading-8">
            Hemming, taking in/out, sweater repairs and custom sewing. Reviewers
            describe the tailor as polite and competent, with reasonable prices
            and room to try on clothes.
          </p>
          <div className="mt-6">
            <RatingBadge lead={lead} className="bg-[#1f2a44] text-[#f3f1ec]" />
          </div>
        </div>
        <div className="border border-[#1f2a44]/20 bg-white p-6">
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
      </section>

      <section className="mx-auto grid max-w-5xl gap-4 px-4 md:grid-cols-4">
        {["Hemming", "Take in / let out", "Sweater repairs", "Custom sewing"].map(
          (item) => (
            <div
              key={item}
              className="border border-[#1f2a44]/15 px-4 py-8 text-center"
              style={{ fontFamily: "var(--font-display), serif" }}
            >
              {item}
            </div>
          ),
        )}
      </section>

      <section className="mx-auto max-w-3xl px-4 py-12">
        <InquiryForm
          businessName={lead.name}
          phone={lead.phone}
          heading="Ask about a fitting"
          submitLabel="Save demo tailor request"
          intentLabel="Service"
          intentOptions={["Hemming", "Take in or out", "Sweater repair", "Hours"]}
          fieldClassName="border-[#1f2a44]/20 bg-white"
          buttonClassName="bg-[#1f2a44] text-[#f3f1ec]"
          confirmClassName="border-[#1f2a44]/15 bg-white"
        />
      </section>

      <FooterCredit className="text-[#1f2a44]/55" />
      <MobileCallBar
        phone={lead.phone}
        className="border-[#1f2a44]/10 bg-[#f3f1ec] [&_a]:bg-[#1f2a44] [&_a]:text-[#f3f1ec]"
      />
    </div>
  );
}
