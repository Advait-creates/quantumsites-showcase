import { EB_Garamond, Lato } from "next/font/google";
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

const display = EB_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const body = Lato({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-body",
});

const lead = requireLead("village-shoe-repair-rolling-hills-estates");

export default function VillageShoeRepairSite() {
  return (
    <div
      className={`${display.variable} ${body.variable} min-h-screen bg-[#efe4d4] pb-24 text-[#3a2618] md:pb-0`}
      style={{ fontFamily: "var(--font-body), sans-serif" }}
    >
      <header className="border-b border-[#8a5a32]/30">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-6">
          <p
            className="text-3xl"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            Village Shoe Repair
          </p>
          <CallButton
            phone={lead.phone}
            className="bg-[#8a5a32] text-[#efe4d4]"
          />
        </div>
      </header>

      <section className="mx-auto grid max-w-5xl gap-10 px-4 py-14 md:grid-cols-2">
        <div>
          <p className="text-sm tracking-[0.25em] uppercase">
            Rolling Hills Estates
          </p>
          <h1
            className="mt-3 text-5xl leading-tight"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            Leather craftsmen for shoes, bags, and saddles.
          </h1>
          <p className="mt-5 text-lg leading-8">
            Leather craftsmen who make, repair, redesign, and dye shoes,
            handbags, belts, briefcases, boots, wallets, and saddles.
          </p>
          <div className="mt-6">
            <RatingBadge lead={lead} className="bg-[#3a2618] text-[#efe4d4]" />
          </div>
        </div>
        <div className="rounded-sm bg-[#3a2618] p-8 text-[#efe4d4]">
          <h2
            className="text-3xl"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            Bench hours
          </h2>
          <HoursList hours={lead.hours} className="mt-4" />
          <p className="mt-6">
            <MapsLink lead={lead} />
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 pb-10">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {[
            "Shoes",
            "Handbags",
            "Belts",
            "Briefcases",
            "Boots",
            "Wallets",
            "Saddles",
            "Dye & redesign",
          ].map((item) => (
            <div
              key={item}
              className="border border-[#8a5a32]/40 px-4 py-6 text-center"
              style={{ fontFamily: "var(--font-display), serif" }}
            >
              {item}
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-12">
        <InquiryForm
          businessName={lead.name}
          phone={lead.phone}
          heading="Ask about a repair"
          submitLabel="Save demo repair request"
          intentLabel="Item"
          intentOptions={["Shoes or boots", "Bag or wallet", "Dye or redesign"]}
          fieldClassName="border-[#3a2618]/20 bg-white"
          buttonClassName="bg-[#8a5a32] text-white"
          confirmClassName="border-[#8a5a32]/20 bg-white"
        />
      </section>

      <FooterCredit className="text-[#3a2618]/55" />
      <MobileCallBar
        phone={lead.phone}
        className="border-[#8a5a32]/20 bg-[#efe4d4] [&_a]:bg-[#3a2618] [&_a]:text-[#efe4d4]"
      />
    </div>
  );
}
