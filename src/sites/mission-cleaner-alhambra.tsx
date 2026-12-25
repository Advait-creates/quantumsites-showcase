import { Libre_Caslon_Text, Figtree } from "next/font/google";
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

const display = Libre_Caslon_Text({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-display",
});

const body = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

const lead = requireLead("mission-cleaner-alhambra");

export default function MissionCleanerSite() {
  return (
    <div
      className={`${display.variable} ${body.variable} min-h-screen bg-[#f4f7f4] pb-24 text-[#1d332c] md:pb-0`}
      style={{ fontFamily: "var(--font-body), sans-serif" }}
    >
      <header className="border-b border-[#1d332c]/10 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-5">
          <p
            className="text-3xl"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            Mission Cleaner
          </p>
          <CallButton
            phone={lead.phone}
            className="bg-[#2f6f5e] text-white"
          />
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-4 py-14">
        <p className="text-sm tracking-[0.24em] text-[#2f6f5e] uppercase">
          Alhambra · Garfield Ave
        </p>
        <h1
          className="mt-3 max-w-3xl text-5xl leading-tight"
          style={{ fontFamily: "var(--font-display), serif" }}
        >
          Dry cleaning, laundry, and tailoring with Alhambra pickup.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8">
          Dry cleaning, laundry and tailoring, plus leather/suede cleaning and
          wedding dress preservation. Offers pickup and delivery in Alhambra.
        </p>
        <div className="mt-6">
          <RatingBadge lead={lead} className="bg-[#1d332c] text-white" />
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-3 px-4 md:grid-cols-3">
        {[
          "Dry cleaning",
          "Laundry",
          "Tailoring",
          "Leather & suede",
          "Wedding dress preservation",
          "Pickup & delivery in Alhambra",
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
        <div className="rounded-2xl bg-[#1d332c] p-6 text-white">
          <h2
            className="text-3xl"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            Counter hours
          </h2>
          <HoursList hours={lead.hours} className="mt-4" />
          <p className="mt-5">
            <MapsLink lead={lead} />
          </p>
        </div>
        <InquiryForm
          businessName={lead.name}
          phone={lead.phone}
          heading="Ask about garment care"
          submitLabel="Save demo cleaner request"
          intentLabel="Service"
          intentOptions={[
            "Dry cleaning",
            "Tailoring",
            "Pickup and delivery",
            "Hours",
          ]}
          fieldClassName="border-[#1d332c]/15 bg-white"
          buttonClassName="bg-[#2f6f5e] text-white"
          confirmClassName="border-[#2f6f5e]/20 bg-white"
        />
      </section>

      <FooterCredit className="mt-8 text-[#1d332c]/55" />
      <MobileCallBar
        phone={lead.phone}
        className="border-[#1d332c]/10 bg-[#f4f7f4] [&_a]:bg-[#2f6f5e] [&_a]:text-white"
      />
    </div>
  );
}
