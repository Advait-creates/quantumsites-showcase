import { Spectral, Urbanist } from "next/font/google";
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

const display = Spectral({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const body = Urbanist({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

const lead = requireLead("mystic-time-jewelry-repair-los-angeles");

export default function MysticTimeSite() {
  return (
    <div
      className={`${display.variable} ${body.variable} min-h-screen bg-[#1b1430] pb-24 text-[#f3ecff] md:pb-0`}
      style={{ fontFamily: "var(--font-body), sans-serif" }}
    >
      <header className="mx-auto flex max-w-5xl items-center justify-between px-4 py-6">
        <p
          className="text-3xl"
          style={{ fontFamily: "var(--font-display), serif" }}
        >
          Mystic Time
        </p>
        <CallButton
          phone={lead.phone}
          className="bg-[#d4b483] text-[#1b1430]"
        />
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#6d4aff33,transparent_46%)]" />
        <div className="relative mx-auto grid max-w-5xl gap-8 px-4 py-12 md:grid-cols-2">
          <div>
            <p className="text-sm tracking-[0.28em] text-[#d4b483] uppercase">
              University Park · Vermont Ave
            </p>
            <h1
              className="mt-4 text-5xl leading-tight md:text-6xl"
              style={{ fontFamily: "var(--font-display), serif" }}
            >
              Jewelry repair with Sunday hours on Vermont.
            </h1>
            <p className="mt-5 text-lg leading-8 text-white/80">
              Jewelry repair service. A reviewer says Hugo fixed loose watch
              screws within 10 minutes. Open Sundays 9:30 AM–2 PM.
            </p>
            <div className="mt-6">
              <RatingBadge lead={lead} className="bg-[#d4b483] text-[#1b1430]" />
            </div>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6">
            <h2
              className="text-3xl"
              style={{ fontFamily: "var(--font-display), serif" }}
            >
              Shop hours
            </h2>
            <HoursList hours={lead.hours} className="mt-4" />
            <p className="mt-6">
              <MapsLink lead={lead} />
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-4 px-4 pb-10 md:grid-cols-3">
        {[
          ["Jewelry repair", "The listing describes a jewelry repair service."],
          ["Watch screws", "A reviewer says Hugo fixed loose watch screws quickly."],
          ["Sunday hours", "Open Sundays from 9:30 AM to 2 PM."],
        ].map(([title, copy]) => (
          <article key={title} className="rounded-2xl bg-[#2a2148] p-6">
            <h2
              className="text-2xl"
              style={{ fontFamily: "var(--font-display), serif" }}
            >
              {title}
            </h2>
            <p className="mt-3 text-sm leading-7 text-white/75">{copy}</p>
          </article>
        ))}
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-12">
        <div className="rounded-[2rem] bg-[#f3ecff] p-6 text-[#1b1430]">
          <InquiryForm
            businessName={lead.name}
            phone={lead.phone}
            heading="Ask about a repair"
            submitLabel="Save demo repair request"
            intentLabel="Need"
            intentOptions={["Jewelry repair", "Watch repair", "Sunday hours"]}
            fieldClassName="border-[#1b1430]/15 bg-white"
            buttonClassName="bg-[#1b1430] text-[#d4b483]"
            confirmClassName="border-[#1b1430]/10 bg-white"
          />
        </div>
      </section>

      <FooterCredit className="text-white/40" />
      <MobileCallBar
        phone={lead.phone}
        className="border-white/10 bg-[#1b1430] [&_a]:bg-[#d4b483] [&_a]:text-[#1b1430]"
      />
    </div>
  );
}
