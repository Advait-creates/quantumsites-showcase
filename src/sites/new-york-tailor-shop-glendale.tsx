import { Anton, Inter } from "next/font/google";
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

const display = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
});

const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

const lead = requireLead("new-york-tailor-shop-glendale");

export default function NewYorkTailorSite() {
  return (
    <div
      className={`${display.variable} ${body.variable} min-h-screen bg-[#f4f4f2] pb-24 text-[#111] md:pb-0`}
      style={{ fontFamily: "var(--font-body), sans-serif" }}
    >
      <header className="border-b-4 border-[#111]">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-5">
          <p
            className="text-4xl uppercase"
            style={{ fontFamily: "var(--font-display), sans-serif" }}
          >
            New York Tailor Shop
          </p>
          <CallButton phone={lead.phone} className="bg-[#111] text-white" />
        </div>
      </header>

      <section className="mx-auto grid max-w-5xl gap-8 px-4 py-14 md:grid-cols-2">
        <div>
          <p className="text-sm font-semibold tracking-[0.22em] uppercase">
            Glendale · E Broadway
          </p>
          <h1
            className="mt-3 text-5xl leading-none uppercase md:text-6xl"
            style={{ fontFamily: "var(--font-display), sans-serif" }}
          >
            Tailoring, gown hemming, and last-minute fixes.
          </h1>
          <p className="mt-5 text-lg leading-8">
            Tailoring and alterations, including gown hemming and last-minute
            outfit fixes. Reviewers mention good prices. Some reviews mention
            pickup timing issues.
          </p>
          <div className="mt-6">
            <RatingBadge lead={lead} className="bg-[#111] text-white" />
          </div>
        </div>
        <div className="bg-[#111] p-6 text-white">
          <h2
            className="text-3xl uppercase"
            style={{ fontFamily: "var(--font-display), sans-serif" }}
          >
            Shop hours
          </h2>
          <HoursList hours={lead.hours} className="mt-4" />
          <p className="mt-5">
            <MapsLink lead={lead} />
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-3 px-4 md:grid-cols-3">
        {["Tailoring", "Gown hemming", "Last-minute outfit fixes"].map((item) => (
          <div
            key={item}
            className="border-2 border-[#111] px-4 py-8 text-center uppercase"
            style={{ fontFamily: "var(--font-display), sans-serif" }}
          >
            {item}
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-3xl px-4 py-12">
        <InquiryForm
          businessName={lead.name}
          phone={lead.phone}
          heading="Ask the tailor"
          submitLabel="Save demo tailor request"
          intentLabel="Need"
          intentOptions={["Gown hemming", "Alteration", "Last-minute fix", "Hours"]}
          fieldClassName="border-[#111]/20 bg-white"
          buttonClassName="bg-[#111] text-white"
          confirmClassName="border-[#111]/15 bg-white"
        />
      </section>

      <FooterCredit className="text-[#111]/55" />
      <MobileCallBar
        phone={lead.phone}
        className="border-[#111]/10 bg-[#f4f4f2] [&_a]:bg-[#111] [&_a]:text-white"
      />
    </div>
  );
}
