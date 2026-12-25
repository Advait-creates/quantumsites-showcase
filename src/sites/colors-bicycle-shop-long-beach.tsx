import { Archivo, Rubik } from "next/font/google";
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

const display = Archivo({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-display",
});

const body = Rubik({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

const lead = requireLead("colors-bicycle-shop-long-beach");

export default function ColorsBicycleSite() {
  return (
    <div
      className={`${display.variable} ${body.variable} min-h-screen bg-[#fff4d6] pb-24 text-[#1a1a1a] md:pb-0`}
      style={{ fontFamily: "var(--font-body), sans-serif" }}
    >
      <header className="bg-[#0f766e] text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <p
            className="text-3xl font-bold"
            style={{ fontFamily: "var(--font-display), sans-serif" }}
          >
            Colors Bicycle Shop
          </p>
          <CallButton phone={lead.phone} className="bg-[#f97316] text-white" />
        </div>
      </header>

      <section className="relative overflow-hidden bg-[#134e4a] text-white">
        <svg
          className="absolute right-4 bottom-0 h-40 w-40 opacity-30"
          viewBox="0 0 120 120"
          aria-hidden="true"
        >
          <circle cx="32" cy="78" r="22" fill="none" stroke="#fde68a" strokeWidth="6" />
          <circle cx="88" cy="78" r="22" fill="none" stroke="#fde68a" strokeWidth="6" />
          <path d="M32 78 L58 40 H82 L88 78" fill="none" stroke="#fde68a" strokeWidth="6" />
          <path d="M58 40 L50 78" fill="none" stroke="#fde68a" strokeWidth="6" />
        </svg>
        <div className="relative mx-auto grid max-w-6xl gap-8 px-4 py-16 md:grid-cols-2">
          <div>
            <RatingBadge lead={lead} className="bg-[#f97316] text-white" />
            <h1
              className="mt-5 text-5xl leading-none font-bold md:text-6xl"
              style={{ fontFamily: "var(--font-display), sans-serif" }}
            >
              Tune-ups, overhauls, and bikes on Market St.
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-8 text-white/85">
              Bicycle repairs, tune ups, overhauls and painting. Sells used and
              new road, mountain, cruiser, hybrid, BMX and fixie bikes. Mechanic
              Carlos is praised. Some reviews are mixed.
            </p>
          </div>
          <div className="rounded-[2rem] bg-[#fff4d6] p-6 text-[#1a1a1a]">
            <h2
              className="text-3xl font-bold"
              style={{ fontFamily: "var(--font-display), sans-serif" }}
            >
              Shop hours
            </h2>
            <HoursList hours={lead.hours} className="mt-4" />
            <p className="mt-5">
              <MapsLink lead={lead} />
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2
          className="text-4xl font-bold"
          style={{ fontFamily: "var(--font-display), sans-serif" }}
        >
          On the floor
        </h2>
        <div className="mt-6 grid gap-3 md:grid-cols-4">
          {[
            "Repairs",
            "Tune ups",
            "Overhauls",
            "Painting",
            "Road bikes",
            "Mountain bikes",
            "Cruisers",
            "BMX & fixie",
          ].map((item, index) => (
            <div
              key={item}
              className={`rounded-2xl px-4 py-6 text-center font-semibold ${
                index % 2 === 0 ? "bg-[#0f766e] text-white" : "bg-[#f97316] text-white"
              }`}
            >
              {item}
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-12">
        <InquiryForm
          businessName={lead.name}
          phone={lead.phone}
          heading="Ask the shop"
          submitLabel="Save demo bike request"
          intentLabel="Need"
          intentOptions={["Repair or tune up", "Buying a bike", "Hours"]}
          fieldClassName="border-[#1a1a1a]/15 bg-white"
          buttonClassName="bg-[#0f766e] text-white"
          confirmClassName="border-[#0f766e]/20 bg-white"
        />
      </section>

      <FooterCredit className="text-[#1a1a1a]/55" />
      <MobileCallBar
        phone={lead.phone}
        className="border-[#0f766e]/20 bg-[#fff4d6] [&_a]:bg-[#0f766e] [&_a]:text-white"
      />
    </div>
  );
}
