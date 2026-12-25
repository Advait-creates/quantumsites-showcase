import { Bodoni_Moda, Nunito_Sans } from "next/font/google";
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

const display = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const body = Nunito_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-body",
});

const lead = requireLead("elsies-watch-jewelry-repair-hollywood");

export default function ElsiesWatchSite() {
  return (
    <div
      className={`${display.variable} ${body.variable} min-h-screen bg-[#f7f1ea] pb-24 text-[#2a211c] md:pb-0`}
      style={{ fontFamily: "var(--font-body), sans-serif" }}
    >
      <div className="bg-[#7a1f2b] py-2 text-center text-[11px] tracking-[0.4em] text-[#f7f1ea] uppercase">
        Hollywood Blvd · Watch & jewelry repair
      </div>
      <header className="mx-auto max-w-5xl px-4 py-12 text-center">
        <h1
          className="text-5xl md:text-7xl"
          style={{ fontFamily: "var(--font-display), serif" }}
        >
          Elsie&apos;s Watch & Jewelry Repair
        </h1>
        <p className="mt-4 text-lg">5177 Hollywood Blvd</p>
      </header>

      <section className="mx-auto grid max-w-5xl gap-6 px-4 md:grid-cols-2">
        <div className="rounded-[2rem] bg-white p-8 shadow-sm">
          <RatingBadge lead={lead} className="bg-[#7a1f2b] text-white" />
          <p className="mt-6 text-lg leading-8">
            Watch and jewelry repair. Reviewers mention engagement ring resizing
            at an affordable cost and restoring damaged jewelry pieces.
          </p>
          <div className="mt-6">
            <CallButton
              phone={lead.phone}
              className="bg-[#2a211c] text-[#f7f1ea]"
            />
          </div>
        </div>
        <div className="rounded-[2rem] bg-[#2a211c] p-8 text-[#f7f1ea]">
          <h2
            className="text-3xl"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            Counter hours
          </h2>
          <HoursList hours={lead.hours} className="mt-4" />
          <p className="mt-6">
            <MapsLink lead={lead} />
          </p>
        </div>
      </section>

      <section className="mx-auto mt-10 grid max-w-5xl gap-4 px-4 md:grid-cols-3">
        {[
          ["Watch repair", "Watch repair is part of the shop's listed work."],
          ["Ring resizing", "Reviewers mention engagement ring resizing."],
          ["Jewelry restoration", "Reviewers mention restoring damaged jewelry pieces."],
        ].map(([title, copy]) => (
          <article key={title} className="border border-[#7a1f2b]/20 bg-[#fffaf5] p-6">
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
          heading="Ask about a piece"
          submitLabel="Save demo jewelry request"
          intentLabel="Need"
          intentOptions={[
            "Watch repair",
            "Ring resizing",
            "Jewelry restoration",
            "Hours",
          ]}
          fieldClassName="border-[#2a211c]/15 bg-white"
          buttonClassName="bg-[#7a1f2b] text-white"
          confirmClassName="border-[#7a1f2b]/20 bg-white"
        />
      </section>

      <FooterCredit className="text-[#2a211c]/55" />
      <MobileCallBar
        phone={lead.phone}
        className="border-[#7a1f2b]/20 bg-[#f7f1ea] [&_a]:bg-[#7a1f2b] [&_a]:text-white"
      />
    </div>
  );
}
