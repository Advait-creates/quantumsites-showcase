import { Noto_Sans, Noto_Serif } from "next/font/google";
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

const display = Noto_Serif({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const body = Noto_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

const lead = requireLead("jungs-alterations-torrance");

export default function JungsAlterationsSite() {
  return (
    <div
      className={`${display.variable} ${body.variable} min-h-screen bg-[#f4f6fb] pb-24 text-[#1c2740] md:pb-0`}
      style={{ fontFamily: "var(--font-body), sans-serif" }}
    >
      <header className="border-b border-[#1c2740]/10 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-5">
          <p
            className="text-2xl"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            Jung&apos;s Alterations
          </p>
          <CallButton
            phone={lead.phone}
            className="bg-[#2f4d8a] text-white"
          />
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-4 py-12">
        <p className="text-sm font-semibold tracking-[0.2em] text-[#2f4d8a] uppercase">
          Torrance · Redondo Beach Blvd
        </p>
        <h1
          className="mt-3 max-w-3xl text-5xl leading-tight"
          style={{ fontFamily: "var(--font-display), serif" }}
        >
          Clothing alterations and repairs with a practical shop rhythm.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8">
          Clothing alterations and repairs. Reviewers praise the shop as
          affordable, with fast turnaround — including a quick repair on
          snowboard pants.
        </p>
        <div className="mt-6">
          <RatingBadge lead={lead} className="bg-[#2f4d8a] text-white" />
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-4 px-4 md:grid-cols-3">
        {[
          ["Alterations", "Everyday clothing alterations."],
          ["Repairs", "Clothing repairs, including outdoor gear mentioned in reviews."],
          ["Fast turnaround", "Reviewers highlight affordable work and quick turnaround."],
        ].map(([title, copy]) => (
          <article key={title} className="rounded-2xl bg-white p-6 shadow-sm">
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

      <section className="mx-auto mt-10 grid max-w-5xl gap-8 px-4 md:grid-cols-2">
        <div className="rounded-2xl border border-[#1c2740]/10 bg-white p-6">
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
        <InquiryForm
          businessName={lead.name}
          phone={lead.phone}
          heading="Ask about a repair"
          submitLabel="Save demo alteration request"
          intentLabel="Need"
          intentOptions={["Alteration", "Repair", "Hours"]}
          fieldClassName="border-[#1c2740]/15 bg-white"
          buttonClassName="bg-[#2f4d8a] text-white"
          confirmClassName="border-[#2f4d8a]/20 bg-white"
        />
      </section>

      <FooterCredit className="text-[#1c2740]/55" />
      <MobileCallBar
        phone={lead.phone}
        className="border-[#1c2740]/10 bg-[#f4f6fb] [&_a]:bg-[#2f4d8a] [&_a]:text-white"
      />
    </div>
  );
}
