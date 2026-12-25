import { Sora, IBM_Plex_Sans } from "next/font/google";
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

const display = Sora({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const body = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
});

const lead = requireLead("xpress-cellular-repair-lakewood");

export default function XpressCellularSite() {
  return (
    <div
      className={`${display.variable} ${body.variable} min-h-screen bg-[#0b1220] pb-24 text-[#e8eef8] md:pb-0`}
      style={{ fontFamily: "var(--font-body), sans-serif" }}
    >
      <header className="border-b border-cyan-400/20">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5">
          <p
            className="text-xl font-semibold"
            style={{ fontFamily: "var(--font-display), sans-serif" }}
          >
            Xpress Cellular Repair
          </p>
          <CallButton
            phone={lead.phone}
            className="bg-cyan-400 text-[#0b1220]"
          />
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-2">
        <div>
          <p className="text-sm tracking-[0.28em] text-cyan-300 uppercase">
            Lakewood · South St
          </p>
          <h1
            className="mt-4 text-5xl leading-tight font-semibold md:text-6xl"
            style={{ fontFamily: "var(--font-display), sans-serif" }}
          >
            Phone and computer repair with unlock service.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-white/75">
            Repair and unlock services for cell phones and computers, including
            cracked screens, battery/charging and audio issues. Also repaired an
            Apple Watch. Some reviews are mixed.
          </p>
          <div className="mt-6">
            <RatingBadge lead={lead} className="bg-cyan-400 text-[#0b1220]" />
          </div>
        </div>
        <div className="rounded-3xl bg-[#141c2e] p-6">
          <h2
            className="text-2xl"
            style={{ fontFamily: "var(--font-display), sans-serif" }}
          >
            Counter hours
          </h2>
          <HoursList hours={lead.hours} className="mt-4" />
          <p className="mt-6 text-sm">
            <MapsLink lead={lead} />
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-4 px-4 pb-12 md:grid-cols-4">
        {[
          ["Cracked screens", "Screen repair is listed among phone services."],
          ["Battery & charging", "Battery and charging issues are part of the repair list."],
          ["Unlocks", "Unlock services for cell phones and computers."],
          ["Audio & watches", "Audio issues, plus a mentioned Apple Watch repair."],
        ].map(([title, copy]) => (
          <article key={title} className="rounded-2xl border border-white/10 p-5">
            <h2
              className="text-lg"
              style={{ fontFamily: "var(--font-display), sans-serif" }}
            >
              {title}
            </h2>
            <p className="mt-2 text-sm leading-7 text-white/70">{copy}</p>
          </article>
        ))}
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-12">
        <div className="rounded-3xl bg-[#e8eef8] p-6 text-[#0b1220]">
          <InquiryForm
            businessName={lead.name}
            phone={lead.phone}
            heading="Ask about a device"
            submitLabel="Save demo repair request"
            intentLabel="Device issue"
            intentOptions={[
              "Cracked screen",
              "Battery or charging",
              "Unlock",
              "Hours",
            ]}
            fieldClassName="border-black/15 bg-white"
            buttonClassName="bg-[#0b1220] text-cyan-300"
            confirmClassName="border-black/10 bg-white"
          />
        </div>
      </section>

      <FooterCredit className="text-white/40" />
      <MobileCallBar
        phone={lead.phone}
        className="border-white/10 bg-[#0b1220] [&_a]:bg-cyan-400 [&_a]:text-[#0b1220]"
      />
    </div>
  );
}
