import { Literata, Source_Sans_3 } from "next/font/google";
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

const display = Literata({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const body = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-body",
});

const lead = requireLead("grooming-cottage-long-beach");

export default function GroomingCottageSite() {
  return (
    <div
      className={`${display.variable} ${body.variable} min-h-screen bg-[#f3efe4] pb-24 text-[#2f3b2c] md:pb-0`}
      style={{ fontFamily: "var(--font-body), sans-serif" }}
    >
      <header className="border-b border-[#6b7f5a]/25">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-6">
          <p
            className="text-3xl"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            Grooming Cottage
          </p>
          <CallButton
            phone={lead.phone}
            className="bg-[#6b7f5a] text-white"
          />
        </div>
      </header>

      <section className="mx-auto grid max-w-5xl gap-8 px-4 py-14 md:grid-cols-2">
        <div>
          <p className="text-sm tracking-[0.22em] uppercase">
            Long Beach · By appointment
          </p>
          <h1
            className="mt-3 text-5xl leading-tight"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            Cottage grooming for dogs and cats, with pickup available.
          </h1>
          <p className="mt-5 text-lg leading-8">
            By appointment only. Dog and cat grooming, teeth cleaning, skin
            therapy, nail and ear cleaning, mud treatments, with pick up and
            drop off available. Some reviews are mixed.
          </p>
          <div className="mt-6">
            <RatingBadge lead={lead} className="bg-[#2f3b2c] text-[#f3efe4]" />
          </div>
        </div>
        <div className="rounded-sm bg-[#2f3b2c] p-8 text-[#f3efe4]">
          <h2
            className="text-3xl"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            Cottage hours
          </h2>
          <HoursList hours={lead.hours} className="mt-4" />
          <p className="mt-6">
            <MapsLink lead={lead} />
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl grid-cols-2 gap-3 px-4 md:grid-cols-4">
        {[
          "Dog & cat grooming",
          "Teeth cleaning",
          "Skin therapy",
          "Nail & ear cleaning",
          "Mud treatments",
          "Pick up & drop off",
          "Appointment only",
          "Long Beach Blvd",
        ].map((item) => (
          <div
            key={item}
            className="border border-[#6b7f5a]/40 px-4 py-6 text-center text-sm"
          >
            {item}
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-3xl px-4 py-12">
        <InquiryForm
          businessName={lead.name}
          phone={lead.phone}
          heading="Request an appointment"
          submitLabel="Save demo grooming request"
          intentLabel="Visit"
          intentOptions={["Grooming appointment", "Pickup and drop off", "Hours"]}
          fieldClassName="border-[#2f3b2c]/15 bg-white"
          buttonClassName="bg-[#6b7f5a] text-white"
          confirmClassName="border-[#6b7f5a]/20 bg-white"
        />
      </section>

      <FooterCredit className="text-[#2f3b2c]/55" />
      <MobileCallBar
        phone={lead.phone}
        className="border-[#6b7f5a]/20 bg-[#f3efe4] [&_a]:bg-[#2f3b2c] [&_a]:text-[#f3efe4]"
      />
    </div>
  );
}
