import { Source_Serif_4, Public_Sans } from "next/font/google";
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

const display = Source_Serif_4({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const body = Public_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

const lead = requireLead("liberty-dry-cleaner-monterey-park");

export default function LibertyDryCleanerSite() {
  return (
    <div
      className={`${display.variable} ${body.variable} min-h-screen bg-[#f8f4ec] pb-24 text-[#243126] md:pb-0`}
      style={{ fontFamily: "var(--font-body), sans-serif" }}
    >
      <header className="mx-auto flex max-w-5xl items-center justify-between px-4 py-6">
        <div>
          <p className="text-xs tracking-[0.3em] uppercase">Monterey Park</p>
          <p
            className="mt-1 text-3xl"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            Liberty Dry Cleaner
          </p>
        </div>
        <CallButton
          phone={lead.phone}
          className="bg-[#2f5d3a] text-[#f8f4ec]"
        />
      </header>

      <section className="mx-auto max-w-5xl px-4 pb-10">
        <div className="rounded-[2rem] bg-[#2f5d3a] p-8 text-[#f8f4ec] md:p-12">
          <RatingBadge lead={lead} className="bg-[#f8f4ec] text-[#2f5d3a]" />
          <h1
            className="mt-5 max-w-3xl text-5xl leading-tight"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            Dry cleaning and alterations with a straightforward owner.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-white/85">
            Dry cleaning and alterations. Reviewers praise the honest owner and
            fast turnaround — pants hemmed in 3–4 days for $10. One review notes
            cash only.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-4 px-4 md:grid-cols-3">
        {[
          ["Dry cleaning", "Everyday dry cleaning on S Atlantic Blvd."],
          ["Alterations", "Reviewers mention pants hemming with a short turnaround."],
          ["Honest owner", "Reviewers praise the honest owner."],
        ].map(([title, copy]) => (
          <article key={title} className="rounded-2xl bg-white p-6">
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
        <div>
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
          heading="Ask about a garment"
          submitLabel="Save demo cleaner request"
          intentLabel="Need"
          intentOptions={["Dry cleaning", "Alteration", "Hours"]}
          fieldClassName="border-[#243126]/15 bg-white"
          buttonClassName="bg-[#2f5d3a] text-white"
          confirmClassName="border-[#2f5d3a]/20 bg-white"
        />
      </section>

      <FooterCredit className="text-[#243126]/55" />
      <MobileCallBar
        phone={lead.phone}
        className="border-[#243126]/10 bg-[#f8f4ec] [&_a]:bg-[#2f5d3a] [&_a]:text-white"
      />
    </div>
  );
}
