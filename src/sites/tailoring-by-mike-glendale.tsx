import { Tenor_Sans, Nunito_Sans } from "next/font/google";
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

const display = Tenor_Sans({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
});

const body = Nunito_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-body",
});

const lead = requireLead("tailoring-by-mike-glendale");

export default function TailoringByMikeSite() {
  return (
    <div
      className={`${display.variable} ${body.variable} min-h-screen bg-[#f8f5ef] pb-24 text-[#2b261f] md:pb-0`}
      style={{ fontFamily: "var(--font-body), sans-serif" }}
    >
      <header className="mx-auto max-w-5xl px-4 py-10 text-center">
        <p className="text-xs tracking-[0.4em] uppercase">Glendale · Salem St</p>
        <h1
          className="mt-4 text-5xl md:text-6xl"
          style={{ fontFamily: "var(--font-display), sans-serif" }}
        >
          Tailoring by Mike
        </h1>
      </header>

      <section className="mx-auto grid max-w-5xl gap-8 px-4 md:grid-cols-2">
        <div className="bg-[#2b261f] p-8 text-[#f8f5ef]">
          <RatingBadge lead={lead} className="bg-[#c4a574] text-[#2b261f]" />
          <p className="mt-6 text-lg leading-8">
            Mike has 25+ years of experience customizing dresses, suits and
            pants. Reviewers praise wedding dress alterations, including vintage
            couture.
          </p>
          <div className="mt-6">
            <CallButton
              phone={lead.phone}
              className="bg-[#c4a574] text-[#2b261f]"
            />
          </div>
        </div>
        <div className="border border-[#2b261f]/15 bg-white p-8">
          <h2
            className="text-3xl"
            style={{ fontFamily: "var(--font-display), sans-serif" }}
          >
            Weekday hours
          </h2>
          <HoursList hours={lead.hours} className="mt-4" />
          <p className="mt-5">
            <MapsLink lead={lead} />
          </p>
        </div>
      </section>

      <section className="mx-auto mt-10 grid max-w-5xl gap-4 px-4 md:grid-cols-3">
        {[
          ["Dresses", "Customizing dresses, including wedding dress alterations."],
          ["Suits & pants", "Mike customizes suits and pants."],
          ["Vintage couture", "Reviewers mention vintage couture wedding work."],
        ].map(([title, copy]) => (
          <article key={title} className="bg-white p-6">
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

      <section className="mx-auto max-w-3xl px-4 py-12">
        <InquiryForm
          businessName={lead.name}
          phone={lead.phone}
          heading="Ask Mike about a garment"
          submitLabel="Save demo tailor request"
          intentLabel="Garment"
          intentOptions={["Wedding dress", "Suit or pants", "Hours"]}
          fieldClassName="border-[#2b261f]/15 bg-white"
          buttonClassName="bg-[#2b261f] text-[#c4a574]"
          confirmClassName="border-[#2b261f]/15 bg-white"
        />
      </section>

      <FooterCredit className="text-[#2b261f]/55" />
      <MobileCallBar
        phone={lead.phone}
        className="border-[#2b261f]/10 bg-[#f8f5ef] [&_a]:bg-[#2b261f] [&_a]:text-[#c4a574]"
      />
    </div>
  );
}
