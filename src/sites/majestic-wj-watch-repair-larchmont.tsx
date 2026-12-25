import { Cormorant, Outfit } from "next/font/google";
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

const display = Cormorant({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const body = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
});

const lead = requireLead("majestic-wj-watch-repair-larchmont");

export default function MajesticWjSite() {
  return (
    <div
      className={`${display.variable} ${body.variable} min-h-screen bg-[#12151c] pb-24 text-[#f4efe4] md:pb-0`}
      style={{ fontFamily: "var(--font-body), sans-serif" }}
    >
      <header className="border-b border-[#c6a15b]/30">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-6">
          <div>
            <p className="text-[11px] tracking-[0.38em] text-[#c6a15b] uppercase">
              Larchmont atelier
            </p>
            <p
              className="mt-1 text-3xl"
              style={{ fontFamily: "var(--font-display), serif" }}
            >
              Majestic W.J.
            </p>
          </div>
          <CallButton
            phone={lead.phone}
            className="bg-[#c6a15b] text-[#12151c]"
          />
        </div>
      </header>

      <section className="mx-auto grid max-w-5xl gap-10 px-4 py-16 md:grid-cols-[1.15fr_0.85fr]">
        <div>
          <RatingBadge lead={lead} className="bg-[#c6a15b] text-[#12151c]" />
          <h1
            className="mt-6 text-5xl leading-[1.05] md:text-6xl"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            High-end watch and jewelry service on Larchmont.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-[#f4efe4]/80">
            High-end watch and jewelry service and repair, plus watch batteries
            and bands. A reviewer notes the shop has been around for nearly 50
            years. Google hours show Monday through Wednesday only.
          </p>
        </div>
        <aside className="rounded-sm border border-[#c6a15b]/40 p-8">
          <p className="text-xs tracking-[0.28em] text-[#c6a15b] uppercase">
            Bench hours
          </p>
          <HoursList hours={lead.hours} className="mt-4" />
          <p className="mt-6 text-sm">
            <MapsLink lead={lead} />
          </p>
        </aside>
      </section>

      <section className="border-y border-[#c6a15b]/20 bg-[#1a1f29]">
        <div className="mx-auto grid max-w-5xl gap-px bg-[#c6a15b]/20 px-4 md:grid-cols-4">
          {[
            ["Watch service", "High-end watch service and repair."],
            ["Jewelry repair", "Jewelry service and repair at the same bench."],
            ["Batteries", "Watch batteries are listed among the shop services."],
            ["Bands", "Watch bands are available alongside repair work."],
          ].map(([title, copy]) => (
            <article key={title} className="bg-[#1a1f29] px-5 py-8">
              <h2
                className="text-2xl"
                style={{ fontFamily: "var(--font-display), serif" }}
              >
                {title}
              </h2>
              <p className="mt-3 text-sm leading-7 text-[#f4efe4]/75">{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-12">
        <InquiryForm
          businessName={lead.name}
          phone={lead.phone}
          heading="Ask the atelier"
          submitLabel="Save demo repair request"
          intentLabel="Service"
          intentOptions={[
            "Watch repair",
            "Jewelry repair",
            "Battery or band",
            "Hours",
          ]}
          fieldClassName="border-white/15 bg-[#1a1f29] text-[#f4efe4]"
          buttonClassName="bg-[#c6a15b] text-[#12151c]"
          confirmClassName="border-[#c6a15b]/30 bg-[#1a1f29]"
        />
      </section>

      <FooterCredit className="text-[#f4efe4]/45" />
      <MobileCallBar
        phone={lead.phone}
        className="border-[#c6a15b]/30 bg-[#12151c] [&_a]:bg-[#c6a15b] [&_a]:text-[#12151c]"
      />
    </div>
  );
}
