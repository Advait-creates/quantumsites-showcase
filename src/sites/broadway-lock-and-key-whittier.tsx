import { Oxanium, Noto_Sans } from "next/font/google";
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

const display = Oxanium({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const body = Noto_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

const lead = requireLead("broadway-lock-and-key-whittier");

export default function BroadwayLockSite() {
  return (
    <div
      className={`${display.variable} ${body.variable} min-h-screen bg-[#17191d] pb-24 text-[#e8edf2] md:pb-0`}
      style={{ fontFamily: "var(--font-body), sans-serif" }}
    >
      <header className="border-b border-[#d4a017]/30">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5">
          <div className="flex items-center gap-3">
            <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden="true">
              <rect x="6" y="14" width="20" height="14" rx="2" fill="#d4a017" />
              <path
                d="M10 14V10a6 6 0 0 1 12 0v4"
                fill="none"
                stroke="#d4a017"
                strokeWidth="2.5"
              />
            </svg>
            <p
              className="text-lg font-semibold"
              style={{ fontFamily: "var(--font-display), sans-serif" }}
            >
              Broadway Lock and Key
            </p>
          </div>
          <CallButton
            phone={lead.phone}
            className="bg-[#d4a017] text-[#17191d]"
          />
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-2">
        <div>
          <p className="text-sm tracking-[0.28em] text-[#d4a017] uppercase">
            Whittier · Washington Blvd
          </p>
          <h1
            className="mt-4 text-5xl leading-tight font-semibold md:text-6xl"
            style={{ fontFamily: "var(--font-display), sans-serif" }}
          >
            Locks, re-keys, and lockouts with a local counter.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-white/75">
            Lock changes, re-keying, master-keying, lockouts (house, office,
            car), key duplication and panic hardware. Reviewers praise fast,
            friendly service from Fernando.
          </p>
          <div className="mt-6">
            <RatingBadge lead={lead} className="bg-[#d4a017] text-[#17191d]" />
          </div>
        </div>
        <div className="rounded-3xl bg-[#22262d] p-6">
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

      <section className="mx-auto grid max-w-6xl gap-4 px-4 pb-12 md:grid-cols-3">
        {[
          ["Re-key & master-key", "Lock changes, re-keying, and master-keying."],
          ["Lockouts", "House, office, and car lockouts are listed services."],
          ["Fernando", "Reviewers praise fast, friendly service from Fernando."],
        ].map(([title, copy]) => (
          <article key={title} className="rounded-2xl border border-white/10 p-5">
            <h2
              className="text-xl"
              style={{ fontFamily: "var(--font-display), sans-serif" }}
            >
              {title}
            </h2>
            <p className="mt-2 text-sm leading-7 text-white/70">{copy}</p>
          </article>
        ))}
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-12">
        <div className="rounded-3xl bg-[#e8edf2] p-6 text-[#17191d]">
          <InquiryForm
            businessName={lead.name}
            phone={lead.phone}
            heading="Request locksmith help"
            submitLabel="Save demo service request"
            intentLabel="Need"
            intentOptions={[
              "Lockout",
              "Re-key or new lock",
              "Key duplication",
              "Hours",
            ]}
            fieldClassName="border-black/15 bg-white"
            buttonClassName="bg-[#17191d] text-[#d4a017]"
            confirmClassName="border-black/10 bg-white"
          />
        </div>
      </section>

      <FooterCredit className="text-white/40" />
      <MobileCallBar
        phone={lead.phone}
        className="border-white/10 bg-[#17191d] [&_a]:bg-[#d4a017] [&_a]:text-[#17191d]"
      />
    </div>
  );
}
