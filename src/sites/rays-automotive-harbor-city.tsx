import { Roboto, Roboto_Condensed } from "next/font/google";
import { InquiryForm } from "@/components/sites/InquiryForm";
import {
  CallButton,
  FooterCredit,
  HoursList,
  MapsLink,
  MobileCallBar,
  RatingBadge,
  SocialLink,
} from "@/components/sites/SiteChrome";
import { requireLead } from "@/data/leads";

const display = Roboto_Condensed({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-display",
});

const body = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-body",
});

const lead = requireLead("rays-automotive-harbor-city");

export default function RaysAutomotiveSite() {
  return (
    <div
      className={`${display.variable} ${body.variable} min-h-screen bg-[#f7f1df] pb-24 text-[#12263a] md:pb-0`}
      style={{ fontFamily: "var(--font-body), sans-serif" }}
    >
      <header className="bg-[#12263a] text-[#f7f1df]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <p
            className="text-2xl tracking-wide uppercase"
            style={{ fontFamily: "var(--font-display), sans-serif" }}
          >
            Ray&apos;s Automotive
          </p>
          <CallButton
            phone={lead.phone}
            className="bg-[#f2c14e] text-[#12263a]"
          />
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="text-sm font-semibold tracking-[0.22em] text-[#9a3412] uppercase">
            Harbor City · Lomita Blvd
          </p>
          <h1
            className="mt-3 text-5xl leading-none uppercase md:text-6xl"
            style={{ fontFamily: "var(--font-display), sans-serif" }}
          >
            A neighborhood garage with a name on the door.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8">
            Reviewers describe owner Ray as professional, thorough, honest, and
            knowledgeable. The shop is open weekdays on W Lomita Blvd.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <RatingBadge lead={lead} className="bg-[#12263a] text-[#f2c14e]" />
            {lead.social ? (
              <SocialLink url={lead.social} className="text-[#12263a]" />
            ) : null}
          </div>
        </div>
        <div className="rounded-sm border-4 border-[#12263a] bg-white p-6 shadow-[8px_8px_0_#f2c14e]">
          <h2
            className="text-2xl uppercase"
            style={{ fontFamily: "var(--font-display), sans-serif" }}
          >
            Weekday hours
          </h2>
          <HoursList hours={lead.hours} className="mt-4" />
          <p className="mt-6 text-sm">
            <MapsLink lead={lead} />
          </p>
        </div>
      </section>

      <section className="bg-[#12263a] py-10 text-[#f7f1df]">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 md:grid-cols-3">
          {[
            ["Professional", "Customers describe Ray as professional and thorough."],
            ["Honest", "Reviews highlight honest, knowledgeable service."],
            ["Weekdays", "Monday–Friday shop hours, closed Saturday and Sunday."],
          ].map(([title, copy]) => (
            <article key={title}>
              <h2
                className="text-3xl uppercase text-[#f2c14e]"
                style={{ fontFamily: "var(--font-display), sans-serif" }}
              >
                {title}
              </h2>
              <p className="mt-2 text-sm leading-7">{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-12">
        <InquiryForm
          businessName={lead.name}
          phone={lead.phone}
          heading="Ask Ray's for a callback"
          submitLabel="Save demo service request"
          intentLabel="Reason"
          intentOptions={["Repair question", "Hours", "Directions"]}
          fieldClassName="border-[#12263a]/20 bg-white"
          buttonClassName="bg-[#12263a] text-[#f2c14e]"
          confirmClassName="border-[#12263a]/15 bg-white"
        />
      </section>

      <FooterCredit className="text-[#12263a]/60" />
      <MobileCallBar
        phone={lead.phone}
        className="border-[#12263a]/10 bg-[#f7f1df] [&_a]:bg-[#12263a] [&_a]:text-[#f2c14e]"
      />
    </div>
  );
}
