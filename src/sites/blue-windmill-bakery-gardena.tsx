import { Gowun_Batang, Nunito } from "next/font/google";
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

const display = Gowun_Batang({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-display",
});

const body = Nunito({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-body",
});

const lead = requireLead("blue-windmill-bakery-gardena");

export default function BlueWindmillSite() {
  return (
    <div
      className={`${display.variable} ${body.variable} min-h-screen bg-[#eef4fb] pb-24 text-[#1d3557] md:pb-0`}
      style={{ fontFamily: "var(--font-body), sans-serif" }}
    >
      <header className="mx-auto flex max-w-5xl items-center justify-between px-4 py-6">
        <div className="flex items-center gap-3">
          <svg viewBox="0 0 48 48" className="h-10 w-10" aria-hidden="true">
            <circle cx="24" cy="24" r="4" fill="#3d6ea8" />
            <path d="M24 24 L24 6 L30 18 Z" fill="#7aa2d4" />
            <path d="M24 24 L42 24 L30 30 Z" fill="#3d6ea8" />
            <path d="M24 24 L24 42 L18 30 Z" fill="#7aa2d4" />
            <path d="M24 24 L6 24 L18 18 Z" fill="#3d6ea8" />
          </svg>
          <p
            className="text-3xl"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            Blue Windmill
          </p>
        </div>
        <CallButton
          phone={lead.phone}
          className="bg-[#3d6ea8] text-white"
        />
      </header>

      <section className="mx-auto max-w-5xl px-4 py-8">
        <div className="rounded-[2.5rem] bg-white p-8 shadow-sm md:p-12">
          <RatingBadge lead={lead} className="bg-[#3d6ea8] text-white" />
          <h1
            className="mt-5 max-w-3xl text-5xl leading-tight"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            Korean bakery breads, cakes, rolls, and pastries.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8">
            Breads, cakes, rolls, and pastries, including blueberry cake, peanut
            chocolate chip cookie, sweet potato rice cake, and curry pan. Known
            for fluffy cakes with light frosting. Open early, Monday through
            Saturday.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-4 px-4 md:grid-cols-4">
        {[
          "Blueberry cake",
          "Peanut chocolate chip cookie",
          "Sweet potato rice cake",
          "Curry pan",
        ].map((item) => (
          <div
            key={item}
            className="rounded-[1.5rem] bg-[#d7e6f7] px-4 py-8 text-center"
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
        <div className="rounded-[1.5rem] bg-[#1d3557] p-6 text-white">
          <h2
            className="text-3xl"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            Bakery hours
          </h2>
          <HoursList hours={lead.hours} className="mt-4" />
          <p className="mt-5">
            <MapsLink lead={lead} />
          </p>
        </div>
        <div className="rounded-[1.5rem] bg-white p-6">
          <InquiryForm
            businessName={lead.name}
            phone={lead.phone}
            heading="Ask about today's bake"
            submitLabel="Save demo bakery request"
            intentLabel="Inquiry"
            intentOptions={["Cakes", "Bread and pastries", "Hours"]}
            fieldClassName="border-[#1d3557]/15 bg-[#eef4fb]"
            buttonClassName="bg-[#3d6ea8] text-white"
            confirmClassName="border-[#3d6ea8]/20 bg-[#eef4fb]"
          />
        </div>
      </section>

      <FooterCredit className="text-[#1d3557]/55" />
      <MobileCallBar
        phone={lead.phone}
        className="border-[#3d6ea8]/20 bg-[#eef4fb] [&_a]:bg-[#3d6ea8] [&_a]:text-white"
      />
    </div>
  );
}
