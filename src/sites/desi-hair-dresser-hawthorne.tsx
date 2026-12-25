import { Outfit, Source_Sans_3 } from "next/font/google";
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

const display = Outfit({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const body = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-body",
});

const lead = requireLead("desi-hair-dresser-hawthorne");

export default function DesiHairDresserSite() {
  return (
    <div
      className={`${display.variable} ${body.variable} min-h-screen bg-[#f7f4ee] pb-24 text-[#222] md:pb-0`}
      style={{ fontFamily: "var(--font-body), sans-serif" }}
    >
      <header className="mx-auto flex max-w-5xl items-center justify-between px-4 py-6">
        <p
          className="text-2xl font-semibold"
          style={{ fontFamily: "var(--font-display), sans-serif" }}
        >
          Desi Hair Dresser
        </p>
        <p className="text-sm text-[#8a5a12]">Open daily · 9 AM–9 PM</p>
      </header>

      <section className="mx-auto max-w-5xl px-4">
        <div className="rounded-[2.5rem] bg-[#222] px-6 py-12 text-[#f7f4ee] md:px-12">
          <RatingBadge lead={lead} className="bg-[#e0a100] text-[#222]" />
          <h1
            className="mt-5 max-w-3xl text-5xl leading-tight"
            style={{ fontFamily: "var(--font-display), sans-serif" }}
          >
            Haircuts and beard trims, seven days a week.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-white/75">
            Reviewers call it an affordable hidden gem and praise scissor cuts.
            The shop is on S Inglewood Ave in Hawthorne.
          </p>
          <div className="mt-8">
            <CallButton
              phone={lead.phone}
              className="bg-[#e0a100] text-[#222]"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto mt-10 grid max-w-5xl gap-6 px-4 md:grid-cols-3">
        {[
          ["Haircuts", "Everyday cuts with reviewers specifically praising scissor work."],
          ["Beard trims", "Haircuts and beard trims under one roof."],
          ["Long hours", "Open Monday through Sunday, 9 AM to 9 PM."],
        ].map(([title, copy]) => (
          <article key={title} className="rounded-3xl bg-white p-6 shadow-sm">
            <h2
              className="text-2xl"
              style={{ fontFamily: "var(--font-display), sans-serif" }}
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
            style={{ fontFamily: "var(--font-display), sans-serif" }}
          >
            Visit
          </h2>
          <HoursList hours={lead.hours} className="mt-4" />
          <p className="mt-4">
            <MapsLink lead={lead} />
          </p>
        </div>
        <InquiryForm
          businessName={lead.name}
          phone={lead.phone}
          heading="Ask about a cut"
          submitLabel="Save demo request"
          intentLabel="Service"
          intentOptions={["Haircut", "Beard trim", "Hours"]}
          fieldClassName="border-black/15 bg-white"
          buttonClassName="bg-[#222] text-[#e0a100]"
          confirmClassName="border-black/10 bg-white"
        />
      </section>

      <FooterCredit className="mt-8 text-[#222]/50" />
      <MobileCallBar
        phone={lead.phone}
        className="border-black/10 bg-[#f7f4ee] [&_a]:bg-[#222] [&_a]:text-[#e0a100]"
      />
    </div>
  );
}
