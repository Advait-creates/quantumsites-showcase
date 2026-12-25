import { Great_Vibes, Lora } from "next/font/google";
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

const display = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
});

const body = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

const lead = requireLead("sweeties-bakery-gardena");

export default function SweetiesBakerySite() {
  return (
    <div
      className={`${display.variable} ${body.variable} min-h-screen bg-[#fff7f4] pb-24 text-[#5c2a3a] md:pb-0`}
      style={{ fontFamily: "var(--font-body), serif" }}
    >
      <header className="px-4 py-12 text-center">
        <p className="text-xs tracking-[0.4em] uppercase">Gardena bakery</p>
        <h1
          className="mt-2 text-7xl text-[#c45c78] md:text-8xl"
          style={{ fontFamily: "var(--font-display), cursive" }}
        >
          Sweeties Bakery
        </h1>
      </header>

      <section className="mx-auto max-w-3xl px-4 text-center">
        <RatingBadge lead={lead} className="bg-[#c45c78] text-white" />
        <p className="mt-6 text-lg leading-8">
          Custom cakes. Reviewers praise soft sponge cake, fresh filling,
          not-too-sweet buttercream, and carrot cake.
        </p>
        <div className="mt-8">
          <CallButton
            phone={lead.phone}
            className="bg-[#5c2a3a] text-[#fff7f4]"
          />
        </div>
      </section>

      <section className="mx-auto mt-12 grid max-w-5xl gap-4 px-4 md:grid-cols-4">
        {["Custom cakes", "Soft sponge", "Fresh filling", "Carrot cake"].map(
          (item) => (
            <div
              key={item}
              className="rounded-full bg-[#f3d5de] px-4 py-8 text-center"
            >
              <p
                className="text-3xl text-[#c45c78]"
                style={{ fontFamily: "var(--font-display), cursive" }}
              >
                {item}
              </p>
            </div>
          ),
        )}
      </section>

      <section className="mx-auto mt-12 grid max-w-5xl gap-8 px-4 md:grid-cols-2">
        <div className="rounded-[2rem] bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold">Bakery hours</h2>
          <HoursList hours={lead.hours} className="mt-4" />
          <p className="mt-5">
            <MapsLink lead={lead} />
          </p>
        </div>
        <div className="rounded-[2rem] bg-[#5c2a3a] p-6 text-[#fff7f4]">
          <InquiryForm
            businessName={lead.name}
            phone={lead.phone}
            heading="Ask about a cake"
            submitLabel="Save demo cake inquiry"
            intentLabel="Inquiry"
            intentOptions={["Custom cake", "Carrot cake", "Hours"]}
            fieldClassName="border-white/20 bg-white text-[#5c2a3a]"
            buttonClassName="bg-[#c45c78] text-white"
            confirmClassName="border-white/20 bg-white/10"
          />
        </div>
      </section>

      <FooterCredit className="text-[#5c2a3a]/55" />
      <MobileCallBar
        phone={lead.phone}
        className="border-[#c45c78]/20 bg-[#fff7f4] [&_a]:bg-[#5c2a3a] [&_a]:text-white"
      />
    </div>
  );
}
