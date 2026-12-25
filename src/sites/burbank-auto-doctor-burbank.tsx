import { Rajdhani, Source_Sans_3 } from "next/font/google";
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

const display = Rajdhani({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const body = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-body",
});

const lead = requireLead("burbank-auto-doctor-burbank");

export default function BurbankAutoDoctorSite() {
  return (
    <div
      className={`${display.variable} ${body.variable} min-h-screen bg-[#eef3f1] pb-24 text-[#14302c] md:pb-0`}
      style={{ fontFamily: "var(--font-body), sans-serif" }}
    >
      <header className="bg-[#14302c] text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <p
            className="text-3xl font-semibold uppercase"
            style={{ fontFamily: "var(--font-display), sans-serif" }}
          >
            Burbank Auto Doctor
          </p>
          <CallButton
            phone={lead.phone}
            className="bg-[#3ecf8e] text-[#14302c]"
          />
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-14 md:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="text-sm font-semibold tracking-[0.22em] text-[#0f766e] uppercase">
            Burbank · Foreign and domestic
          </p>
          <h1
            className="mt-3 text-5xl leading-none font-semibold uppercase md:text-6xl"
            style={{ fontFamily: "var(--font-display), sans-serif" }}
          >
            Diagnostics and maintenance with a name reviewers remember.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8">
            General mechanic services for foreign and domestic vehicles,
            including check-engine diagnostics and maintenance. Reviewers praise
            Mike&apos;s honesty and communication.
          </p>
          <div className="mt-6">
            <RatingBadge lead={lead} className="bg-[#14302c] text-[#3ecf8e]" />
          </div>
        </div>
        <div className="rounded-sm border-4 border-[#14302c] bg-white p-6">
          <h2
            className="text-2xl font-semibold uppercase"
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

      <section className="bg-[#14302c] py-10 text-white">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 md:grid-cols-3">
          {[
            ["Check-engine diagnostics", "Diagnostics are listed among the shop services."],
            ["Maintenance", "General mechanic services and maintenance."],
            ["Mike", "Reviewers praise Mike's honesty and communication."],
          ].map(([title, copy]) => (
            <article key={title}>
              <h2
                className="text-3xl font-semibold uppercase text-[#3ecf8e]"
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
          heading="Ask for a callback"
          submitLabel="Save demo service request"
          intentLabel="Reason"
          intentOptions={["Diagnostics", "Maintenance", "Hours"]}
          fieldClassName="border-[#14302c]/20 bg-white"
          buttonClassName="bg-[#14302c] text-[#3ecf8e]"
          confirmClassName="border-[#14302c]/15 bg-white"
        />
      </section>

      <FooterCredit className="text-[#14302c]/60" />
      <MobileCallBar
        phone={lead.phone}
        className="border-[#14302c]/10 bg-[#eef3f1] [&_a]:bg-[#14302c] [&_a]:text-[#3ecf8e]"
      />
    </div>
  );
}
