import { Staatliches, Nunito_Sans } from "next/font/google";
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

const display = Staatliches({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
});

const body = Nunito_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-body",
});

const lead = requireLead("tacos-el-mexicano-1-boyle-heights");

export default function TacosElMexicanoSite() {
  return (
    <div
      className={`${display.variable} ${body.variable} min-h-screen bg-[#fff4e5] pb-24 text-[#2a160c] md:pb-0`}
      style={{ fontFamily: "var(--font-body), sans-serif" }}
    >
      <header className="bg-[#9b1c1c] text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <p
            className="text-4xl tracking-wide"
            style={{ fontFamily: "var(--font-display), sans-serif" }}
          >
            Tacos El Mexicano #1
          </p>
          <CallButton phone={lead.phone} className="bg-[#f4d35e] text-[#2a160c]" />
        </div>
      </header>

      <section className="relative overflow-hidden bg-[#1f3d2b] text-[#fff4e5]">
        <div className="absolute inset-x-0 top-0 h-4 bg-[repeating-linear-gradient(90deg,#f4d35e_0_24px,#9b1c1c_24px_48px,#1f3d2b_48px_72px)]" />
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 md:grid-cols-2">
          <div>
            <RatingBadge lead={lead} className="bg-[#f4d35e] text-[#2a160c]" />
            <h1
              className="mt-5 text-6xl leading-none md:text-7xl"
              style={{ fontFamily: "var(--font-display), sans-serif" }}
            >
              Handmade tortillas on 1st Street.
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-8 text-white/85">
              Authentic Mexican food. Fish tacos and chorizo plate recommended,
              with al pastor and asada on fresh handmade tortillas, plus tortas
              and daily specials.
            </p>
          </div>
          <div className="rounded-[2rem] bg-[#fff4e5] p-6 text-[#2a160c]">
            <h2
              className="text-4xl"
              style={{ fontFamily: "var(--font-display), sans-serif" }}
            >
              Kitchen hours
            </h2>
            <HoursList hours={lead.hours} className="mt-4" />
            <p className="mt-5">
              <MapsLink lead={lead} />
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2
          className="text-5xl"
          style={{ fontFamily: "var(--font-display), sans-serif" }}
        >
          From the notes
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-4">
          {["Fish tacos", "Chorizo plate", "Al pastor", "Asada"].map((item) => (
            <div
              key={item}
              className="rounded-3xl bg-[#9b1c1c] px-5 py-8 text-center text-white"
            >
              <p
                className="text-3xl"
                style={{ fontFamily: "var(--font-display), sans-serif" }}
              >
                {item}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-12">
        <InquiryForm
          businessName={lead.name}
          phone={lead.phone}
          heading="Ask the restaurant a question"
          submitLabel="Save demo callback request"
          intentLabel="Topic"
          intentOptions={["Hours", "Directions", "General question"]}
          fieldClassName="border-[#2a160c]/15 bg-white"
          buttonClassName="bg-[#9b1c1c] text-white"
          confirmClassName="border-[#9b1c1c]/20 bg-white"
        />
      </section>

      <FooterCredit className="text-[#2a160c]/55" />
      <MobileCallBar
        phone={lead.phone}
        className="border-[#9b1c1c]/20 bg-[#fff4e5] [&_a]:bg-[#9b1c1c] [&_a]:text-white"
      />
    </div>
  );
}
