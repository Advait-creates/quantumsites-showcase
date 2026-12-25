import { Merriweather, Source_Sans_3 } from "next/font/google";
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

const display = Merriweather({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-display",
});

const body = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-body",
});

const lead = requireLead("elenas-bakery-wilmington");

export default function ElenasBakerySite() {
  return (
    <div
      className={`${display.variable} ${body.variable} min-h-screen bg-[#fdf6ee] pb-24 text-[#4a2c1a] md:pb-0`}
      style={{ fontFamily: "var(--font-body), sans-serif" }}
    >
      <header className="border-b border-[#b4532a]/20">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-6">
          <p
            className="text-3xl"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            Elena&apos;s Bakery
          </p>
          <CallButton
            phone={lead.phone}
            className="bg-[#b4532a] text-white"
          />
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-4 py-12">
        <p className="text-sm tracking-[0.22em] uppercase">
          Wilmington · Avalon Blvd
        </p>
        <h1
          className="mt-3 max-w-3xl text-5xl leading-tight"
          style={{ fontFamily: "var(--font-display), serif" }}
        >
          Bolillos, Mexican pastries, tortas, and fresh cakes.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8">
          Mexican bakery known for bolillos, Mexican pastries, tortas and fresh
          cakes at good prices. Open daily from 6 AM.
        </p>
        <div className="mt-6">
          <RatingBadge lead={lead} className="bg-[#b4532a] text-white" />
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-4 px-4 md:grid-cols-4">
        {["Bolillos", "Mexican pastries", "Tortas", "Fresh cakes"].map((item) => (
          <div
            key={item}
            className="rounded-2xl bg-[#f3d7c4] px-4 py-8 text-center"
          >
            <p
              className="text-xl"
              style={{ fontFamily: "var(--font-display), serif" }}
            >
              {item}
            </p>
          </div>
        ))}
      </section>

      <section className="mx-auto mt-10 grid max-w-5xl gap-8 px-4 md:grid-cols-2">
        <div className="rounded-2xl bg-[#4a2c1a] p-6 text-[#fdf6ee]">
          <h2
            className="text-3xl"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            Daily hours
          </h2>
          <HoursList hours={lead.hours} className="mt-4" />
          <p className="mt-5">
            <MapsLink lead={lead} />
          </p>
        </div>
        <InquiryForm
          businessName={lead.name}
          phone={lead.phone}
          heading="Ask about today's bake"
          submitLabel="Save demo bakery request"
          intentLabel="Inquiry"
          intentOptions={["Bolillos or pastries", "Tortas", "Cakes", "Hours"]}
          fieldClassName="border-[#4a2c1a]/15 bg-white"
          buttonClassName="bg-[#b4532a] text-white"
          confirmClassName="border-[#b4532a]/20 bg-white"
        />
      </section>

      <FooterCredit className="text-[#4a2c1a]/55" />
      <MobileCallBar
        phone={lead.phone}
        className="border-[#b4532a]/20 bg-[#fdf6ee] [&_a]:bg-[#b4532a] [&_a]:text-white"
      />
    </div>
  );
}
