import { Young_Serif, Nunito } from "next/font/google";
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

const display = Young_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
});

const body = Nunito({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-body",
});

const lead = requireLead("ramirez-bakery-harbor-city");

export default function RamirezBakerySite() {
  return (
    <div
      className={`${display.variable} ${body.variable} min-h-screen bg-[#fff1e8] pb-24 text-[#5a2a22] md:pb-0`}
      style={{ fontFamily: "var(--font-body), sans-serif" }}
    >
      <header className="mx-auto flex max-w-5xl items-center justify-between px-4 py-6">
        <p
          className="text-4xl"
          style={{ fontFamily: "var(--font-display), serif" }}
        >
          Ramirez Bakery
        </p>
        <CallButton
          phone={lead.phone}
          className="bg-[#c45c4a] text-white"
        />
      </header>

      <section className="mx-auto grid max-w-5xl gap-8 px-4 md:grid-cols-2">
        <div className="rounded-[2.5rem] bg-[#5a2a22] p-8 text-[#fff1e8]">
          <RatingBadge lead={lead} className="bg-[#f0b7a4] text-[#5a2a22]" />
          <h1
            className="mt-5 text-4xl leading-tight"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            Women-owned Mexican bakery on Pacific Coast Hwy.
          </h1>
          <p className="mt-5 text-base leading-7 text-white/85">
            Women-owned and women-run Mexican bakery. Reviewers praise fresh pan
            dulce, soft conchas, and fresh bread, including a 100+ piece order
            for a work event.
          </p>
        </div>
        <div className="rounded-[2.5rem] bg-white p-8 shadow-sm">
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
      </section>

      <section className="mx-auto mt-10 grid max-w-5xl gap-4 px-4 md:grid-cols-3">
        {[
          ["Pan dulce", "Reviewers praise fresh pan dulce."],
          ["Conchas", "Soft conchas are mentioned in reviews."],
          ["Fresh bread", "Fresh bread, including large event orders."],
        ].map(([title, copy]) => (
          <article key={title} className="rounded-[2rem] bg-[#f0b7a4] p-6">
            <h2
              className="text-2xl"
              style={{ fontFamily: "var(--font-display), serif" }}
            >
              {title}
            </h2>
            <p className="mt-3 text-sm leading-7">{copy}</p>
          </article>
        ))}
      </section>

      <section className="mx-auto max-w-3xl px-4 py-12">
        <InquiryForm
          businessName={lead.name}
          phone={lead.phone}
          heading="Ask about an order"
          submitLabel="Save demo bakery request"
          intentLabel="Inquiry"
          intentOptions={["Pan dulce", "Large order", "Hours"]}
          fieldClassName="border-[#5a2a22]/15 bg-white"
          buttonClassName="bg-[#c45c4a] text-white"
          confirmClassName="border-[#5a2a22]/10 bg-white"
        />
      </section>

      <FooterCredit className="text-[#5a2a22]/55" />
      <MobileCallBar
        phone={lead.phone}
        className="border-[#5a2a22]/10 bg-[#fff1e8] [&_a]:bg-[#c45c4a] [&_a]:text-white"
      />
    </div>
  );
}
