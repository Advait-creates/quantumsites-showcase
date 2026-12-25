import { Nunito, Passion_One } from "next/font/google";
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

const display = Passion_One({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-display",
});

const body = Nunito({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-body",
});

const lead = requireLead("tacos-el-parque-gardena");

export default function TacosElParqueSite() {
  return (
    <div
      className={`${display.variable} ${body.variable} min-h-screen bg-[#fff6ea] pb-24 text-[#2a160c] md:pb-0`}
      style={{ fontFamily: "var(--font-body), sans-serif" }}
    >
      <header className="bg-[#c1121f] text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <p
            className="text-4xl"
            style={{ fontFamily: "var(--font-display), sans-serif" }}
          >
            Tacos El Parque
          </p>
          <CallButton phone={lead.phone} className="bg-[#f4d35e] text-[#2a160c]" />
        </div>
      </header>

      <section className="relative overflow-hidden bg-[#1b4332] text-[#fff6ea]">
        <div className="absolute inset-x-0 top-0 h-4 bg-[repeating-linear-gradient(90deg,#f4d35e_0_24px,#c1121f_24px_48px,#1b4332_48px_72px)]" />
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 md:grid-cols-2">
          <div>
            <RatingBadge lead={lead} className="bg-[#f4d35e] text-[#2a160c]" />
            <h1
              className="mt-5 text-6xl leading-none md:text-7xl"
              style={{ fontFamily: "var(--font-display), sans-serif" }}
            >
              Tacos and mariscos, made to order.
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-8 text-white/85">
              Reviewers mention carne asada and buche tacos, wet burritos,
              made-to-order food, and a clean restaurant. More than 1,000 Google
              reviews.
            </p>
            {lead.social ? (
              <div className="mt-5">
                <SocialLink url={lead.social} className="text-[#f4d35e]" />
              </div>
            ) : null}
          </div>
          <div className="rounded-[2rem] bg-[#fff6ea] p-6 text-[#2a160c]">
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
          From the reviews
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-4">
          {["Carne asada tacos", "Buche tacos", "Wet burritos", "Mariscos"].map(
            (item) => (
              <div
                key={item}
                className="rounded-3xl bg-[#c1121f] px-5 py-8 text-center text-white"
              >
                <p
                  className="text-3xl"
                  style={{ fontFamily: "var(--font-display), sans-serif" }}
                >
                  {item}
                </p>
              </div>
            ),
          )}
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
          buttonClassName="bg-[#c1121f] text-white"
          confirmClassName="border-[#c1121f]/20 bg-white"
        />
      </section>

      <FooterCredit className="text-[#2a160c]/55" />
      <MobileCallBar
        phone={lead.phone}
        className="border-[#c1121f]/20 bg-[#fff6ea] [&_a]:bg-[#c1121f] [&_a]:text-white"
      />
    </div>
  );
}
