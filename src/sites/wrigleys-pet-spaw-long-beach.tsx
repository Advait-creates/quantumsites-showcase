import { Sniglet, Poppins } from "next/font/google";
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

const display = Sniglet({
  subsets: ["latin"],
  weight: ["400", "800"],
  variable: "--font-display",
});

const body = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

const lead = requireLead("wrigleys-pet-spaw-long-beach");

const colorChips = [
  ["Hot red", "bg-[#ef4444]"],
  ["Hot pink", "bg-[#ec4899]"],
  ["Blue", "bg-[#3b82f6]"],
  ["Yellow", "bg-[#eab308]"],
  ["Mint green", "bg-[#34d399]"],
  ["Purple", "bg-[#8b5cf6]"],
];

export default function WrigleysPetSpawSite() {
  return (
    <div
      className={`${display.variable} ${body.variable} min-h-screen bg-[#f7f2ff] pb-24 text-[#2a2140] md:pb-0`}
      style={{ fontFamily: "var(--font-body), sans-serif" }}
    >
      <header className="mx-auto flex max-w-5xl items-center justify-between px-4 py-6">
        <p
          className="text-3xl"
          style={{ fontFamily: "var(--font-display), sans-serif" }}
        >
          Wrigley&apos;s Pet Spaw
        </p>
        <CallButton
          phone={lead.phone}
          className="bg-[#7c3aed] text-white"
        />
      </header>

      <section className="mx-auto grid max-w-5xl gap-8 px-4 md:grid-cols-2">
        <div className="rounded-[2.5rem] bg-[#2a2140] p-8 text-white">
          <RatingBadge lead={lead} className="bg-[#c4b5fd] text-[#2a2140]" />
          <h1
            className="mt-5 text-4xl leading-tight"
            style={{ fontFamily: "var(--font-display), sans-serif" }}
          >
            Dog and cat grooming in any style, plus color enhancement.
          </h1>
          <p className="mt-5 text-base leading-7 text-white/80">
            Dog and cat grooming in any style, plus color enhancement (hot red,
            hot pink, blue, yellow, mint green, purple). Reviewers praise cute
            results.
          </p>
        </div>
        <div className="rounded-[2.5rem] bg-white p-8 shadow-sm">
          <h2
            className="text-3xl"
            style={{ fontFamily: "var(--font-display), sans-serif" }}
          >
            Spaw hours
          </h2>
          <HoursList hours={lead.hours} className="mt-4" />
          <p className="mt-5">
            <MapsLink lead={lead} />
          </p>
        </div>
      </section>

      <section className="mx-auto mt-10 max-w-5xl px-4">
        <h2
          className="text-3xl"
          style={{ fontFamily: "var(--font-display), sans-serif" }}
        >
          Color enhancement
        </h2>
        <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-6">
          {colorChips.map(([label, tone]) => (
            <div key={label} className="rounded-2xl bg-white p-4 text-center shadow-sm">
              <div className={`mx-auto h-10 w-10 rounded-full ${tone}`} />
              <p className="mt-3 text-sm font-medium">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-12">
        <InquiryForm
          businessName={lead.name}
          phone={lead.phone}
          heading="Ask about a groom"
          submitLabel="Save demo grooming request"
          intentLabel="Visit"
          intentOptions={["Grooming", "Color enhancement", "Hours"]}
          fieldClassName="border-[#2a2140]/15 bg-white"
          buttonClassName="bg-[#7c3aed] text-white"
          confirmClassName="border-[#7c3aed]/20 bg-white"
        />
      </section>

      <FooterCredit className="text-[#2a2140]/55" />
      <MobileCallBar
        phone={lead.phone}
        className="border-[#2a2140]/10 bg-[#f7f2ff] [&_a]:bg-[#7c3aed] [&_a]:text-white"
      />
    </div>
  );
}
