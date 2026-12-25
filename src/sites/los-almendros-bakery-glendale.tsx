import { Abril_Fatface, Lora } from "next/font/google";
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

const display = Abril_Fatface({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
});

const body = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

const lead = requireLead("los-almendros-bakery-glendale");

export default function LosAlmendrosSite() {
  return (
    <div
      className={`${display.variable} ${body.variable} min-h-screen bg-[#fff4dc] pb-24 text-[#4a2a12] md:pb-0`}
      style={{ fontFamily: "var(--font-body), serif" }}
    >
      <header className="bg-[#c2410c] text-[#fff4dc]">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-5">
          <p
            className="text-3xl"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            Los Almendros Bakery
          </p>
          <CallButton
            phone={lead.phone}
            className="bg-[#fff4dc] text-[#c2410c]"
          />
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-4 py-12">
        <RatingBadge lead={lead} className="bg-[#c2410c] text-white" />
        <h1
          className="mt-5 max-w-3xl text-5xl leading-tight"
          style={{ fontFamily: "var(--font-display), serif" }}
        >
          Fresh Mexican pastries, plus burritos and tortas.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8">
          Micro-sized bakery selling fresh Mexican pastries plus burritos and
          tortas. Pastrami sandwich is a bestseller, and reviewers loved its
          Thanksgiving pies — pumpkin, peach, and apple.
        </p>
        {lead.social ? (
          <div className="mt-5">
            <SocialLink url={lead.social} />
          </div>
        ) : null}
      </section>

      <section className="mx-auto grid max-w-5xl gap-4 px-4 md:grid-cols-4">
        {["Mexican pastries", "Burritos & tortas", "Pastrami sandwich", "Thanksgiving pies"].map(
          (item) => (
            <div
              key={item}
              className="rounded-[1.5rem] bg-[#f3d7a1] px-4 py-8 text-center"
            >
              <p
                className="text-2xl"
                style={{ fontFamily: "var(--font-display), serif" }}
              >
                {item}
              </p>
            </div>
          ),
        )}
      </section>

      <section className="mx-auto mt-10 grid max-w-5xl gap-8 px-4 md:grid-cols-2">
        <div className="rounded-[1.5rem] bg-[#4a2a12] p-6 text-[#fff4dc]">
          <h2
            className="text-3xl"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            Early hours
          </h2>
          <HoursList hours={lead.hours} className="mt-4" />
          <p className="mt-5">
            <MapsLink lead={lead} />
          </p>
        </div>
        <InquiryForm
          businessName={lead.name}
          phone={lead.phone}
          heading="Ask about today's bake"
          submitLabel="Save demo bakery request"
          intentLabel="Inquiry"
          intentOptions={["Pastries", "Sandwiches or tortas", "Hours"]}
          fieldClassName="border-[#4a2a12]/15 bg-white"
          buttonClassName="bg-[#c2410c] text-white"
          confirmClassName="border-[#c2410c]/20 bg-white"
        />
      </section>

      <FooterCredit className="text-[#4a2a12]/55" />
      <MobileCallBar
        phone={lead.phone}
        className="border-[#c2410c]/20 bg-[#fff4dc] [&_a]:bg-[#c2410c] [&_a]:text-white"
      />
    </div>
  );
}
