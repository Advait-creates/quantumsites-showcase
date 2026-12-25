import { Newsreader, Atkinson_Hyperlegible } from "next/font/google";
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

const display = Newsreader({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const body = Atkinson_Hyperlegible({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-body",
});

const lead = requireLead("sepulveda-cleaners-culver-city");

export default function SepulvedaCleanersSite() {
  return (
    <div
      className={`${display.variable} ${body.variable} min-h-screen bg-[#eef4ea] pb-24 text-[#243028] md:pb-0`}
      style={{ fontFamily: "var(--font-body), sans-serif" }}
    >
      <header className="border-b border-[#4d6b45]/20">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-5">
          <p
            className="text-3xl"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            Sepulveda Cleaners
          </p>
          <CallButton
            phone={lead.phone}
            className="bg-[#4d6b45] text-white"
          />
        </div>
      </header>

      <section className="mx-auto grid max-w-5xl gap-8 px-4 py-14 md:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="text-sm tracking-[0.24em] text-[#4d6b45] uppercase">
            Culver City · Eco-friendly garment care
          </p>
          <h1
            className="mt-3 text-5xl leading-tight"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            Eco-friendly cleaning for clothes, drapery, leather, and rugs.
          </h1>
          <p className="mt-5 text-lg leading-8">
            Eco-friendly dry cleaning, shirt service, stain removal, drapery,
            alterations, wedding gown preservation, leather/suede and rug
            cleaning. Some reviews are mixed.
          </p>
          <div className="mt-6">
            <RatingBadge lead={lead} className="bg-[#4d6b45] text-white" />
          </div>
        </div>
        <div className="rounded-[1.5rem] bg-white p-6 shadow-sm">
          <h2
            className="text-3xl"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            Counter hours
          </h2>
          <HoursList hours={lead.hours} className="mt-4" />
          <p className="mt-5">
            <MapsLink lead={lead} />
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl grid-cols-2 gap-3 px-4 md:grid-cols-4">
        {[
          "Eco-friendly dry cleaning",
          "Shirt service",
          "Stain removal",
          "Drapery",
          "Alterations",
          "Gown preservation",
          "Leather & suede",
          "Rug cleaning",
        ].map((item) => (
          <div key={item} className="rounded-xl bg-[#d7e4d0] px-4 py-5 text-sm">
            {item}
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-3xl px-4 py-12">
        <InquiryForm
          businessName={lead.name}
          phone={lead.phone}
          heading="Ask about a cleaning job"
          submitLabel="Save demo cleaning request"
          intentLabel="Service"
          intentOptions={[
            "Dry cleaning",
            "Stain removal",
            "Household textiles",
            "Hours",
          ]}
          fieldClassName="border-[#243028]/15 bg-white"
          buttonClassName="bg-[#4d6b45] text-white"
          confirmClassName="border-[#4d6b45]/20 bg-white"
        />
      </section>

      <FooterCredit className="text-[#243028]/55" />
      <MobileCallBar
        phone={lead.phone}
        className="border-[#4d6b45]/20 bg-[#eef4ea] [&_a]:bg-[#4d6b45] [&_a]:text-white"
      />
    </div>
  );
}
